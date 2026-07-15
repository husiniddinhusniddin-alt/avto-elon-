import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Camera, Image as ImageIcon, X } from 'lucide-react-native';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useRouter } from 'expo-router';
import { Image } from 'react-native';
import { useCarStore } from '../../store/useCarStore';
import { Car } from '../../types';
import * as ImagePicker from 'expo-image-picker';
import { useTranslation } from 'react-i18next';

const addCarSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  brand: z.string().min(2, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.string().regex(/^\d{4}$/, 'Must be a valid year'),
  price: z.string().min(1, 'Price is required'),
  mileage: z.string().min(1, 'Mileage is required'),
  city: z.string().min(2, 'City or Region is required'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
});

type AddCarFormData = z.infer<typeof addCarSchema>;

export default function AddCarScreen() {
  const router = useRouter();
  const [images, setImages] = useState<string[]>([]);
  const { addCar } = useCarStore();
  const { t } = useTranslation();
  
  const { control, handleSubmit, formState: { errors }, reset } = useForm<AddCarFormData>({
    resolver: zodResolver(addCarSchema),
  });

  const onSubmit = (data: AddCarFormData) => {
    const newCar: Car = {
      id: Math.random().toString(36).substring(7),
      title: data.title,
      price: parseInt(data.price, 10),
      currency: 'USD',
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500'],
      description: data.description,
      brand: data.brand,
      model: data.model,
      year: parseInt(data.year, 10),
      mileage: parseInt(data.mileage, 10),
      transmission: 'Automatic',
      fuelType: 'Petrol',
      city: data.city,
      seller: {
        id: 'user1',
        name: 'CurrentUser',
        avatar: 'https://i.pravatar.cc/150?u=current',
        phone: '+998901234567',
      }
    };

    addCar(newCar);
    reset();
    setImages([]);
    router.push('/(tabs)');
  };

  const pickImage = async () => {
    if (images.length >= 5) {
      alert("You can only add up to 5 photos.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImages([...images, result.assets[0].uri]);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ padding: 24 }} showsVerticalScrollIndicator={false}>
          <Text className="text-2xl font-bold text-text dark:text-dark-text mb-6">{t('sellYourCar')}</Text>

          {/* Image Picker */}
          <Text className="font-bold text-text dark:text-dark-text mb-2">{t('photos')}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
            <TouchableOpacity 
              onPress={pickImage}
              className="w-24 h-24 bg-card dark:bg-dark-card border-2 border-dashed border-border dark:border-dark-border rounded-xl items-center justify-center mr-3"
            >
              <Camera size={24} color="#9ca3af" />
              <Text className="text-xs text-gray-500 mt-1">{t('addPhoto')}</Text>
            </TouchableOpacity>
            
            {images.map((uri, index) => (
              <View key={index} className="w-24 h-24 rounded-xl mr-3 relative bg-gray-200">
                <Image source={{ uri }} style={{ width: '100%', height: '100%', borderRadius: 12 }} resizeMode="cover" />
                <TouchableOpacity 
                  className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 z-10"
                  onPress={() => setImages(images.filter((_, i) => i !== index))}
                >
                  <X size={12} color="white" />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          {/* Form Fields */}
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value } }) => (
              <Input
                label={t('adTitle')}
                placeholder={t('adTitlePlaceholder')}
                onChangeText={onChange}
                value={value}
                error={errors.title?.message}
              />
            )}
          />

          <View className="flex-row justify-between">
            <View className="flex-1 mr-2">
              <Controller
                control={control}
                name="brand"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={t('brand')}
                    placeholder={t('brandPlaceholder')}
                    onChangeText={onChange}
                    value={value}
                    error={errors.brand?.message}
                  />
                )}
              />
            </View>
            <View className="flex-1 ml-2">
              <Controller
                control={control}
                name="model"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={t('model')}
                    placeholder={t('modelPlaceholder')}
                    onChangeText={onChange}
                    value={value}
                    error={errors.model?.message}
                  />
                )}
              />
            </View>
          </View>

          <View className="flex-row justify-between">
            <View className="flex-1 mr-2">
              <Controller
                control={control}
                name="year"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={t('year')}
                    placeholder="2022"
                    keyboardType="numeric"
                    onChangeText={onChange}
                    value={value}
                    error={errors.year?.message}
                  />
                )}
              />
            </View>
            <View className="flex-1 ml-2">
              <Controller
                control={control}
                name="price"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={t('price')}
                    placeholder="50000"
                    keyboardType="numeric"
                    onChangeText={onChange}
                    value={value}
                    error={errors.price?.message}
                  />
                )}
              />
            </View>
          </View>

          <View className="flex-row justify-between">
            <View className="flex-1 mr-2">
              <Controller
                control={control}
                name="mileage"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={t('mileage')}
                    placeholder="25000"
                    keyboardType="numeric"
                    onChangeText={onChange}
                    value={value}
                    error={errors.mileage?.message}
                  />
                )}
              />
            </View>
            <View className="flex-1 ml-2">
              <Controller
                control={control}
                name="city"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label={t('region')}
                    placeholder={t('regionPlaceholder')}
                    onChangeText={onChange}
                    value={value}
                    error={errors.city?.message}
                  />
                )}
              />
            </View>
          </View>

          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, value } }) => (
              <Input
                label={t('description')}
                placeholder={t('descriptionPlaceholder')}
                multiline
                numberOfLines={4}
                className="h-32 items-start pt-3"
                onChangeText={onChange}
                value={value}
                error={errors.description?.message}
              />
            )}
          />

          <Button 
            title={t('publishAd')} 
            onPress={handleSubmit(onSubmit)} 
            className="mt-6 mb-8"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
