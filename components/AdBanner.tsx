import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import mobileAds, { AdsConsent, BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

import { BANNER_AD_UNIT_ID } from '@/constants/Ads';

let adsReady: Promise<boolean> | null = null;

// Collects user consent (GDPR / iOS tracking, as configured in AdMob)
// before starting the Google Mobile Ads SDK. Runs once per app launch.
function initializeAds() {
  adsReady ??= (async () => {
    try {
      await AdsConsent.gatherConsent();
    } catch (error) {
      console.warn('Ad consent error:', error);
    }
    try {
      const { canRequestAds } = await AdsConsent.getConsentInfo();
      if (!canRequestAds) return false;
    } catch (error) {
      console.warn('Ad consent info error:', error);
    }
    await mobileAds().initialize();
    return true;
  })().catch((error) => {
    console.warn('Ads initialization error:', error);
    adsReady = null;
    return false;
  });
  return adsReady;
}

export function AdBanner() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    initializeAds().then((ok) => alive && setReady(ok));
    return () => {
      alive = false;
    };
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <View style={{ alignItems: 'center' }}>
      <BannerAd
        unitId={BANNER_AD_UNIT_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        onAdFailedToLoad={(e) => console.warn('Ad failed to load:', e?.message)}
      />
    </View>
  );
}
