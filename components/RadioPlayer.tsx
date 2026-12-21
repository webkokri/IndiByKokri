import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { EqualizerBars } from '@/components/EqualizerBars';
import { registerRadioPause } from '@/components/mediaBus';
import { useTheme } from '@/hooks/useTheme';

const STREAM_URL = 'https://canada.startradio.in/listen/indi_radio/radio.mp3';

export function RadioPlayer() {
  const t = useTheme();
  const player = useAudioPlayer({ uri: STREAM_URL });
  const status = useAudioPlayerStatus(player);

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

  const busy = !status.isLoaded || (status.isBuffering && !status.playing);

  const toggle = () => {
    if (status.playing) player.pause();
    else player.play();
  };

  return (
    <LinearGradient colors={t.cardGradient} style={[styles.card, { borderColor: t.cardBorder }]}>
      <View style={styles.topRow}>
        <View style={styles.livePill}>
          <View style={[styles.liveDot, { backgroundColor: status.playing ? t.live : t.textMuted }]} />
          <Text style={[styles.liveText, { color: t.text }]}>{status.playing ? 'ON AIR' : 'LIVE'}</Text>
        </View>
        <Text style={[styles.sub, { color: t.textMuted }]}>24/7 Music • Talk • Shows</Text>
      </View>

      <EqualizerBars active={status.playing} />

      <Pressable
        onPress={toggle}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={status.playing ? 'Pause radio' : 'Play radio'}
        style={({ pressed }) => [styles.playWrap, { shadowColor: t.accentPink }, pressed && { transform: [{ scale: 0.95 }] }]}>
        <LinearGradient colors={t.gradient} style={styles.play}>
          {busy ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : (
            <Ionicons
              name={status.playing ? 'pause' : 'play'}
              size={40}
              color="#fff"
              style={status.playing ? undefined : { marginLeft: 5 }}
            />
          )}
        </LinearGradient>
      </Pressable>

      <Text style={[styles.title, { color: t.text }]}>Indi Radio</Text>
      <Text style={[styles.hint, { color: t.textMuted }]}>
        {busy ? 'Connecting…' : status.playing ? 'Now streaming live' : 'Tap to listen live'}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    padding: 20,
    alignItems: 'center',
    gap: 18,
    borderWidth: 1,
  },
  topRow: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,45,85,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4 },
  liveText: { fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  sub: { fontSize: 12 },
  playWrap: {
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 12,
  },
  play: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800' },
  hint: { fontSize: 14, marginTop: -12 },
});
