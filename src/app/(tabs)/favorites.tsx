import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { useFavoritesStore } from '../../store/useFavoritesStore';
import { useCarStore } from '../../store/useCarStore';
import { CarCard } from '../../components/CarCard';
import { Button } from '../../components/ui/Button';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function FavoritesScreen() {
  const { favoriteIds } = useFavoritesStore();
  const { cars } = useCarStore();
  const router = useRouter();
  const { t } = useTranslation();

  const favoriteCars = cars.filter(car => favoriteIds.includes(car.id));

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <View className="px-6 pt-4 pb-2">
        <Text className="text-2xl font-bold text-text dark:text-dark-text">{t('savedCars')}</Text>
      </View>

      <FlatList
        data={favoriteCars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarCard car={item} />}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center justify-center pt-20 px-6">
            <Heart size={64} color="#e5e7eb" />
            <Text className="text-xl font-bold text-text dark:text-dark-text mt-6 mb-2 text-center">
              {t('noSavedCars')}
            </Text>
            <Text className="text-gray-500 text-center mb-8">
              {t('savedCarsSubtitle')}
            </Text>
            <Button 
              title={t('exploreCars')} 
              onPress={() => router.push('/(tabs)/search')} 
              className="w-full"
            />
          </View>
        }
      />
    </SafeAreaView>
  );
}
