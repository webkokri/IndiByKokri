import { LinearGradient } from 'expo-linear-gradient';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionGrid } from '@/components/ActionGrid';
import { AdBanner } from '@/components/AdBanner';
import { RadioPlayer } from '@/components/RadioPlayer';
import { useTheme } from '@/hooks/useTheme';

export default function RadioScreen() {
  const insets = useSafeAreaInsets();
  const t = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: t.bg }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          {/* The logo has white text, so it sits on a full-width dark plate in both themes. */}
          <View style={styles.logoPlate}>
            <Image
              source={require('@/assets/images/indiradio.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <LinearGradient
            colors={t.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.accentBar}
          />
        </View>
        <RadioPlayer />
        <ActionGrid />
      </ScrollView>
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 24, gap: 20 },
  header: { alignSelf: 'stretch', alignItems: 'center', gap: 12 },
  logoPlate: {
    alignSelf: 'stretch',
    alignItems: 'center',
    backgroundColor: '#000',
    borderRadius: 24,
    paddingVertical: 14,
  },
  logo: { width: '100%', height: 96 },
  accentBar: { width: 64, height: 4, borderRadius: 2 },
});
