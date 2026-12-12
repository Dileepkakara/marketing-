import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/common/Screen';
import { StatusDot } from '../../components/common/StatusDot';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function Employees() {
  const employees = useAppStore((state) => state.employees);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Employee Management</Text>
        <Text style={styles.subtitle}>{employees.length} employees in the shared demo workspace</Text>
        {employees.map((employee) => (
          <Pressable key={employee.id} accessibilityRole="button" onPress={() => router.push({ pathname: '/employee/[id]', params: { id: employee.id } })} style={styles.card}>
            <View style={styles.avatar}><Text style={styles.initial}>{employee.name[0]}</Text></View>
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}><Text style={styles.name}>{employee.name}</Text><StatusDot status={employee.workStatus === 'working' ? 'green' : employee.workStatus === 'leave' ? 'yellow' : employee.workStatus === 'offline' ? 'grey' : 'red'} /></View>
              <Text style={styles.meta}>{employee.id} · {employee.designation}</Text>
              <Text style={styles.team}>{employee.team} · {employee.manager}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.secondary, fontSize: 12, marginTop: 5, marginBottom: 14 },
  card: { minHeight: 74, backgroundColor: colors.white, borderRadius: 14, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 8 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.softEmerald, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  initial: { color: colors.emerald, fontWeight: '800', fontSize: 17 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { color: colors.text, fontSize: 14, fontWeight: '800' },
  meta: { color: colors.secondary, fontSize: 11, marginTop: 3 },
  team: { color: colors.emerald, fontSize: 10, marginTop: 3 },
});
