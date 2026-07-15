import React, { useState } from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Edit, Trash2, RefreshCw } from 'lucide-react-native';
import { useCarStore } from '../store/useCarStore';
import { useAuthStore } from '../store/useAuthStore';
import { Car } from '../types';
import { Image } from 'expo-image';
import { Button } from '../components/ui/Button';

export default function MyAdsScreen() {
  const router = useRouter();
  const { cars } = useCarStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'active' | 'pending' | 'sold'>('active');

  // Mock filtering based on user
  const myCars = cars.filter(car => car.sellerId === user?.id || car.sellerId === 'u2'); // fallback to u2 for demo

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <View className="flex-row items-center px-4 pt-4 pb-2 border-b border-border dark:border-dark-border">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <ChevronLeft size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text className="text-xl font-bold ml-2">My Advertisements</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row px-4 py-4 space-x-4 border-b border-border dark:border-dark-border">
        <TabButton title="Active" isActive={activeTab === 'active'} onPress={() => setActiveTab('active')} />
        <TabButton title="Pending" isActive={activeTab === 'pending'} onPress={() => setActiveTab('pending')} />
        <TabButton title="Sold" isActive={activeTab === 'sold'} onPress={() => setActiveTab('sold')} />
      </View>

      <FlatList
        data={myCars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MyAdCard car={item} />}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <View className="items-center justify-center pt-20">
            <Text className="text-gray-500 text-lg mb-4">No advertisements found.</Text>
            <Button title="Sell a Car" onPress={() => router.push('/(tabs)/add')} />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const TabButton = ({ title, isActive, onPress }: { title: string; isActive: boolean; onPress: () => void }) => (
  <TouchableOpacity 
    onPress={onPress}
    className={`px-4 py-2 rounded-full ${isActive ? 'bg-primary' : 'bg-card dark:bg-dark-card'}`}
  >
    <Text className={`font-semibold ${isActive ? 'text-white' : 'text-gray-500'}`}>{title}</Text>
  </TouchableOpacity>
);

const MyAdCard = ({ car }: { car: Car }) => (
  <View className="bg-card dark:bg-dark-card rounded-2xl p-4 mb-4 border border-border dark:border-dark-border">
    <View className="flex-row border-b border-border dark:border-dark-border pb-4 mb-4">
      <Image source={car.images[0]} className="w-24 h-24 rounded-xl" contentFit="cover" />
      <View className="flex-1 ml-4 justify-between">
        <View>
          <Text className="font-bold text-lg mb-1" numberOfLines={1}>{car.title}</Text>
          <Text className="text-primary font-bold">{car.price.toLocaleString()} {car.currency}</Text>
        </View>
        <Text className="text-gray-500 text-sm">Added: {new Date(car.createdAt).toLocaleDateString()}</Text>
      </View>
    </View>
    
    <View className="flex-row justify-between">
      <Button 
        title="Edit" 
        variant="outline" 
        size="sm" 
        className="flex-1 mr-2"
        leftIcon={<Edit size={16} color="#3b82f6" />}
      />
      <Button 
        title="Renew" 
        variant="outline" 
        size="sm" 
        className="flex-1 mx-1"
        leftIcon={<RefreshCw size={16} color="#3b82f6" />}
      />
      <Button 
        title="Delete" 
        variant="ghost" 
        size="sm" 
        className="flex-1 ml-2"
        leftIcon={<Trash2 size={16} color="#ef4444" />}
      />
    </View>
  </View>
);
