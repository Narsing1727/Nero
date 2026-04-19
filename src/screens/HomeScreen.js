import React from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import ModuleCard from '../components/ModuleCard';
import { modules } from '../constants/modules';

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-[#f8f9fc]">
      <ScrollView className="flex-1 px-5" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>

        {/* Greeting */}
        <View className="mt-6 mb-6">
          <Text
  className="text-[9px] font-black uppercase text-blue-400 mb-1"
  style={{ letterSpacing: 1.5 }}
>
  System Operational
</Text>
          <Text className="text-2xl font-light text-gray-800">Good morning, <Text className="font-black">Chief Engineer.</Text></Text>
        </View>

        {/* AI Card */}
        <View className="bg-[#153156] rounded-2xl p-5 mb-5">
          <View className="bg-blue-200/20 self-start px-2 py-0.5 rounded mb-3">
          <Text
  className="text-[9px] font-black uppercase text-blue-200"
  style={{ letterSpacing: 1.5 }}
>
  Nero AI
</Text>
          </View>
          <Text className="text-lg font-bold text-white mb-1 leading-snug">Structural stress detected in Sector 7G.</Text>
          <Text className="text-xs text-blue-200 mb-4 leading-relaxed">AI predicts 14% variance from blueprint tolerances. Mitigation protocol ALPHA-4 suggested.</Text>
          <TouchableOpacity className="bg-[#aec7f5] self-start px-4 py-2 rounded-lg">
            <Text
  className="text-[10px] font-black uppercase text-[#153156]"
  style={{ letterSpacing: 1.5 }}
>
  Initialize Analysis →
</Text>
          </TouchableOpacity>
        </View>

        {/* Ask Input */}
        <View className="bg-white rounded-xl border border-blue-100 px-4 py-3 mb-6 flex-row items-center justify-between">
          <TextInput
            className="flex-1 text-sm text-gray-500"
            placeholder="Ask anything..."
            placeholderTextColor="#94a3b8"
          />
          <Text className="text-base">🎤</Text>
        </View>

        {/* Modules */}
     <View className="flex-row justify-between items-center mb-3">
  <Text
    className="text-[9px] font-black uppercase text-blue-400"
    style={{ letterSpacing: 1.5 }}
  >
    Engineering Modules
  </Text>

  <Text
    className="text-[9px] font-black uppercase text-gray-300"
    style={{ letterSpacing: 2 }}
  >
    16 Active
  </Text>
</View>

        <View className="flex-row flex-wrap justify-between">
          {modules.map((mod) => (
            <ModuleCard key={mod.id} label={mod.label} />
          ))}
        </View>

      </ScrollView>
    </View>
  );
}