import { Redirect } from 'expo-router';
import React from 'react';
import { useAppStore } from '../store/appStore';

export default function Index() {
  const user = useAppStore((state) => state.user);
  if (!user) return <Redirect href="/welcome" />;
  if (user.role === 'marketer') return <Redirect href="/(marketer)" />;
  if (user.role === 'manager') return <Redirect href="/(manager)" />;
  if (user.role === 'super_admin') return <Redirect href="/(super-admin)" />;
  return <Redirect href="/(super-admin)" />;
}
