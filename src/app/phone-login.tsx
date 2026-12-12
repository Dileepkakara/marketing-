import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Phone } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../components/common/ActionButton';
import { Screen } from '../components/common/Screen';
import { colors } from '../theme/theme';

export default function PhoneLogin() {
  const { role } = useLocalSearchParams<{ role: string }>();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  function continueToOtp() {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) { setError('Enter a valid 10-digit phone number'); return; }
    router.push({ pathname: '/otp', params: { phone, role: role || 'marketer' } });
  }
  return (
    <Screen>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}><ChevronLeft color={colors.navy} /></Pressable>
      <View style={styles.header}><View style={styles.icon}><Phone color={colors.emerald} /></View><Text style={styles.title}>Your phone number</Text><Text style={styles.subtitle}>We’ll verify this number to sign you in.</Text></View>
      <Text style={styles.label}>PHONE NUMBER</Text>
      <View style={[styles.inputWrap, !!error && styles.inputError]}><Text style={styles.country}>+91</Text><TextInput value={phone} onChangeText={(v) => { setPhone(v); setError(''); }} keyboardType="phone-pad" maxLength={10} placeholder="98765 43210" style={styles.input} accessibilityLabel="Phone number" /></View>
      {!!error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.footer}><View style={styles.demoBadge}><Text style={styles.demoText}>DEMO MODE · OTP: 123456</Text></View><ActionButton label="Send OTP" onPress={continueToOtp} /></View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  back: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  header: { marginTop: 34 },
  icon: { width: 54, height: 54, borderRadius: 16, backgroundColor: colors.softEmerald, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.text, fontSize: 28, fontWeight:'800', marginTop: 18 },
  subtitle: { color: colors.secondary, fontSize: 14, marginTop: 8 },
  label: { color: colors.secondary, fontSize: 11, fontWeight: '800', marginTop: 34, marginBottom: 8 },
  inputWrap: { height: 58, borderRadius: 14, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
  inputError: { borderColor: colors.error },
  country: { color: colors.text, fontWeight: '700', borderRightWidth: 1, borderRightColor: colors.border, paddingRight: 12, marginRight: 12 },
  input: { flex: 1, color: colors.text, fontSize: 16 },
  error: { color: colors.error, fontSize: 12, marginTop: 8 },
  footer: { marginTop: 'auto', paddingBottom: 18 },
  demoBadge: { alignSelf: 'center', marginBottom: 12 },
  demoText: { color: '#9A6700', fontSize: 12, fontWeight:'800' },
});
