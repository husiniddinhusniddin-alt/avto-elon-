import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, MapPin } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useCarStore } from '../store/useCarStore';

export default function MapScreen() {
  const router = useRouter();
  const { cars } = useCarStore();

  // Coordinates for Fergana Valley, Uzbekistan
  const vodiyRegion = {
    latitude: 40.7821,
    longitude: 72.3442,
    latitudeDelta: 1.5,
    longitudeDelta: 1.5,
  };

  return (
    <View style={styles.container}>
      {/* Map View */}
      <MapView
        style={styles.map}
        initialRegion={vodiyRegion}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
      >
        {/* Render cars as markers on the map */}
        {cars.map((car, index) => {
          // Fake some coordinates around Vodiy for demo purposes
          const latOffset = (Math.random() - 0.5) * 0.8;
          const lngOffset = (Math.random() - 0.5) * 1.2;
          
          return (
            <Marker
              key={car.id}
              coordinate={{
                latitude: vodiyRegion.latitude + latOffset,
                longitude: vodiyRegion.longitude + lngOffset,
              }}
              title={car.title}
              description={`${car.price} ${car.currency}`}
            >
              <View className="bg-primary px-2 py-1 rounded-full shadow-sm border border-white">
                <Text className="text-white font-bold text-xs">{car.price}</Text>
              </View>
            </Marker>
          );
        })}
      </MapView>

      {/* Floating Header Back Button */}
      <SafeAreaView style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-lg"
        >
          <ChevronLeft size={28} color="#111827" />
        </TouchableOpacity>
        
        <View className="flex-1 items-center justify-center mr-12">
          <View className="bg-white px-4 py-2 rounded-full shadow-lg flex-row items-center">
            <MapPin size={16} color="#0ea5e9" />
            <Text className="ml-2 font-bold text-gray-800">Vodiy hududi</Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
