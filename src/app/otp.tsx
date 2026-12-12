import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../components/common/ActionButton';
import { Screen } from '../components/common/Screen';
import { useAppStore } from '../store/appStore';
import { colors } from '../theme/theme';
import { authRepository } from '../services/auth/authService';
import type { Role } from '../types';

export default function Otp() {
  const { phone, role } = useLocalSearchParams<{ phone: string; role: string }>();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const setUser = useAppStore((state) => state.setUser);
  async function verify() {
    try {
      const requestedRole: Role = role === 'super_admin' || role === 'manager' ? role : 'marketer';
      const user = await authRepository.verifyOtp(phone || '9876543210', otp, requestedRole);
      setUser(user);
      router.replace(requestedRole === 'super_admin' ? '/(super-admin)' : requestedRole === 'manager' ? '/(manager)' : '/(marketer)');
    } catch {
      setError('Use the demo OTP 123456');
    }
  }
  return (
    <Screen>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}><ChevronLeft color={colors.navy} /></Pressable>
      <View style={styles.header}><Text style={styles.title}>Enter verification code</Text><Text style={styles.subtitle}>Sent to +91 {phone}</Text></View>
      <TextInput value={otp} onChangeText={(v) => { setOtp(v.replace(/\D/g, '').slice(0, 6)); setError(''); }} keyboardType="number-pad" style={styles.otp} placeholder="••••••" maxLength={6} accessibilityLabel="Six digit OTP" />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.footer}><View style={styles.demoBadge}><Text style={styles.demoText}>DEMO OTP · 123456</Text></View><ActionButton label="Verify & Continue" onPress={verify} /></View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  back: { width:44,height:44,borderRadius:12,backgroundColor:colors.white,alignItems:'center',justifyContent:'center',marginTop:8 },
  header: { marginTop:34 }, title:{color:colors.text,fontSize:28,fontWeight:'800'}, subtitle:{color:colors.secondary,marginTop:8},
  otp:{height:64,marginTop:34,borderRadius:14,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,textAlign:'center',fontSize:24,fontWeight:'800',letterSpacing:12,color:colors.text},
  error:{color:colors.error,marginTop:8}, footer:{marginTop:'auto',paddingBottom:18},
  demoBadge:{alignSelf:'center',backgroundColor:colors.softAmber,borderRadius:20,paddingHorizontal:12,paddingVertical:6,marginBottom:12},
  demoText:{color:'#9A6700',fontSize:11,fontWeight:'800'},
});
