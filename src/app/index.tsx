import React, { useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../store/useAuthStore';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSequence,
  withDelay,
  withSpring,
  Easing
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  
  // Animation values
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);
  const translateY = useSharedValue(50);
  
  // Wave animation for the letters
  const waveV = useSharedValue(0);
  const waveO = useSharedValue(0);
  const waveD = useSharedValue(0);
  const waveI = useSharedValue(0);
  const waveY = useSharedValue(0);

  useEffect(() => {
    // Initial fade in and scale up
    opacity.value = withTiming(1, { duration: 800 });
    scale.value = withSpring(1, { damping: 12 });
    translateY.value = withSpring(0, { damping: 12 });

    // Wave effect
    const waveSequence = () => withSequence(
      withTiming(-20, { duration: 300, easing: Easing.out(Easing.ease) }),
      withTiming(0, { duration: 300, easing: Easing.in(Easing.ease) })
    );

    waveV.value = withDelay(400, waveSequence());
    waveO.value = withDelay(500, waveSequence());
    waveD.value = withDelay(600, waveSequence());
    waveI.value = withDelay(700, waveSequence());
    waveY.value = withDelay(800, waveSequence());

    // Navigate after animation completes
    const timer = setTimeout(() => {
      // Fade out before redirect
      opacity.value = withTiming(0, { duration: 400 });
      setTimeout(() => {
        if (isAuthenticated) {
          router.replace('/(tabs)');
        } else {
          router.replace('/(auth)/login');
        }
      }, 400);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
    flexDirection: 'row',
  }));

  const createLetterStyle = (waveValue: any) => {
    return useAnimatedStyle(() => ({
      transform: [{ translateY: waveValue.value }]
    }));
  };

  return (
    <SafeAreaView className="flex-1 bg-primary items-center justify-center">
      <Animated.View style={containerStyle}>
        <Animated.Text className="text-white text-6xl font-black" style={createLetterStyle(waveV)}>V</Animated.Text>
        <Animated.Text className="text-white text-6xl font-black" style={createLetterStyle(waveO)}>o</Animated.Text>
        <Animated.Text className="text-white text-6xl font-black" style={createLetterStyle(waveD)}>d</Animated.Text>
        <Animated.Text className="text-white text-6xl font-black" style={createLetterStyle(waveI)}>i</Animated.Text>
        <Animated.Text className="text-white text-6xl font-black" style={createLetterStyle(waveY)}>y</Animated.Text>
      </Animated.View>
      <Animated.Text 
        className="text-white/80 text-lg mt-4 font-medium tracking-widest absolute bottom-20"
        style={useAnimatedStyle(() => ({ opacity: opacity.value }))}
      >
        AUTO MARKET
      </Animated.Text>
    </SafeAreaView>
  );
}
