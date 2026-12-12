import { Stack } from 'expo-router';
import React from 'react';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { authRepository } from '../services/auth/authService';
import { useAppStore } from '../store/appStore';

export default function RootLayout() {
  const setUser = useAppStore((state) => state.setUser);
  useEffect(() => {
    authRepository.restoreSession().then((user) => {
      if (user) setUser(user);
    });
  }, [setUser]);
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
