import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { EqualizerBars } from '@/components/EqualizerBars';
import { Theme } from '@/constants/Theme';

const STREAM_URL = 'https://canada.startradio.in/listen/indi_radio/radio.mp3';

export function RadioPlayer() {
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

  const busy = !status.isLoaded || (status.isBuffering && !status.playing);

  const toggle = () => {
    if (status.playing) player.pause();
    else player.play();
  };

  return (
    <LinearGradient colors={Theme.cardGradient} style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.livePill}>
          <View style={[styles.liveDot, status.playing && styles.liveDotOn]} />
          <Text style={styles.liveText}>{status.playing ? 'ON AIR' : 'LIVE'}</Text>
        </View>
        <Text style={styles.sub}>24/7 Music • Talk • Shows</Text>
      </View>

      <EqualizerBars active={status.playing} />

      <Pressable
        onPress={toggle}
        disabled={busy}
        accessibilityRole="button"
        accessibilityLabel={status.playing ? 'Pause radio' : 'Play radio'}
        style={({ pressed }) => [styles.playWrap, pressed && { transform: [{ scale: 0.95 }] }]}>
        <LinearGradient colors={Theme.gradient} style={styles.play}>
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

      <Text style={styles.title}>Indi Radio</Text>
      <Text style={styles.hint}>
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
    borderColor: Theme.cardBorder,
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
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Theme.textMuted },
  liveDotOn: { backgroundColor: Theme.live },
  liveText: { color: '#fff', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  sub: { color: Theme.textMuted, fontSize: 12 },
  playWrap: {
    shadowColor: Theme.accentPink,
    shadowOpacity: 0.55,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 12,
  },
  play: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center' },
  title: { color: Theme.text, fontSize: 22, fontWeight: '800' },
  hint: { color: Theme.textMuted, fontSize: 14, marginTop: -12 },
});
