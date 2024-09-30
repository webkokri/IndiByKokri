import React, { useEffect, useState } from 'react';
import { View, Dimensions } from 'react-native';
import { Video } from 'expo-av';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useNavigation } from '@react-navigation/native';

const TabTwoScreen = () => {
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  useEffect(() => {
    async function unlockOrientation() {
      try {
        await ScreenOrientation.unlockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      } catch (error) {
        console.error(error);
      }
    }
    unlockOrientation();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Video
        source={{ uri: 'https://tv.startradio.in/IR/index.m3u8' }}
        resizeMode="contain"
        style={{ flex: 1, width: '100%', height: '100%' }}
        useNativeControls={true}
        isLooping={true}
        shouldPlay={true}
      />
    </View>
  );
};

export default TabTwoScreen;