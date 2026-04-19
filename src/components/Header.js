import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function Header() {
  return (
    <View className="flex-row justify-between items-center px-5 pt-4 pb-3 bg-white border-b border-blue-50">
      <View className="flex-row items-center gap-3">
        <View className="w-9 h-9 rounded-full bg-blue-100 items-center justify-center">
          <Text className="text-xs font-bold text-blue-700">NS</Text>
        </View>
        <Text
  className="text-base font-black text-gray-800"
  style={{ letterSpacing: 2 }}
>
  NEROLITH
</Text>
      </View>
      <TouchableOpacity>
        <Text className="text-xl">🔔</Text>
      </TouchableOpacity>
    </View>
  );
}