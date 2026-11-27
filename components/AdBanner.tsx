import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import mobileAds, {
  AdsConsent,
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';

import { BANNER_AD_UNIT_ID } from '@/constants/Ads';

const unitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : BANNER_AD_UNIT_ID;

let adsReady: Promise<boolean> | null = null;

// Collects user consent (GDPR / iOS tracking, as configured in AdMob)
// before starting the Google Mobile Ads SDK.
function initializeAds() {
  adsReady ??= (async () => {
    try {
      await AdsConsent.gatherConsent();
    } catch (error) {
      console.warn('Ad consent error:', error);
    }
    const { canRequestAds } = await AdsConsent.getConsentInfo();
    if (!canRequestAds) {
      return false;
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
    if (unitId) {
      initializeAds().then(setReady);
    }
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <View style={{ alignItems: 'center' }}>
      <BannerAd unitId={unitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} />
    </View>
  );
}
