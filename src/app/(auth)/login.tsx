import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Mail, Lock, Globe } from 'lucide-react-native';
import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import Animated, { FadeInDown, FadeInUp, BounceIn } from 'react-native-reanimated';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuthStore();
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const [isLangOpen, setIsLangOpen] = useState(false);

  const selectLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsLangOpen(false);
  };

  const handleLogin = async () => {
    if (!email || !password) return;
    await login(email, password);
    router.replace('/(tabs)');
  };

  const handleForgotPassword = () => {
    if (!email) {
      Alert.alert('Xatolik', "Iltimos, parolni tiklash uchun avval elektron pochtangizni kiriting.");
      return;
    }
    Alert.alert('Muvaffaqiyatli', "Parolni tiklash havolasi elektron pochtangizga yuborildi!");
  };



  return (
    <SafeAreaView className="flex-1" style={{ flex: 1, backgroundColor: '#0ea5e9' }}>
      <View className="px-6 pt-4 pb-2 items-start z-50">
        <TouchableOpacity 
          onPress={() => setIsLangOpen(!isLangOpen)} 
          className="flex-row items-center bg-white/20 px-3 py-2 rounded-full"
        >
          <Globe size={18} color="#ffffff" />
          <Text className="text-white ml-2 font-bold uppercase">{i18n.language || 'UZ'}</Text>
        </TouchableOpacity>

        {isLangOpen && (
          <View 
            className="absolute top-14 left-6 bg-white rounded-xl shadow-lg p-1 w-40"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 }}
          >
            <TouchableOpacity onPress={() => selectLanguage('uz')} className="flex-row items-center p-2 rounded-lg">
              <Text className="text-lg mr-2">🇺🇿</Text>
              <Text className="font-medium text-sm" style={{ color: '#0ea5e9' }}>O'zbek</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => selectLanguage('en')} className="flex-row items-center p-2 rounded-lg border-t border-gray-100">
              <Text className="text-lg mr-2">🇬🇧</Text>
              <Text className="font-medium text-sm" style={{ color: '#0ea5e9' }}>English</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => selectLanguage('ru')} className="flex-row items-center p-2 rounded-lg border-t border-gray-100">
              <Text className="text-lg mr-2">🇷🇺</Text>
              <Text className="font-medium text-sm" style={{ color: '#0ea5e9' }}>Русский</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View className="flex-1 p-6 justify-center">
            
            {/* Animated Vodiy Title */}
            <Animated.View entering={BounceIn.duration(1000)} className="items-center mb-12">
              <Text className="text-6xl font-black text-white tracking-widest">Vodiy</Text>
              <Text className="text-sm font-bold text-white/80 tracking-[0.3em] mt-1">AUTO MARKET</Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(300).duration(800)} className="mb-8">
              <Text className="text-3xl font-bold text-white mb-2">{t('welcomeBack')}</Text>
              <Text className="text-base text-white/80">{t('signInSubtitle')}</Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(500).duration(800)}>
              <Input
              placeholder={t('email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Mail size={20} color="#9ca3af" />}
              containerStyle={{ backgroundColor: '#ffffff', borderColor: 'transparent' }}
              inputStyle={{ color: '#111827' }}
            />

            <Input
              placeholder={t('password')}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              leftIcon={<Lock size={20} color="#9ca3af" />}
              containerStyle={{ backgroundColor: '#ffffff', borderColor: 'transparent' }}
              inputStyle={{ color: '#111827' }}
            />

            <TouchableOpacity className="self-end mb-6" onPress={handleForgotPassword}>
              <Text className="text-white font-bold">{t('forgotPassword')}</Text>
            </TouchableOpacity>

            <Button
              title={t('signIn')}
              onPress={handleLogin}
              isLoading={isLoading}
              className="mb-6 bg-white"
              textStyle={{ color: '#0ea5e9' }}
            />



            <View className="flex-row justify-center mt-auto">
              <Text className="text-white/80">{t('noAccount')}</Text>
              <Link href="/(auth)/register" asChild>
                <TouchableOpacity>
                  <Text className="text-white font-bold">{t('signUp')}</Text>
                </TouchableOpacity>
              </Link>
            </View>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
