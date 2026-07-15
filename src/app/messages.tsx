import React from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Image } from 'expo-image';

const mockChats = [
  {
    id: 'c1',
    userName: 'Alex Dealer',
    userAvatar: 'https://i.pravatar.cc/150?img=33',
    carTitle: 'BMW X5 xDrive40i',
    lastMessage: 'Is the price negotiable?',
    time: '10:30 AM',
    unread: 2,
  },
  {
    id: 'c2',
    userName: 'Sarah Smith',
    userAvatar: 'https://i.pravatar.cc/150?img=44',
    carTitle: 'Toyota Camry 3.5 V6',
    lastMessage: 'I can come to see it tomorrow.',
    time: 'Yesterday',
    unread: 0,
  }
];

export default function MessagesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <View className="flex-row items-center px-4 pt-4 pb-2 border-b border-border dark:border-dark-border">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <ChevronLeft size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text className="text-xl font-bold ml-2">Messages</Text>
      </View>

      <FlatList
        data={mockChats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            className="flex-row p-4 border-b border-border dark:border-dark-border items-center"
            onPress={() => router.push(`/chat/${item.id}`)}
          >
            <Image source={item.userAvatar} className="w-14 h-14 rounded-full mr-4" />
            <View className="flex-1">
              <View className="flex-row justify-between mb-1">
                <Text className="font-bold text-base text-text dark:text-dark-text">{item.userName}</Text>
                <Text className="text-gray-500 text-xs">{item.time}</Text>
              </View>
              <Text className="text-primary text-xs mb-1 font-medium">{item.carTitle}</Text>
              <Text className="text-gray-500" numberOfLines={1}>{item.lastMessage}</Text>
            </View>
            {item.unread > 0 && (
              <View className="w-6 h-6 bg-primary rounded-full items-center justify-center ml-2">
                <Text className="text-white text-xs font-bold">{item.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
