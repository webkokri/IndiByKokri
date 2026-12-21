import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AdBanner } from '@/components/AdBanner';
import { pauseRadio } from '@/components/mediaBus';
import { useTheme } from '@/hooks/useTheme';

// Shows an error screen instead of closing the app if this tab fails.
export { ErrorBoundary } from 'expo-router';

const TV_URL = 'https://tv.indiradio.ca/indiradio/index.m3u8';

export default function LiveTvScreen() {
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const t = useTheme();

  const player = useVideoPlayer({ uri: TV_URL }, (p) => {
    p.loop = true;
  });

  // Play while the tab is visible, pause when the user leaves it.
  useEffect(() => {
    try {
      if (focused) {
        pauseRadio();
        player.play();
        ScreenOrientation.unlockAsync().catch(() => {});
      } else {
        player.pause();
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
      }
    } catch (e) {
      console.warn('TV player error:', e);
    }
  }, [focused, player]);

  return (
    <View style={[styles.screen, { backgroundColor: t.bg, paddingTop: insets.top + 8 }]}>
      <View style={styles.body}>
        <View style={styles.header}>
          <View style={styles.livePill}>
            <View style={[styles.liveDot, { backgroundColor: t.live }]} />
            <Text style={[styles.liveText, { color: t.text }]}>LIVE</Text>
          </View>
          <Text style={[styles.title, { color: t.text }]}>Indi Radio TV</Text>
        </View>

        <View style={[styles.videoCard, { borderColor: t.cardBorder }]}>
          <VideoView
            player={player}
            style={styles.video}
            contentFit="contain"
            nativeControls
            fullscreenOptions={{ enable: true }}
          />
        </View>

        <View style={[styles.footer, { backgroundColor: t.card, borderColor: t.cardBorder }]}>
          <Ionicons name="tv-outline" size={20} color={t.accent} />
          <Text style={[styles.footerText, { color: t.textMuted }]}>
            Tap fullscreen for the best view.
          </Text>
        </View>
      </View>
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  body: { flex: 1, paddingHorizontal: 16, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: '800' },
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
  videoCard: {
    aspectRatio: 16 / 9,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#000',
    borderWidth: 1,
  },
  video: { flex: 1 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  footerText: { fontSize: 13, flex: 1 },
});
