

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/useAuthStore';
import { Image } from 'expo-image';
import { ChevronRight, Car, Heart, Bell, Settings, LogOut, Globe, Moon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

import { useTranslation } from 'react-i18next';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  const cycleLanguage = () => {
    const current = i18n.language;
    if (current === 'uz') i18n.changeLanguage('ru');
    else if (current === 'ru') i18n.changeLanguage('en');
    else i18n.changeLanguage('uz');
  };

  const currentLangLabel = i18n.language === 'uz' ? "O'zbek" : (i18n.language === 'ru' ? "Русский" : "English");

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-6 pb-8 border-b border-border dark:border-dark-border items-center">
          <Image 
            source={user?.avatar || 'https://i.pravatar.cc/150'} 
            className="w-24 h-24 rounded-full mb-4 border-2 border-primary" 
          />
          <Text className="text-2xl font-bold text-text dark:text-dark-text mb-1">{user?.name || t('guest')}</Text>
          <Text className="text-gray-500">{user?.phone || '+998 90 123 45 67'}</Text>
          <Text className="text-gray-500">{user?.email || 'user@example.com'}</Text>
        </View>

        <View className="p-4">
          <Text className="text-sm font-bold text-gray-500 uppercase ml-2 mb-2">{t('myAccount')}</Text>
          <View className="bg-card dark:bg-dark-card rounded-2xl overflow-hidden mb-6 shadow-sm border border-border dark:border-dark-border">
            <MenuOption 
              icon={<Car size={20} color="#0ea5e9" />} 
              title={t('myAds')} 
              onPress={() => router.push('/my-ads')}
            />
            <View className="h-[1px] bg-border dark:bg-dark-border ml-12" />
            <MenuOption 
              icon={<Heart size={20} color="#ef4444" />} 
              title={t('savedCars')} 
              onPress={() => router.push('/(tabs)/favorites')}
            />
            <View className="h-[1px] bg-border dark:bg-dark-border ml-12" />
            <MenuOption 
              icon={<Bell size={20} color="#f59e0b" />} 
              title={t('notifications')} 
              onPress={() => router.push('/notifications')}
            />
          </View>

          <Text className="text-sm font-bold text-gray-500 uppercase ml-2 mb-2">{t('appSettings')}</Text>
          <View className="bg-card dark:bg-dark-card rounded-2xl overflow-hidden mb-6 shadow-sm border border-border dark:border-dark-border">
            <MenuOption 
              icon={<Globe size={20} color="#10b981" />} 
              title={t('language')} 
              value={currentLangLabel}
              onPress={cycleLanguage}
            />
            <View className="h-[1px] bg-border dark:bg-dark-border ml-12" />
            <MenuOption 
              icon={<Moon size={20} color="#6366f1" />} 
              title={t('darkMode')} 
              rightElement={<Switch value={colorScheme === 'dark'} onValueChange={toggleColorScheme} />}
            />
            <View className="h-[1px] bg-border dark:bg-dark-border ml-12" />
            <MenuOption 
              icon={<Settings size={20} color="#6b7280" />} 
              title={t('appSettings')} 
              onPress={() => {}}
            />
          </View>

          <TouchableOpacity 
            onPress={handleLogout}
            className="flex-row items-center justify-center p-4 bg-red-50 dark:bg-red-900/20 rounded-2xl mb-8 border border-red-100 dark:border-red-900/30"
          >
            <LogOut size={20} color="#ef4444" />
            <Text className="text-red-500 font-bold ml-2">{t('logout')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MenuOption = ({ icon, title, value, onPress, rightElement }: any) => (
  <TouchableOpacity 
    onPress={onPress} 
    disabled={!onPress}
    className="flex-row items-center p-4"
  >
    <View className="w-8">{icon}</View>
    <Text className="flex-1 text-base font-medium text-text dark:text-dark-text">{title}</Text>
    {value && <Text className="text-gray-500 mr-2">{value}</Text>}
    {rightElement || <ChevronRight size={20} color="#9ca3af" />}
  </TouchableOpacity>
);
