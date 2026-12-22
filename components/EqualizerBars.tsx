import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';


const BARS = [0.5, 0.9, 0.65, 1, 0.55, 0.8, 0.45];

function Bar({ peak, index, active, height }: { peak: number; index: number; active: boolean; height: number }) {
  const scale = useSharedValue(0.15);

  useEffect(() => {
    if (active) {
      scale.value = withDelay(
        index * 90,
        withRepeat(
          withSequence(
            withTiming(peak, { duration: 380 + index * 40, easing: Easing.inOut(Easing.quad) }),
            withTiming(0.2, { duration: 380 + index * 40, easing: Easing.inOut(Easing.quad) })
          ),
          -1
        )
      );
    } else {
      cancelAnimation(scale);
      scale.value = withTiming(0.15, { duration: 250 });
    }
  }, [active, index, peak, scale]);

  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: scale.value }] }));

  return <Animated.View style={[styles.bar, { height }, style]} />;
}

export function EqualizerBars({ active, height = 44 }: { active: boolean; height?: number }) {
  return (
    <View style={[styles.row, { height }]}>
      {BARS.map((peak, i) => (
        <Bar key={i} peak={peak} index={i} active={active} height={height} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bar: { width: 5, borderRadius: 3, backgroundColor: '#FF8A00' },
});
