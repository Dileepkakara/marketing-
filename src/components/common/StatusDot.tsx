import React from 'react';
import { StyleSheet, View } from 'react-native';

type Status = 'green' | 'red' | 'yellow' | 'grey';
export function StatusDot({ status }: { status: Status }) {
  const colors = { green: '#087F69', red: '#DC4C4C', yellow: '#F2A93B', grey: '#A0AEC0' };
  return <View accessibilityLabel={`${status} status`} style={[styles.dot, { backgroundColor: colors[status] }]} />;
}
const styles = StyleSheet.create({ dot: { width: 9, height: 9, borderRadius: 5 } });
