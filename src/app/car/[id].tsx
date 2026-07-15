import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { useCarStore } from '../../store/useCarStore';
import { Button } from '../../components/ui/Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function CarDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getCarById } = useCarStore();
  const insets = useSafeAreaInsets();
  
  const car = getCarById(id as string);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!car) {
    return (
      <View className="flex-1 justify-center items-center bg-background dark:bg-dark-background">
        <Text className="text-text dark:text-dark-text">Car not found</Text>
        <Button title="Go Back" onPress={() => router.back()} className="mt-4" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background dark:bg-dark-background">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        
        {/* Image Header */}
        <View className="relative h-[400px] w-full bg-card dark:bg-dark-card rounded-b-[3rem] overflow-hidden shadow-soft mb-8">
          <ScrollView 
            horizontal 
            pagingEnabled 
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const x = e.nativeEvent.contentOffset.x;
              setActiveImageIndex(Math.round(x / width));
            }}
            scrollEventThrottle={16}
          >
            {car.images.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={{ width, height: 400 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Back Button Overlay */}
          <TouchableOpacity 
            onPress={() => router.back()}
            style={{ top: Math.max(insets.top, 20) }}
            className="absolute left-6 w-12 h-12 bg-white/70 dark:bg-black/50 backdrop-blur-md rounded-full items-center justify-center z-10"
          >
            <ChevronLeft size={28} color="#111827" className="dark:text-white" />
          </TouchableOpacity>

          {/* Image Dots */}
          <View className="absolute bottom-6 w-full flex-row justify-center">
            {car.images.map((_, idx) => (
              <View 
                key={idx}
                className={`w-2.5 h-2.5 rounded-full mx-1.5 ${idx === activeImageIndex ? 'bg-white' : 'bg-white/40'}`}
              />
            ))}
          </View>
        </View>

        <View className="px-8">
          {/* Title */}
          <Text className="text-3xl font-black text-text dark:text-dark-text mb-4 leading-tight">
            {car.title}
          </Text>

          {/* Description */}
          <Text className="text-base text-gray-500 dark:text-gray-400 leading-7 mb-8">
            {car.description}
          </Text>

          {/* Stats List */}
          <View className="mb-12">
            <StatRow label="Brand" value={car.brand} />
            <StatRow label="Year" value={car.year.toString()} />
            <StatRow label="Mileage" value={`${car.mileage.toLocaleString()} km`} />
            <StatRow label="Engine" value={`${car.engineSize}L ${car.fuelType}`} />
            <StatRow label="Location" value={`${car.city}, ${car.region}`} noBorder />
          </View>

          {/* Large Pill Outline Button */}
          <TouchableOpacity 
            className="w-full py-4 rounded-full border-2 border-text dark:border-dark-text items-center justify-center mb-12"
          >
            <Text className="text-xl font-bold text-text dark:text-dark-text">Contact Seller</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const StatRow = ({ label, value, noBorder }: { label: string; value: string; noBorder?: boolean }) => (
  <View className={`flex-row justify-between py-4 ${!noBorder ? 'border-b border-border dark:border-dark-border' : ''}`}>
    <Text className="text-base font-bold text-gray-500">{label}</Text>
    <Text className="text-base font-extrabold text-text dark:text-dark-text">{value}</Text>
  </View>
);
