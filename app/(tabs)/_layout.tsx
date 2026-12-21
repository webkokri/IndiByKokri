import { Tabs } from 'expo-router';
import React from 'react';

import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { useTheme } from '@/hooks/useTheme';

export default function TabLayout() {
  const t = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.accent,
        tabBarInactiveTintColor: t.textMuted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: t.bg,
          borderTopColor: t.cardBorder,
          borderTopWidth: 1,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Live Radio',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              name={focused ? 'radio' : 'radio-outline'}
              color={focused ? t.accent : t.textMuted}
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
              name={focused ? 'tv' : 'tv-outline'}
              color={focused ? t.accent : t.textMuted}
            />
          ),
        }}
      />
    </Tabs>
  );
}
