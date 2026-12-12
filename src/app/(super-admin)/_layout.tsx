import { Tabs } from 'expo-router';
import { BarChart3, Building2, LayoutDashboard, MapPinned, Settings, UserRound, Users } from 'lucide-react-native';
import React from 'react';
import { colors } from '../../theme/theme';
import { useEffect } from 'react';
import { router } from 'expo-router';
import { useAppStore } from '../../store/appStore';
export default function SuperAdminLayout() {
  const userRole=useAppStore(s=>s.user?.role);
  useEffect(()=>{if(userRole && userRole!=='super_admin')router.replace('/welcome');},[userRole]);
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.emerald, tabBarInactiveTintColor: colors.secondary, tabBarStyle: { height: 68, paddingBottom: 8, paddingTop: 8 } }}>
      <Tabs.Screen name="index" options={{ title: 'Dashboard', tabBarIcon: ({ color }) => <LayoutDashboard color={color} size={20} /> }} />
      <Tabs.Screen name="employees" options={{ title: 'People', tabBarIcon: ({ color }) => <Users color={color} size={20} /> }} />
      <Tabs.Screen name="operations" options={{ title: 'Operations', tabBarIcon: ({ color }) => <Building2 color={color} size={20} /> }} />
      <Tabs.Screen name="tracking" options={{ title: 'Tracking', tabBarIcon: ({ color }) => <MapPinned color={color} size={20} /> }} />
      <Tabs.Screen name="tasks" options={{ href: null, title: 'Tasks' }} />
      <Tabs.Screen name="visits" options={{ href: null, title: 'Visits' }} />
      <Tabs.Screen name="expenses" options={{ href: null, title: 'Expenses' }} />
      <Tabs.Screen name="leaves" options={{ href: null, title: 'Leaves' }} />
      <Tabs.Screen name="reports" options={{ title: 'Reports', tabBarIcon: ({ color }) => <BarChart3 color={color} size={20} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: ({ color }) => <Settings color={color} size={20} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <UserRound color={color} size={20} /> }} />
    </Tabs>
  );
}
