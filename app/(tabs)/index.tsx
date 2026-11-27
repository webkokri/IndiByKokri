import { Image, StyleSheet, Platform, Dimensions, View, NativeSyntheticEvent, NativeScrollEvent, Button, TouchableOpacity, Text, ActivityIndicator, SafeAreaView, Share, ScrollView } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { AdBanner } from '@/components/AdBanner';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { Audio, InterruptionModeIOS, InterruptionModeAndroid } from 'expo-av';
import { useFocusEffect } from '@react-navigation/native';
import { useLinkProps } from '@react-navigation/native';

const { width, height } = Dimensions.get("window");
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

interface LiveLinkProps {
  title: string;
  to: string;
}

interface Banner {
  banner: string;
  created: string;
  details: string;
  id: string;
}

const MusicPlayer = () => {
  const [sound, setSound] = useState<Audio.Sound | null | undefined>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Audio.setAudioModeAsync({
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      // interruptionModeIOS: InterruptionModeIOS.DuckOthers,
      // interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
      shouldDuckAndroid: false,
      playThroughEarpieceAndroid: false,
  });
    const loadSound = async () => {
      setLoading(true);
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://canada.startradio.in/listen/indi_radio/radio.mp3' },
        { shouldPlay: false }
      );
      setSound(sound);
      setLoading(false);
    };

    loadSound();
  }, []);

  const play = async () => {
    
    if (sound !== null && sound !== undefined) {
      try {
        await sound.playAsync();
        setIsPlaying(true);
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
  };

  const pause = async () => {
    if (sound) {
      try {
        await sound.pauseAsync();
        setIsPlaying(false);
      } catch (error) {
        console.error('Error pausing audio:', error);
      }
    }
  };


  

  const [banners, setBanners] = useState<Banner[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollEnabled, setScrollEnabled] = useState(true);

  useEffect(() => {
    fetch('https://manager.kokriweb.in/banners.php?channel=Indi-Radio')
      .then((response) => response.json())
      .then((data) => {
        if (data && data.info) {
          console.log('Banners:', data.info);
          setBanners(data.info as Banner[]);
        } else {
          console.log('No banners found');
          setBanners([]);
        }
      })
      .catch((error) => console.error('Error fetching banners:', error));
  }, []);

  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (activeIndex < banners.length - 1) {
        setActiveIndex(activeIndex + 1);
        if (scrollRef.current) {
          scrollRef.current.scrollTo({ x: (activeIndex + 1) * width, y: 0, animated: true });
        }
      } else {
        setActiveIndex(0);
        if (scrollRef.current) {
          scrollRef.current.scrollTo({ x: 0, y: 0, animated: true });
        }
      }
    }, 3000);
    return () => clearInterval(intervalId);
  }, [activeIndex, banners]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffset / width);
    setActiveIndex(currentIndex);
  };

  
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: 'Download Indi Radio Official Apps. Enjoy 24/7 Live Music, Movies, Talks Shows, Interviews and much more. https://indiradio.ca/download/',
        title: 'Indi Radio',
      });
      if (result.action === Share.sharedAction) {
        console.log('Shared successfully');
      } else if (result.action === Share.dismissedAction) {
        console.log('Dismissed');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={{ flex: 1 }}>
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#000 000', dark: '#000000' }}
      headerImage={
        <ThemedView style={styles.titleContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 'auto' }}>
            <Image
              source={require('@/assets/images/indiradio.png')}
              style={styles.reactLogo}
            />
          </View>
        </ThemedView>
      }
    >
      <ThemedView style={styles.titleContainer}>
      <View style={{ height: 250, width }}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEnabled={scrollEnabled}
      >
        {Array.isArray(banners) && banners.map((banner, index) => (
          <View key={index} style={{ height: 250, width }}>
            <Image
              source={{ uri: `https://manager.kokriweb.in/images/${(banner as Banner).banner}` }}
              style={{ height: 250, width }}
              resizeMode="cover"
            />
            
          </View>
        ))}
      </ScrollView>
      <View style={{ position: 'absolute', bottom: 10, flexDirection: 'row', justifyContent: 'center', width }}>
        {Array.isArray(banners) && banners.map((banner, index) => (
          <TouchableOpacity
            key={index}
            style={{
              height: 10,
              width: 10,
              borderRadius: 5,
              backgroundColor: activeIndex === index ? '#fff' : '#ccc',
              marginHorizontal: 5,
            }}
          />
        ))}
      </View>
    </View>
      </ThemedView>
      <ThemedView style={styles.Radio}>
        <View style={{
          borderTopColor: "#393E46",
          borderTopWidth: 1,
          width: '106%',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'black',
          borderRadius: 50,
        }}>
          {loading ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          isPlaying ? (
            <TouchableOpacity onPress={pause}>
              <Ionicons name="pause-outline" size={80} color="#ffffff" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={play}>
              <Ionicons name="play-outline" size={80} color="#ffffff" />
            </TouchableOpacity>
          )
        )}
        </View>
      </ThemedView>
      <ThemedView style={styles.stepContainerSocial}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={() => Linking.openURL('https://www.facebook.com/indiradiocanada/')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/facebook.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Facebook</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/indi_jaswal_official/?hl=en')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/instagram.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Instagram</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('https://www.tiktok.com/@indioye')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/tiktok.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Tiktok</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('https://www.youtube.com/c/IndiJaswal')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/youtube.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Youtube</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 60 }}>
          <TouchableOpacity onPress={() => Linking.openURL('https://www.paypal.me/ravinder1313')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/donate.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Donate</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('https://indiradio.ca/contact-us/')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/care.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Contact Us</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('https://indiradio.ca/all-shows/')}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/calender.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Shows</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={onShare}>
            <View style={{ alignItems: 'center' }}>
              <Image
                source={require('@/assets/images/share.png')}
                style={{ width: 50, height: 50 }}
              />
              <Text style={{ fontSize : 12, color: 'orange', paddingTop: 8, }}>Share</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ParallaxScrollView>
    <AdBanner />
    </View>
  );
};

export default MusicPlayer;

const styles = StyleSheet.create({
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    gap: 0,
    width: '100%',
    resizeMode: 'cover',
    backgroundColor: 'black',
    marginTop: -20,
  },
  stepContainerSocial: {
    marginTop: 20,
    padding: 10,
  },
  LiveButtons: {
    backgroundColor: 'black',
    borderColor: 'yellow',
    borderWidth: 1,
    borderRadius: 50,
    padding: 10,
    margin: 5,
    width: '50%',
    textAlign: 'center',
  },
  LiveButtonsText: {
    color: 'white',
  },
  LiveButtonsPressed: {
    backgroundColor: 'green',
    textAlign: 'center',
  },
  reactLogo: {
    resizeMode: 'contain',
    height: 90,
    width: '100%',
    alignSelf: 'center',
    padding: 15,
    marginTop: 10,
    backgroundColor: 'black',
  },
  Radio: {
    marginLeft: -25,
  },
  Slider: {
    height: 200,
    width: '115%',
    resizeMode: 'cover',
    gap: 0,
    marginTop: -20,
    marginBottom: 10,
  },
});