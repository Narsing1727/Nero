import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';

export default function ModuleCard({ label, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="w-[23%] aspect-square bg-white rounded-xl border border-blue-100 items-center justify-center mb-3 gap-1"
    >
      <View className="w-8 h-8 rounded-lg bg-blue-100 items-center justify-center">
        <Text className="text-sm font-bold text-blue-700">{label.charAt(0)}</Text>
      </View>
    <Text
  className="text-[8px] font-bold text-gray-500 uppercase"
  style={{ letterSpacing: 1 }}
  numberOfLines={1}
>
  {label}
</Text>
    </TouchableOpacity>
  );
}