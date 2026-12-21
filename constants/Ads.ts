import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

// AdMob banner ad unit IDs (format: ca-app-pub-XXXXXXXXXXXXXXXX/NNNNNNNNNN).
// Paste your real IDs here. While a value is empty, Google's TEST banner is
// used so ads always render (test ads earn no revenue).
const productionBannerIds = {
  android: 'ca-app-pub-9464387602628929/5765280579', // "Indi Radio" banner
  ios: '',
};

const real = Platform.OS === 'ios' ? productionBannerIds.ios : productionBannerIds.android;

export const BANNER_AD_UNIT_ID = __DEV__ || !real ? TestIds.ADAPTIVE_BANNER : real;
export const USING_TEST_ADS = __DEV__ || !real;
