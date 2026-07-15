import React, { useState, useRef, useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { CarCard } from '../../components/CarCard';
import { useCarStore } from '../../store/useCarStore';
import { useTranslation } from 'react-i18next';

const { width } = Dimensions.get('window');

export default function SearchScreen() {
  const { cars } = useCarStore();
  const [query, setQuery] = useState('');
  const { t } = useTranslation();
  
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['50%', '90%'], []);

  const handlePresentModalPress = () => {
    bottomSheetModalRef.current?.present();
  };

  const filteredCars = cars.filter(car => 
    car.title.toLowerCase().includes(query.toLowerCase()) || 
    car.brand.toLowerCase().includes(query.toLowerCase())
  );

  const featuredCar = cars.length > 0 ? cars[0] : null;
  const listCars = filteredCars.filter(c => c.id !== featuredCar?.id);

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <View className="px-6 pt-6 pb-2">
        <Text className="text-3xl font-black text-text dark:text-dark-text mb-6">
          {t('mostlySearched')}
        </Text>
        
        <View className="flex-row items-center space-x-2 z-10 relative mb-4">
          <View className="flex-1">
            <Input
              placeholder={t('searchPlaceholder')}
              value={query}
              onChangeText={setQuery}
              leftIcon={<Search size={20} color="#9ca3af" />}
              className="mb-0 bg-card dark:bg-dark-card shadow-soft rounded-2xl border-0"
            />
          </View>
          <TouchableOpacity 
            onPress={handlePresentModalPress}
            className="ml-2 w-14 h-14 bg-primary rounded-2xl items-center justify-center shadow-soft"
          >
            <SlidersHorizontal size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={listCars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarCard car={item} variant="list" />}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, paddingTop: 10 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          featuredCar && query === '' ? (
            <View className="mb-6 z-0">
              <CarCard car={featuredCar} variant="grid" />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View className="items-center justify-center pt-20">
            <Search size={64} color="#e5e7eb" />
            <Text className="text-gray-500 mt-4 text-lg">{t('noCarsFound')}</Text>
          </View>
        }
      />

      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={1}
        snapPoints={snapPoints}
        backgroundStyle={{ backgroundColor: '#ffffff' }}
        handleIndicatorStyle={{ backgroundColor: '#e5e7eb' }}
      >
        <View className="flex-1 p-6">
          <Text className="text-2xl font-bold mb-6">{t('filters')}</Text>
          <Text className="font-bold mb-2">{t('priceRange')}</Text>
          <View className="flex-row justify-between mb-6">
            <Input placeholder={t('min')} className="flex-1 mr-2" keyboardType="numeric" />
            <Input placeholder={t('max')} className="flex-1 ml-2" keyboardType="numeric" />
          </View>
          
          <Text className="font-bold mb-2">{t('brand')}</Text>
          <View className="flex-row flex-wrap mb-6">
            {['Toyota', 'BMW', 'Mercedes', 'Tesla', 'Audi'].map(brand => (
              <View key={brand} className="px-4 py-2 border border-gray-200 rounded-full mr-2 mb-2">
                <Text>{brand}</Text>
              </View>
            ))}
          </View>

          <View className="mt-auto flex-row pt-4 border-t border-gray-100">
            <Button 
              title={t('reset')} 
              variant="outline" 
              className="flex-1 mr-2"
              onPress={() => bottomSheetModalRef.current?.dismiss()}
            />
            <Button 
              title={t('applyFilters')} 
              className="flex-1 ml-2"
              onPress={() => bottomSheetModalRef.current?.dismiss()}
            />
          </View>
        </View>
      </BottomSheetModal>
    </SafeAreaView>
  );
}
