import { Platform } from 'react-native';

// AdMob banner ad unit IDs (format: ca-app-pub-XXXXXXXXXXXXXXXX/NNNNNNNNNN).
// Leave empty until you have real IDs: release builds then show no banner.
// Development builds always use Google's test ads.
const productionBannerIds = {
  android: '',
  ios: '',
};

export const BANNER_AD_UNIT_ID =
  Platform.OS === 'ios' ? productionBannerIds.ios : productionBannerIds.android;
