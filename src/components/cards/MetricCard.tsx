import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/theme';

export function MetricCard({ label, value, color = colors.navy }: { label: string; value: string | number; color?: string }) {
  return (
    <View style={styles.card}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { width: '48%', minHeight: 100, backgroundColor: colors.white, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  dot: { width: 8, height: 8, borderRadius: 4, marginBottom: 12 },
  value: { color: colors.text, fontSize: 22, fontWeight: '800' },
  label: { color: colors.secondary, fontSize: 12, marginTop: 4 },
});
