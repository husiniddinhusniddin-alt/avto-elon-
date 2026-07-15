import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { User, Mail, Lock, Phone } from 'lucide-react-native';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { useTranslation } from 'react-i18next';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login } = useAuthStore();
  const { t } = useTranslation();

  const handleRegister = async () => {
    if (!email || !password || !name) return;
    setIsLoading(true);
    // Simulate API registration
    setTimeout(async () => {
      await login(email, password); // Log them in directly
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 1000);
  };

  return (
    <SafeAreaView className="flex-1" style={{ flex: 1, backgroundColor: '#0ea5e9' }}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View className="flex-1 p-6 justify-center">
            <View className="mb-10">
              <Text className="text-4xl font-bold text-white mb-2">{t('createAccount')}</Text>
              <Text className="text-base text-white/80">{t('joinUs')}</Text>
            </View>

            <Input
              placeholder={t('fullName')}
              value={name}
              onChangeText={setName}
              leftIcon={<User size={20} color="#9ca3af" />}
              containerStyle={{ backgroundColor: '#ffffff', borderColor: 'transparent' }}
              inputStyle={{ color: '#111827' }}
            />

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
              placeholder={t('phoneNumber')}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              leftIcon={<Phone size={20} color="#9ca3af" />}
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

            <Button
              title={t('signUp')}
              onPress={handleRegister}
              isLoading={isLoading}
              className="mt-4 mb-6 bg-white"
              textStyle={{ color: '#0ea5e9' }}
            />

            <View className="flex-row justify-center mt-auto">
              <Text className="text-white/80">{t('alreadyAccount')}</Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity>
                  <Text className="text-white font-bold">{t('signIn')}</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
