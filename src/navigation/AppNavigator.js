import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#fff', borderTopColor: '#e8f0fe', height: 60, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
        tabBarActiveTintColor: '#153156',
        tabBarInactiveTintColor: '#94a3b8',
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => <Text>🏠</Text> }} />
      <Tab.Screen name="Projects" component={HomeScreen} options={{ tabBarIcon: () => <Text>📁</Text> }} />
      <Tab.Screen name="Tools" component={HomeScreen} options={{ tabBarIcon: () => <Text>⚙️</Text> }} />
      <Tab.Screen name="Profile" component={HomeScreen} options={{ tabBarIcon: () => <Text>👤</Text> }} />
    </Tab.Navigator>
  );
}