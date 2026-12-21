import { LinearGradient } from 'expo-linear-gradient';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionGrid } from '@/components/ActionGrid';
import { AdBanner } from '@/components/AdBanner';
import { BannerCarousel } from '@/components/BannerCarousel';
import { RadioPlayer } from '@/components/RadioPlayer';
import { Theme } from '@/constants/Theme';

export default function RadioScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 8 }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/indiradio.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <LinearGradient
            colors={Theme.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.accentBar}
          />
        </View>
        <BannerCarousel />
        <RadioPlayer />
        <ActionGrid />
      </ScrollView>
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Theme.bg },
  content: { paddingHorizontal: Theme.gutter, paddingBottom: 24, gap: 20 },
  header: { alignItems: 'center', gap: 10 },
  logo: { width: 200, height: 72 },
  accentBar: { width: 64, height: 4, borderRadius: 2 },
});
