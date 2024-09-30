import { Image, StyleSheet, Platform, Dimensions, View, Button, TouchableOpacity, Text, ActivityIndicator, SafeAreaView, Share} from 'react-native';
import React from 'react';
import { useEffect, useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Carousel from 'react-native-snap-carousel';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { Audio, InterruptionModeIOS, InterruptionModeAndroid } from 'expo-av';
import { useFocusEffect } from '@react-navigation/native';

const { width, height } = Dimensions.get("window");

const MusicPlayer = () => {

  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    Audio.setAudioModeAsync({
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      interruptionModeIOS: InterruptionModeIOS.DuckOthers,
      interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: true,
    });
    const loadSound = async () => {
      try {
        const { sound } = await Audio.Sound.createAsync(
          { uri: 'https://canada.startradio.in:8010/radio.mp3' },
          { shouldPlay: false, shouldDownload: true }
        );
        console.log('Sound created:', sound);
        const status = await sound.getStatusAsync();
        console.log('Sound status:', status);
        if (status.isLoaded) {
          setSound(sound);
          setLoading(false);
        } else {
          console.log('Sound not loaded');
          setLoading(false); // Set loading to false even if sound is not loaded
        }
      } catch (error) {
        console.error('Error creating sound:', error);
        setLoading(false); // Set loading to false even if there's an error
      }
    };
  
    loadSound();
  
    return () => {
      if (sound !== null) {
        if (isPlaying) {
          sound.stopAsync();
        }
      }
    };
  }, [isPlaying]);

  const play = async () => {
    console.log('Play button pressed');
    try {
      if (sound !== null && !loading) {
        await new Promise(resolve => setTimeout(resolve, 1000)); // add a 1 second delay
        await sound.playAsync();
        setIsPlaying(true);
        console.log('Audio playing');
        sound.setOnPlaybackStatusUpdate((status) => {
          console.log('Playback status:', status);
          if (status.error) {
            console.error('Error playing audio:', status.error);
            setIsPlaying(false); // Set isPlaying to false if there's an error
          }
        });
      } else {
        console.log('Sound is null or loading');
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false); // Set isPlaying to false if there's an error
    }
  };
  
  const pause = async () => {
    if (sound!== null) {
      try {
        await sound.pauseAsync();
        // await sound.stopAsync();
        setIsPlaying(false);
      } catch (error) {
        console.error('Error pausing audio:', error);
      }
    }
  };

const LiveLink = ({ title, to }: LiveLinkProps) => {
  return (
    <TouchableOpacity
      onPress={() => Linking.openURL(to)}
      style={[styles.LiveButtons, { backgroundColor: 'black', alignItems: 'center' }]}
    >
      <Text style={styles.LiveButtonsText}>{title}</Text>
    </TouchableOpacity>
  );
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
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#000000', dark: '#000000' }}
      headerImage={
      <ThemedView style={styles.titleContainer}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 'auto' }}>
      <Image
          source={require('@/assets/images/indiradio.png')}
          style={styles.reactLogo}
        />
      </View>
    </ThemedView>
        

      }>

      <ThemedView style={styles.titleContainer}>
      <Image
          source={require('@/assets/images/movie.jpg')}
          style={styles.Slider}
        />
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
  <TouchableOpacity onPress={isPlaying ? pause : play}>
    <Ionicons name={isPlaying ? "pause-outline" : "play-outline"} size={80} color="#ffffff" />
    
  </TouchableOpacity>
</View>
       
      </ThemedView>
      <ThemedView style={styles.stepContainerSocial}>
  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
    <TouchableOpacity onPress={() => Linking.openURL('https://www.facebook.com/indiradiocanada/')}>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/facebook.png')}
        style={{ width: 40, height: 40 }}
      />
      <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Facebook</Text>
      </View>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/indi_jaswal_official/?hl=en')}>
  <View style={{ alignItems: 'center' }}>
    <Image
      source={require('@/assets/images/instagram.png')}
      style={{ width: 40, height: 40 }}
    />
    <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Instagram</Text>
  </View>
</TouchableOpacity>
    <TouchableOpacity onPress={() => Linking.openURL('https://www.tiktok.com/@indioye')}>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/tiktok.png')}
        style={{ width: 40, height: 40 }}
      />
      <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Tiktok</Text>
      </View>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => Linking.openURL('https://www.youtube.com/c/IndiJaswal')}>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/youtube.png')}
        style={{ width: 40, height: 40 }}
      />
       <Text style={{ fontSize: 12, color: 'orange', paddingTop: 6, }}>Youtube</Text>
       </View>
    </TouchableOpacity>
  </View>
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 60 }}>
    <TouchableOpacity>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/radio.png')}
        style={{ width: 40, height: 40 }}
      />
      <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Radio</Text>
      </View>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => Linking.openURL('https://indiradio.ca/contact-us/')}>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/care.png')}
        style={{ width: 40, height: 40 }}
      />
      <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Contact Us</Text>
      </View>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => Linking.openURL('https://indiradio.ca/all-shows/')}>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/calender.png')}
        style={{ width: 40, height: 40 }}
      />
      <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Shows</Text>
      </View>
    </TouchableOpacity>
    <TouchableOpacity onPress={onShare}>
    <View style={{ alignItems: 'center' }}>
      <Image
        source={require('@/assets/images/share.png')}
        style={{ width: 40, height: 40, backgroundColor: 'yellow' }}
      />
      <Text style={{ fontSize: 12, color: 'orange', paddingTop: 8, }}>Share</Text>
      </View>
    </TouchableOpacity>
  </View>
</ThemedView>
     
    </ParallaxScrollView>
  );
}
export default MusicPlayer;
const styles = StyleSheet.create({
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    gap: 0,
    width: '100%',
    resizeMode: 'cover'
  },
  stepContainerSocial: {
    marginTop: 110,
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
