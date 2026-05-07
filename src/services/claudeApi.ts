import axios from 'axios';
import * as ImageManipulator from 'expo-image-manipulator';
import { ScanResult, Verdict } from '../types';

const API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'anthropic/claude-opus-4.1';

function verdictFromText(text: string): Verdict {
  const normalized = text.toUpperCase();
  if (normalized.includes('SKIP')) return 'SKIP';
  if (normalized.includes('BUY')) return 'BUY';
  return 'YOUR CALL';
}

function extractJsonObject(text: string): Record<string, unknown> {
  const trimmed = text.trim();
  if (trimmed.startsWith('{')) {
    return JSON.parse(trimmed) as Record<string, unknown>;
  }

  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced?.[1]) {
    return JSON.parse(fenced[1]) as Record<string, unknown>;
  }

  const start = trimmed.indexOf('{');
  const end = trimmed.lastIndexOf('}');
  if (start >= 0 && end > start) {
    return JSON.parse(trimmed.slice(start, end + 1)) as Record<string, unknown>;
  }

  throw new Error('Claude response did not include valid JSON');
}

export async function compressImageForAnalysis(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 1800 } }],
    { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG, base64: true }
  );

  if (!result.base64) throw new Error('Image compression failed');
  return result.base64;
}

export async function analyzeLabelWithClaude(imageUri: string): Promise<ScanResult> {
  // Support OpenRouter key (preferred) + legacy env var name.
  const apiKeyRaw = process.env.EXPO_PUBLIC_OPENROUTER_API_KEY ?? process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  const apiKey = typeof apiKeyRaw === 'string' ? apiKeyRaw.trim() : '';
  if (!apiKey) throw new Error('Missing API key. Set EXPO_PUBLIC_OPENROUTER_API_KEY and restart Expo.');

  const modelRaw = process.env.EXPO_PUBLIC_OPENROUTER_MODEL;
  const model = typeof modelRaw === 'string' && modelRaw.trim().length > 0 ? modelRaw.trim() : DEFAULT_MODEL;

  const base64 = await compressImageForAnalysis(imageUri);
  const prompt = `Analyze this food label image and return strict JSON with keys:
name, verdict, reason, expiryDate, daysRemaining, calories, sugar, fat, protein, flaggedIngredients (array).
Verdict must be BUY, SKIP, or YOUR CALL.`;

  try {
    const response = await axios.post(
      API_URL,
      {
        model,
        max_tokens: 700,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              {
                type: 'image_url',
                image_url: { url: `data:image/jpeg;base64,${base64}` },
              },
            ],
          },
        ],
      },
      {
        headers: {
          authorization: `Bearer ${apiKey}`,
          'content-type': 'application/json',
          // Optional but recommended by OpenRouter for attribution/rankings.
          'HTTP-Referer': 'http://localhost',
          'X-OpenRouter-Title': 'LabelScan',
        },
        timeout: 30000,
      }
    );

    const text = response.data?.choices?.[0]?.message?.content ?? '{}';
    let parsed: Record<string, unknown>;
    try {
      parsed = extractJsonObject(text);
    } catch (parseErr) {
      // Avoid logging the full image/prompt; just log a snippet of the model output.
      console.error('[OpenRouter] JSON parse failed', {
        outputSnippet: String(text).slice(0, 500),
        err: parseErr instanceof Error ? parseErr.message : parseErr,
      });
      throw parseErr;
    }
    const verdict = verdictFromText(String(parsed.verdict ?? ''));

    return {
      id: Date.now().toString(),
      imageUri,
      date: new Date().toISOString(),
      name: String(parsed.name ?? 'Scanned Product'),
      verdict,
      reason: String(parsed.reason ?? 'Recommendation generated from ingredients and nutrition profile.'),
      expiryDate: parsed.expiryDate ? String(parsed.expiryDate) : undefined,
      daysRemaining: Number(parsed.daysRemaining ?? 0),
      calories: Number(parsed.calories ?? 0),
      sugar: Number(parsed.sugar ?? 0),
      fat: Number(parsed.fat ?? 0),
      protein: Number(parsed.protein ?? 0),
      flaggedIngredients: Array.isArray(parsed.flaggedIngredients) ? parsed.flaggedIngredients : [],
    };
  } catch (e) {
    // axios error shape: { response?: { status, data } }
    const anyErr = e as any;
    const status = anyErr?.response?.status;
    const data = anyErr?.response?.data;
    const serverMsg =
      data?.error?.message ??
      data?.message ??
      (typeof data === 'string' ? data : undefined) ??
      anyErr?.message;

    console.error('[OpenRouter] request failed', {
      status,
      serverMsg,
      // Do not log any secrets / API key
      model,
    });

    if (status === 401) {
      throw new Error(`OpenRouter unauthorized (401). ${serverMsg ? `(${serverMsg})` : 'Check your OpenRouter API key.'}`);
    }

    throw new Error(`OpenRouter request failed${status ? ` (${status})` : ''}. ${serverMsg ? serverMsg : ''}`.trim());
  }
}
