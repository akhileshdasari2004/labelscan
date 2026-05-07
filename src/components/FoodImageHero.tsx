import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import { colors, radius } from '../constants/theme';

export function FoodImageHero({
  source,
  children,
  height = 320,
}: {
  source: ImageSourcePropType;
  children?: React.ReactNode;
  height?: number;
}) {
  return (
    <View style={[styles.wrapper, { height }]}>
      <Image source={source} style={styles.image} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    borderBottomLeftRadius: radius.image,
    borderBottomRightRadius: radius.image,
    overflow: 'hidden',
    backgroundColor: colors.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
