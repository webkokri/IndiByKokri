import { Tabs } from 'expo-router';
import React from 'react';

import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
  screenOptions={{
    tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
    headerShown: false,
    tabBarStyle: {
      height: 90,
      borderTopColor: 'green',
      borderTopWidth: 1,// Set the tab height to 60 pixels
    },
  }}>
  <Tabs.Screen
  name="index"
  options={{
    title: 'Live Radio',
    tabBarIcon: ({ focused }) => (
      <TabBarIcon 
        name={focused ? 'radio' : 'radio-outline'} 
        color={focused ? 'green' : 'gray'} 
      />
    ),
  }}
/>
<Tabs.Screen
  name="explore"
  options={{
    title: 'Live TV',
    tabBarIcon: ({ focused }) => (
      <TabBarIcon 
        name={focused ? 'tv' : 'tv'} 
        color={focused ? 'green' : 'green'} 
      />
    ),
  }}
/>
</Tabs>
  );
}
