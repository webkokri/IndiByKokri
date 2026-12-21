import { Tabs } from 'expo-router';
import React from 'react';

import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { Theme } from '@/constants/Theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Theme.accent,
        tabBarInactiveTintColor: Theme.textMuted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: Theme.bg,
          borderTopColor: Theme.cardBorder,
          borderTopWidth: 1,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Live Radio',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name={focused ? 'radio' : 'radio-outline'} color={focused ? Theme.accent : Theme.textMuted} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Live TV',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name={focused ? 'tv' : 'tv-outline'} color={focused ? Theme.accent : Theme.textMuted} />
          ),
        }}
      />
    </Tabs>
  );
}
