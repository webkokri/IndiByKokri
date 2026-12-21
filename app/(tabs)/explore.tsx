import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Theme } from '@/constants/Theme';

const TV_URL = 'https://tv.indiradio.ca/indiradio/index.m3u8';

export default function LiveTvScreen() {
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();

  const player = useVideoPlayer(TV_URL, (p) => {
    p.loop = true;
    p.play();
  });

  // Play while the tab is visible, pause when the user leaves it.
  useEffect(() => {
    if (focused) {
      player.play();
      ScreenOrientation.unlockAsync().catch(() => {});
    } else {
      player.pause();
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => {});
    }
  }, [focused, player]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <View style={styles.header}>
        <View style={styles.livePill}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
        <Text style={styles.title}>Indi Radio TV</Text>
      </View>

      <View style={styles.videoCard}>
        <VideoView
          player={player}
          style={styles.video}
          contentFit="contain"
          nativeControls
          allowsPictureInPicture
          fullscreenOptions={{ enable: true }}
        />
      </View>

      <View style={styles.footer}>
        <Ionicons name="tv-outline" size={20} color={Theme.accent} />
        <Text style={styles.footerText}>Rotate your phone or tap fullscreen for the best view.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Theme.bg, paddingHorizontal: Theme.gutter, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { color: Theme.text, fontSize: 24, fontWeight: '800' },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,45,85,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Theme.live },
  liveText: { color: '#fff', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  videoCard: {
    aspectRatio: 16 / 9,
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: Theme.cardBorder,
  },
  video: { flex: 1 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: Theme.card,
    borderWidth: 1,
    borderColor: Theme.cardBorder,
  },
  footerText: { color: Theme.textMuted, fontSize: 13, flex: 1 },
});
