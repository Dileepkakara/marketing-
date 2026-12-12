import { router } from 'expo-router';
import { BriefcaseBusiness, ChevronRight, ShieldCheck, Users } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/common/Screen';
import { colors } from '../theme/theme';
import type { Role } from '../types';

export default function Welcome() {
  const roles: Array<{ role: Role; title: string; subtitle: string; color: string; icon: React.ReactNode }> = [
    { role: 'super_admin', title: 'Super Admin', subtitle: 'Company Owner & Complete Control', color: colors.navy, icon: <ShieldCheck color={colors.white} size={26} /> },
    { role: 'manager', title: 'Manager', subtitle: 'Team & Operations Management', color: colors.emerald, icon: <Users color={colors.white} size={26} /> },
    { role: 'marketer', title: 'Field Marketer', subtitle: 'Field Marketing & Business Visits', color: colors.amber, icon: <BriefcaseBusiness color={colors.white} size={26} /> },
  ];
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.brand}>
          <View style={styles.logo}><ShieldCheck color={colors.white} size={28} /></View>
          <Text style={styles.name}>FIELD FLOW</Text>
          <Text style={styles.tagline}>Smart Field Marketing & Workforce Management</Text>
        </View>
        <View style={styles.welcomeCopy}><Text style={styles.welcome}>Welcome Back</Text><Text style={styles.description}>Choose your workspace to continue.</Text></View>
        <View style={styles.cards}>
          {roles.map((item) => (
            <Pressable key={item.role} accessibilityRole="button" accessibilityLabel={`Continue as ${item.title}`} onPress={() => router.push({ pathname: '/phone-login', params: { role: item.role } })} style={({ pressed }) => [styles.card, { opacity: pressed ? 0.82 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] }]}>
              <View style={[styles.icon, { backgroundColor: item.color }]}>{item.icon}</View>
              <View style={styles.cardCopy}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.cardSubtitle}>{item.subtitle}</Text></View>
              <ChevronRight color={colors.secondary} size={20} />
            </Pressable>
          ))}
        </View>
        <View style={styles.demoBadge}><Text style={styles.demoText}>DEMO MODE · OTP 123456</Text></View>
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingTop: 20, paddingBottom: 18 },
  brand: { alignItems: 'center' },
  logo: { width: 64, height: 64, borderRadius: 18, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center', marginTop: 18 },
  name: { marginTop: 12, color: colors.navy, fontSize: 24, fontWeight: '900', letterSpacing: 1.4 },
  tagline: { marginTop: 6, color: colors.secondary, fontSize: 12, textAlign: 'center' },
  welcomeCopy: { marginTop: 32 },
  welcome: { color: colors.text, fontSize: 24, fontWeight: '800' },
  description: { color: colors.secondary, fontSize: 13, marginTop: 5 },
  cards: { gap: 12, marginTop: 18 },
  card: { minHeight: 92, backgroundColor: colors.white, borderRadius: 18, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', padding: 14, shadowColor: '#14243A', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 3 },
  icon: { width: 54, height: 54, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  cardCopy: { flex: 1 },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
  cardSubtitle: { color: colors.secondary, fontSize: 12, marginTop: 4 },
  demoBadge: { alignSelf: 'center', backgroundColor: colors.softAmber, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, marginTop: 20 },
  demoText: { color: '#9A6700', fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
});
