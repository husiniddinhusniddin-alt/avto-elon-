import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Search, MapPin } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/useAuthStore';
import { useCarStore } from '../../store/useCarStore';
import { categories } from '../../utils/mockData';
import { CarCard } from '../../components/CarCard';
import { useTranslation } from 'react-i18next';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user, isAuthenticated } = useAuthStore();
  const { cars, fetchCars } = useCarStore();
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    fetchCars();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCars();
    setRefreshing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header Section */}
        <View className="px-4 pt-4 pb-2 bg-card dark:bg-dark-card shadow-sm z-10">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-xl font-bold text-text dark:text-dark-text">Vodiy Auto</Text>
              <Text className="text-xs text-gray-500">{t('findDreamCar')}</Text>
            </View>
            <TouchableOpacity 
              className="flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-full pr-3"
              onPress={() => router.push('/(tabs)/profile')}
            >
              <Image
                source={user?.avatar || 'https://i.pravatar.cc/150'}
                className="w-10 h-10 rounded-full"
              />
              {isAuthenticated && (
                <Text className="ml-2 text-sm font-bold text-text dark:text-dark-text max-w-[100px]" numberOfLines={1}>
                  {user?.name || t('guest')}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center bg-background dark:bg-[#111827] rounded-lg border border-border dark:border-dark-border mt-1">
            <TouchableOpacity
              className="flex-row items-center p-3 flex-1"
              onPress={() => router.push('/(tabs)/search')}
            >
              <Search size={20} color="#9ca3af" />
              <Text className="text-gray-400 ml-2 text-sm flex-1">{t('searchPlaceholder')}</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              className="flex-row items-center border-l border-border dark:border-dark-border pl-3 pr-3 py-3"
              onPress={() => router.push('/map')}
            >
              <MapPin size={18} color="#0ea5e9" />
              <Text className="text-sm font-bold text-text dark:text-dark-text ml-1">Vodiy</Text>
            </TouchableOpacity>
          </View>

          {/* Horizontal Categories */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 pb-2">
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                className="bg-background dark:bg-[#111827] px-4 py-2 rounded-full mr-2 border border-border dark:border-dark-border"
                onPress={() => router.push('/(tabs)/search')}
              >
                <Text className="text-sm font-medium text-text dark:text-dark-text">{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Premium / VIP Listings Heading */}
        <View className="px-4 mt-6 mb-3">
          <Text className="text-lg font-bold text-text dark:text-dark-text">{t('vipAnnouncements')}</Text>
        </View>

        {/* 2-Column Grid */}
        <View className="px-3 pb-6 flex-row flex-wrap justify-between">
          {cars.map((car) => (
            <View key={car.id} style={{ width: '48.5%', marginBottom: 12 }}>
              <CarCard car={car} variant="grid" />
            </View>
          ))}
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}
