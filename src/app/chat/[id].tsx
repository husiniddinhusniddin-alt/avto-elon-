import React, { useState } from 'react';
import { View, Text, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Send, Phone, MoreVertical } from 'lucide-react-native';

export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi, is this car still available?', sender: 'me', time: '10:00 AM' },
    { id: '2', text: 'Yes, it is!', sender: 'them', time: '10:05 AM' },
    { id: '3', text: 'Is the price negotiable?', sender: 'me', time: '10:30 AM' },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), text: message, sender: 'me', time: 'Now' }]);
    setMessage('');
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2 border-b border-border dark:border-dark-border bg-card dark:bg-dark-card">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="p-2 mr-2">
            <ChevronLeft size={24} color="#1f2937" />
          </TouchableOpacity>
          <View>
            <Text className="font-bold text-lg text-text dark:text-dark-text">Alex Dealer</Text>
            <Text className="text-primary text-xs font-medium">BMW X5 xDrive40i</Text>
          </View>
        </View>
        <View className="flex-row space-x-4">
          <TouchableOpacity className="p-2"><Phone size={20} color="#3b82f6" /></TouchableOpacity>
          <TouchableOpacity className="p-2"><MoreVertical size={20} color="#9ca3af" /></TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          className="flex-1 px-4 py-4"
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {messages.map((msg) => (
            <View 
              key={msg.id} 
              className={`max-w-[80%] rounded-2xl p-3 mb-4 ${
                msg.sender === 'me' 
                  ? 'bg-primary self-end rounded-tr-sm' 
                  : 'bg-card dark:bg-dark-card border border-border dark:border-dark-border self-start rounded-tl-sm'
              }`}
            >
              <Text className={`${msg.sender === 'me' ? 'text-white' : 'text-text dark:text-dark-text'} text-base`}>
                {msg.text}
              </Text>
              <Text className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-white/70' : 'text-gray-400'}`}>
                {msg.time}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View className="flex-row items-center p-4 border-t border-border dark:border-dark-border bg-card dark:bg-dark-card">
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Type a message..."
            className="flex-1 bg-background dark:bg-dark-background border border-border dark:border-dark-border rounded-full px-4 h-12 text-base text-text dark:text-dark-text mr-3"
          />
          <TouchableOpacity 
            onPress={handleSend}
            className={`w-12 h-12 rounded-full items-center justify-center ${message.trim() ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}
            disabled={!message.trim()}
          >
            <Send size={20} color="white" className="ml-1" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
