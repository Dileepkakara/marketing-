import { Tabs } from 'expo-router';
import { CircleDollarSign, ClipboardList, Home, MapPinned, UserRound } from 'lucide-react-native';
import React from 'react';
import { colors } from '../../theme/theme';
import { useEffect } from 'react';
import { router } from 'expo-router';
import { useAppStore } from '../../store/appStore';
export default function MarketerLayout() {
  const userRole=useAppStore(s=>s.user?.role);
  useEffect(()=>{if(userRole && userRole!=='marketer')router.replace('/welcome');},[userRole]);
  return (
    <Tabs screenOptions={{ headerShown:false, tabBarActiveTintColor:colors.emerald, tabBarInactiveTintColor:colors.secondary, tabBarStyle:{height:72,paddingBottom:10,paddingTop:8} }}>
      <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:({color})=><Home color={color} size={21}/>}} />
      <Tabs.Screen name="tasks" options={{title:'Tasks',tabBarIcon:({color})=><ClipboardList color={color} size={21}/>}} />
      <Tabs.Screen name="visits" options={{title:'Visits',tabBarIcon:({color})=><MapPinned color={color} size={21}/>}} />
      <Tabs.Screen name="expenses" options={{title:'Expenses',tabBarIcon:({color})=><CircleDollarSign color={color} size={21}/>}} />
      <Tabs.Screen name="profile" options={{title:'Profile',tabBarIcon:({color})=><UserRound color={color} size={21}/>}} />
    </Tabs>
  );
}
