import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useColorScheme } from 'nativewind';
import { Image } from 'react-native';
import { Heart } from 'lucide-react-native';
import { Car } from '../types';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { Link } from 'expo-router';

interface CarCardProps {
  car: Car;
  variant?: 'grid' | 'list';
}

const { width } = Dimensions.get('window');

export const CarCard = ({ car, variant = 'grid' }: CarCardProps) => {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const favorite = isFavorite(car.id);
  const { colorScheme } = useColorScheme();

  if (variant === 'list') {
    return (
      <Link href={`/car/${car.id}`} asChild>
        <TouchableOpacity 
          activeOpacity={0.8}
          className="bg-card dark:bg-dark-card rounded-xl mb-3 shadow-sm flex-row p-2 items-center"
        >
          <View className="relative w-28 h-28">
            <Image
              source={{ uri: car.images[0] }}
              style={{ width: '100%', height: '100%', borderRadius: 8 }}
              resizeMode="cover"
            />
          </View>

          <View className="flex-1 ml-3 py-1">
            <Text className="text-base text-text dark:text-dark-text mb-1 leading-5" numberOfLines={2}>
              {car.title}
            </Text>
            
            <View className="mb-2 flex-row items-center">
              <Image 
                source={require('../../assets/images/vodiy_map.png')} 
                className="w-4 h-4 rounded-sm opacity-60 mr-1" 
                contentFit="cover" 
              />
              <Text className="text-xs text-gray-400 dark:text-gray-500">
                {car.city} - 14 July 2026
              </Text>
            </View>

            <Text className="text-base font-bold text-text dark:text-dark-text">
              {car.price.toLocaleString()} {car.currency}
            </Text>
          </View>

          <TouchableOpacity
            className="absolute bottom-3 right-3 p-2 z-10"
            onPress={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(car.id);
            }}
          >
            <Heart size={20} color={favorite ? '#ef4444' : (colorScheme === 'dark' ? '#9ca3af' : '#111827')} fill={favorite ? '#ef4444' : 'transparent'} />
          </TouchableOpacity>
        </TouchableOpacity>
      </Link>
    );
  }

  // Grid Layout (OLX Style)
  return (
    <Link href={`/car/${car.id}`} asChild>
      <TouchableOpacity 
        activeOpacity={0.9}
        className="bg-card dark:bg-dark-card rounded-md overflow-hidden"
        style={{ width: '100%', elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 }}
      >
        <View className="relative h-36 w-full bg-gray-200 dark:bg-gray-800">
          <Image
            source={{ uri: car.images[0] }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        </View>
        <View className="p-3">
          <Text className="text-sm text-text dark:text-dark-text leading-5 h-10" numberOfLines={2}>
            {car.title}
          </Text>
          
          <View className="mt-2 flex-row items-center bg-gray-50 dark:bg-gray-800/50 rounded p-1 border border-gray-100 dark:border-gray-800">
            <Image 
              source={require('../../assets/images/vodiy_map.png')} 
              className="w-8 h-8 rounded-sm opacity-80" 
              contentFit="cover" 
            />
            <View className="ml-2 flex-1">
              <Text className="text-xs font-medium text-gray-600 dark:text-gray-300" numberOfLines={1}>{car.city}</Text>
              <Text className="text-[10px] text-gray-400">14 July 2026</Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between mt-2">
            <Text className="text-base font-bold text-text dark:text-dark-text">
              {car.price.toLocaleString()} {car.currency}
            </Text>
            <TouchableOpacity
              className="p-1 -mr-1"
              onPress={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(car.id);
              }}
            >
              <Heart size={20} color={favorite ? '#ef4444' : (colorScheme === 'dark' ? '#9ca3af' : '#111827')} fill={favorite ? '#ef4444' : 'transparent'} />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
};
