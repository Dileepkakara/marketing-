import { Tabs } from 'expo-router';
import { CheckSquare, LayoutDashboard, MapPinned, UserRound, Users } from 'lucide-react-native';
import React from 'react';
import { colors } from '../../theme/theme';
import { useEffect } from 'react';
import { router } from 'expo-router';
import { useAppStore } from '../../store/appStore';
export default function ManagerLayout() {
  const userRole=useAppStore(s=>s.user?.role);
  useEffect(()=>{if(userRole && userRole!=='manager')router.replace('/welcome');},[userRole]);
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.emerald, tabBarInactiveTintColor: colors.secondary, tabBarStyle: { height:68,paddingBottom:8,paddingTop:8 } }}>
      <Tabs.Screen name="index" options={{ title:'Overview', tabBarIcon:({color}) => <LayoutDashboard color={color} size={20}/> }} />
      <Tabs.Screen name="team" options={{ title:'My Team', tabBarIcon:({color}) => <Users color={color} size={20}/> }} />
      <Tabs.Screen name="tasks" options={{ title:'Tasks', tabBarIcon:({color}) => <CheckSquare color={color} size={20}/> }} />
      <Tabs.Screen name="tracking" options={{ title:'Tracking', tabBarIcon:({color}) => <MapPinned color={color} size={20}/> }} />
      <Tabs.Screen name="visits" options={{ href: null, title:'Visits' }} />
      <Tabs.Screen name="leaves" options={{ href: null, title:'Leaves' }} />
      <Tabs.Screen name="expenses" options={{ href: null, title:'Expenses' }} />
      <Tabs.Screen name="profile" options={{ title:'Profile', tabBarIcon:({color})=><UserRound color={color} size={20}/> }} />
    </Tabs>
  );
}
