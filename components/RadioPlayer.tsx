import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { EqualizerBars } from '@/components/EqualizerBars';
import { registerRadioPause } from '@/components/mediaBus';
import { useTheme } from '@/hooks/useTheme';

const STREAM_URL = 'https://canada.startradio.in/listen/indi_radio/radio.mp3';
const ARTWORK = require('@/assets/images/icon.png');

export function RadioPlayer() {
  const t = useTheme();
  const player = useAudioPlayer({ uri: STREAM_URL });
  const status = useAudioPlayerStatus(player);
  const spin = useSharedValue(0);

  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    }).catch((e) => console.warn('Audio mode error:', e));
    player.setActiveForLockScreen(true, {
      title: 'Indi Radio',
      artist: 'Live 24/7',
    });
    return () => player.clearLockScreenControls();
  }, [player]);

  useEffect(() => {
    registerRadioPause(() => player.pause());
    return () => registerRadioPause(null);
  }, [player]);

  // The artwork spins slowly like a record while the radio plays.
  useEffect(() => {
    if (status.playing) {
      spin.value = withRepeat(
        withTiming(spin.value + 360, { duration: 9000, easing: Easing.linear }),
        -1
      );
    } else {
      cancelAnimation(spin);
    }
  }, [status.playing, spin]);

  const artStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value % 360}deg` }] }));

  const busy = !status.isLoaded || (status.isBuffering && !status.playing);

  const toggle = () => {
    if (status.playing) player.pause();
    else player.play();
  };

  return (
    <LinearGradient
      colors={t.cardGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, { borderColor: t.cardBorder }]}>
      <Animated.Image source={ARTWORK} style={[styles.art, { borderColor: t.accent }, artStyle]} />

      <View style={styles.info}>
        <View style={styles.livePill}>
          <View style={[styles.liveDot, { backgroundColor: status.playing ? t.live : t.textMuted }]} />
          <Text style={[styles.liveText, { color: t.text }]}>{status.playing ? 'ON AIR' : 'LIVE'}</Text>
        </View>
        <Text style={[styles.title, { color: t.text }]} numberOfLines={1}>
          Indi Radio
        </Text>
        {status.playing ? (
          <EqualizerBars active height={22} />
        ) : (
          <Text style={[styles.hint, { color: t.textMuted }]} numberOfLines={1}>
            {busy ? 'Connecting…' : 'Tap play to listen live'}
          </Text>
        )}
      </View>

      <Pressable
        onPress={toggle}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={status.playing ? 'Pause radio' : 'Play radio'}
        style={({ pressed }) => [
          styles.playWrap,
          { shadowColor: t.accentPink },
          pressed && { transform: [{ scale: 0.94 }] },
        ]}>
        <LinearGradient colors={t.gradient} style={styles.play}>
          {busy ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Ionicons
              name={status.playing ? 'pause' : 'play'}
              size={28}
              color="#fff"
              style={status.playing ? undefined : { marginLeft: 3 }}
            />
          )}
        </LinearGradient>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderRadius: 24,
    borderWidth: 1,
  },
  art: { width: 76, height: 76, borderRadius: 38, borderWidth: 2 },
  info: { flex: 1, gap: 4 },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: 'rgba(255,45,85,0.18)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  liveDot: { width: 7, height: 7, borderRadius: 4 },
  liveText: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 19, fontWeight: '800' },
  hint: { fontSize: 13, height: 22, textAlignVertical: 'center', lineHeight: 22 },
  playWrap: {
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  play: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
});
