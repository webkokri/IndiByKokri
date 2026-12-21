import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import { Theme } from '@/constants/Theme';

export interface Banner {
  banner: string;
  created: string;
  details: string;
  id: string;
}

const BANNERS_URL = 'https://manager.kokriweb.in/banners.php?channel=Indi-Radio';
const IMAGE_BASE = 'https://manager.kokriweb.in/images/';

export function BannerCarousel() {
  const { width: screenWidth } = useWindowDimensions();
  const width = screenWidth - Theme.gutter * 2;
  const height = Math.round(width * 0.5);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<Banner>>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(BANNERS_URL, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => setBanners(Array.isArray(data?.info) ? (data.info as Banner[]) : []))
      .catch((e) => {
        if (e?.name !== 'AbortError') console.warn('Error fetching banners:', e);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (banners.length < 2) return;
    const id = setInterval(() => {
      const next = (index + 1) % banners.length;
      listRef.current?.scrollToOffset({ offset: next * width, animated: true });
      setIndex(next);
    }, 4000);
    return () => clearInterval(id);
  }, [index, banners.length, width]);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) =>
    setIndex(Math.round(e.nativeEvent.contentOffset.x / width));

  if (banners.length === 0) {
    return <View style={[styles.placeholder, { width, height }]} />;
  }

  return (
    <View style={{ width, height }}>
      <FlatList
        ref={listRef}
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(b, i) => b.id ?? String(i)}
        onMomentumScrollEnd={onScrollEnd}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        renderItem={({ item }) => (
          <Image
            source={{ uri: IMAGE_BASE + item.banner }}
            style={[styles.image, { width, height }]}
            resizeMode="cover"
          />
        )}
      />
      {banners.length > 1 && (
        <View style={styles.dots}>
          {banners.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { borderRadius: Theme.radius, backgroundColor: Theme.card },
  image: { borderRadius: Theme.radius, backgroundColor: Theme.card },
  dots: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { width: 18, backgroundColor: Theme.accent },
});
