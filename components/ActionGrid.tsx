import { Image, ImageSourcePropType, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import * as Linking from 'expo-linking';

import { Theme } from '@/constants/Theme';

type Action = { label: string; icon: ImageSourcePropType; onPress: () => void };

const open = (url: string) => () => Linking.openURL(url).catch((e) => console.warn(e));

const onShare = () =>
  Share.share({
    message:
      'Download Indi Radio Official Apps. Enjoy 24/7 Live Music, Movies, Talks Shows, Interviews and much more. https://indiradio.ca/download/',
    title: 'Indi Radio',
  }).catch((e) => console.warn(e));

const SOCIAL: Action[] = [
  { label: 'Facebook', icon: require('@/assets/images/facebook.png'), onPress: open('https://www.facebook.com/indiradiocanada/') },
  { label: 'Instagram', icon: require('@/assets/images/instagram.png'), onPress: open('https://www.instagram.com/indi_jaswal_official/?hl=en') },
  { label: 'TikTok', icon: require('@/assets/images/tiktok.png'), onPress: open('https://www.tiktok.com/@indioye') },
  { label: 'YouTube', icon: require('@/assets/images/youtube.png'), onPress: open('https://www.youtube.com/c/IndiJaswal') },
];

const MORE: Action[] = [
  { label: 'Donate', icon: require('@/assets/images/donate.png'), onPress: open('https://www.paypal.me/ravinder1313') },
  { label: 'Contact', icon: require('@/assets/images/care.png'), onPress: open('https://indiradio.ca/contact-us/') },
  { label: 'Shows', icon: require('@/assets/images/calender.png'), onPress: open('https://indiradio.ca/all-shows/') },
  { label: 'Share', icon: require('@/assets/images/share.png'), onPress: onShare },
];

function Row({ items }: { items: Action[] }) {
  return (
    <View style={styles.row}>
      {items.map((a) => (
        <Pressable
          key={a.label}
          onPress={a.onPress}
          accessibilityRole="button"
          accessibilityLabel={a.label}
          style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
          <View style={styles.iconWrap}>
            <Image source={a.icon} style={styles.icon} resizeMode="contain" />
          </View>
          <Text style={styles.label} numberOfLines={1}>
            {a.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export function ActionGrid() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Follow us</Text>
      <Row items={SOCIAL} />
      <Text style={[styles.heading, { marginTop: 6 }]}>Explore</Text>
      <Row items={MORE} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  heading: { color: Theme.text, fontSize: 18, fontWeight: '800' },
  row: { flexDirection: 'row', gap: 10 },
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    backgroundColor: Theme.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Theme.cardBorder,
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.96 }] },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  icon: { width: 30, height: 30 },
  label: { color: Theme.text, fontSize: 12, fontWeight: '600' },
});
