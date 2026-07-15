import React from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Bell, MessageSquare, Tag } from 'lucide-react-native';

const mockNotifications = [
  {
    id: '1',
    title: 'New Message',
    message: 'Alex sent you a message about BMW X5',
    time: '2 mins ago',
    type: 'message',
    read: false,
  },
  {
    id: '2',
    title: 'Price Drop Alert',
    message: 'Toyota Camry 3.5 V6 price dropped by $1,000',
    time: '1 hour ago',
    type: 'alert',
    read: true,
  },
  {
    id: '3',
    title: 'Ad Approved',
    message: 'Your advertisement for Mercedes-Benz S-Class has been approved',
    time: '1 day ago',
    type: 'system',
    read: true,
  }
];

export default function NotificationsScreen() {
  const router = useRouter();

  const getIcon = (type: string) => {
    switch (type) {
      case 'message': return <MessageSquare size={20} color="#3b82f6" />;
      case 'alert': return <Tag size={20} color="#ef4444" />;
      default: return <Bell size={20} color="#10b981" />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <View className="flex-row items-center px-4 pt-4 pb-2 border-b border-border dark:border-dark-border">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <ChevronLeft size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text className="text-xl font-bold ml-2">Notifications</Text>
      </View>

      <FlatList
        data={mockNotifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity className={`flex-row p-4 border-b border-border dark:border-dark-border ${item.read ? 'bg-background dark:bg-dark-background' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
            <View className="w-12 h-12 rounded-full bg-card dark:bg-dark-card items-center justify-center mr-4">
              {getIcon(item.type)}
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-start mb-1">
                <Text className={`font-bold text-base ${item.read ? 'text-text dark:text-dark-text' : 'text-primary'}`}>
                  {item.title}
                </Text>
                <Text className="text-gray-500 text-xs">{item.time}</Text>
              </View>
              <Text className="text-gray-600 dark:text-gray-400">{item.message}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
