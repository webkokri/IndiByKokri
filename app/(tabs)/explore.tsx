import React, { useEffect, useState } from 'react';
import { View, Dimensions } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const TabTwoScreen = () => {
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const [video, setVideo] = useState<Video | null>(null); // Add type annotation here
  const navigation = useNavigation();

  useEffect(() => {
    async function unlockOrientation() {
      try {
        await ScreenOrientation.unlockAsync();
      } catch (error) {
        console.error(error);
      }
    }
    unlockOrientation();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const onScreenFocus = async () => {
        if (video) {
          await video.playAsync();
        }
      };

      const onScreenBlur = async () => {
        if (video) {
          await video.pauseAsync();
        }
      };

      navigation.addListener('focus', onScreenFocus);
      navigation.addListener('blur', onScreenBlur);

      return () => {
        navigation.removeListener('focus', onScreenFocus);
        navigation.removeListener('blur', onScreenBlur);
      };
    }, [navigation, video])
  );

  return (
    <View style={{ flex: 1 }}>
      <Video
        ref={(ref) => setVideo(ref)}
        source={{ uri: 'https://tv.indiradio.ca/indiradio/index.m3u8' }}
        resizeMode={ResizeMode.CONTAIN}
        style={{ flex: 1, width: '100%', height: '100%' }}
        useNativeControls={true}
        isLooping={true}
        shouldPlay={true}
      />
    </View>
  );
};

export default TabTwoScreen;