import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors } from '../../theme/theme';

interface Props { label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'danger'; style?: ViewStyle; disabled?: boolean }
export function ActionButton({ label, onPress, variant = 'primary', style, disabled }: Props) {
  const background = variant === 'secondary' ? colors.white : variant === 'danger' ? colors.error : colors.emerald;
  const textColor = variant === 'secondary' ? colors.emerald : colors.white;
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, { backgroundColor: background, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 }, style]}>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: { minHeight: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent', paddingHorizontal: 18 },
  label: { fontSize: 16, fontWeight: '700' },
});
