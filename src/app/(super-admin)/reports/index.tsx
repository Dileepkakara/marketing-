import { router } from 'expo-router';
import { BarChart3, CalendarCheck, ClipboardCheck, DollarSign, MapPin, ShieldCheck, Users } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../../components/common/Screen';
import { useAppStore } from '../../../store/appStore';
import { colors } from '../../../theme/theme';

const reports = [
  { type: 'employees', route: '/reports/employees', title: 'Employee Reports', subtitle: 'Employee directory and account status', icon: Users },
  { type: 'attendance', route: '/reports/attendance', title: 'Attendance Reports', subtitle: 'Present, absence and working hours', icon: CalendarCheck },
  { type: 'tasks', route: '/reports/tasks', title: 'Task Reports', subtitle: 'Assigned, accepted and completed tasks', icon: ClipboardCheck },
  { type: 'visits', route: '/reports/visits', title: 'Visit Reports', subtitle: 'Business visits and verification status', icon: MapPin },
  { type: 'tracking', route: '/reports/tracking', title: 'GPS / Tracking Reports', subtitle: 'Employee location and route history', icon: ShieldCheck },
  { type: 'expenses', route: '/reports/expenses', title: 'Expense Reports', subtitle: 'Daily, category and approval totals', icon: DollarSign },
  { type: 'leaves', route: '/reports/leaves', title: 'Leave Reports', subtitle: 'Pending, approved and rejected leave', icon: CalendarCheck },
  { type: 'complaints', route: '/reports/complaints', title: 'Complaint Reports', subtitle: 'Submitted complaint records', icon: ShieldCheck },
  { type: 'performance', route: '/reports/performance', title: 'Team Performance', subtitle: 'Tasks, visits and employee activity', icon: BarChart3 },
] as const;

export default function Reports() {
  const employees = useAppStore((state) => state.employees);
  const tasks = useAppStore((state) => state.tasks);
  const visits = useAppStore((state) => state.visits);
  const expenses = useAppStore((state) => state.expenses);
  const leaves = useAppStore((state) => state.leaves);
  const attendance = useAppStore((state) => state.attendance);
  const locationLogs = useAppStore((state) => state.locationLogs);
  const counts: Record<string, number> = {
    employees: employees.length,
    attendance: attendance.length,
    tasks: tasks.length,
    visits: visits.length,
    tracking: locationLogs.length,
    expenses: expenses.length,
    leaves: leaves.length,
    complaints: 0,
    performance: employees.length,
  };
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Reports & Analytics</Text>
        <Text style={styles.subtitle}>Open a report for records from the shared demo database</Text>
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <Pressable key={report.type} accessibilityRole="button" accessibilityLabel={`Open ${report.title}`} onPress={() => router.push(report.route)} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
              <View style={styles.icon}><Icon color={colors.emerald} size={21} /></View>
              <View style={styles.copy}><Text style={styles.cardTitle}>{report.title}</Text><Text style={styles.cardSubtitle}>{report.subtitle}</Text></View>
              <View style={styles.count}><Text style={styles.countText}>{counts[report.type]}</Text></View>
            </Pressable>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.secondary, fontSize: 12, marginTop: 5, marginBottom: 14 },
  card: { height: 76, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 9 },
  cardPressed: { opacity: 0.82, transform: [{ scale: 0.995 }] },
  icon: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.softEmerald, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  copy: { flex: 1 },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  cardSubtitle: { color: colors.secondary, fontSize: 11, marginTop: 4 },
  count: { minWidth: 34, height: 34, borderRadius: 17, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  countText: { color: colors.text, fontSize: 12, fontWeight: '800' },
});
