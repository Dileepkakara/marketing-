import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/common/Screen';
import { MetricCard } from '../../components/cards/MetricCard';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function EmployeeProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const employees = useAppStore((state) => state.employees);
  const visits = useAppStore((state) => state.visits);
  const expenses = useAppStore((state) => state.expenses);
  const attendance = useAppStore((state) => state.attendance);
  const leaves = useAppStore((state) => state.leaves);
  const tasks = useAppStore((state) => state.tasks);
  const locationLogs = useAppStore((state) => state.locationLogs);
  const employee = employees.find((item) => item.id === id);
  if (!employee) {
    return <Screen><Text style={styles.title}>Employee not found</Text></Screen>;
  }
  const employeeVisits = visits.filter((item) => item.employeeId === employee.id);
  const employeeExpenses = expenses.filter((item) => item.employeeId === employee.id);
  const employeeAttendance = attendance.filter((item) => item.employeeId === employee.id);
  const employeeLeaves = leaves.filter((item) => item.employeeId === employee.id);
  const employeeTasks = tasks.filter((item) => item.employeeId === employee.id);
  const employeeLocations = locationLogs.filter((item) => item.employeeId === employee.id);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}><ChevronLeft color={colors.navy} size={22} /></Pressable>
        <View style={styles.header}><View style={styles.avatar}><Text style={styles.initial}>{employee.name[0]}</Text></View><View style={{ flex: 1 }}><Text style={styles.title}>{employee.name}</Text><Text style={styles.meta}>{employee.id} · {employee.designation}</Text></View></View>
        <Text style={styles.detail}>{employee.team} · Reporting to {employee.manager}</Text>
        <Text style={styles.detail}>+91 {employee.phone} · {employee.email}</Text>
        <View style={styles.metrics}>
          <MetricCard label="Present Days" value={employeeAttendance.filter((item) => item.status === 'present').length} />
          <MetricCard label="Visits" value={employeeVisits.length} color={colors.emerald} />
          <MetricCard label="Completed Tasks" value={employeeTasks.filter((item) => item.status === 'completed').length} color={colors.amber} />
          <MetricCard label="Pending Tasks" value={employeeTasks.filter((item) => item.status !== 'completed').length} color={colors.error} />
        </View>
        <Text style={styles.section}>Expense History</Text>
        {employeeExpenses.length ? employeeExpenses.map((expense) => <View key={expense.id} style={styles.row}><Text style={styles.rowTitle}>{expense.category} · ₹{expense.amount}</Text><Text style={styles.rowMeta}>{expense.status}</Text></View>) : <Text style={styles.empty}>No expenses recorded.</Text>}
        <Text style={styles.section}>Visit History</Text>
        {employeeVisits.length ? employeeVisits.map((visit) => <View key={visit.id} style={styles.row}><Text style={styles.rowTitle}>{visit.businessName}</Text><Text style={styles.rowMeta}>{visit.reviewStatus || 'pending'} · {visit.checkInTime || visit.date}</Text></View>) : <Text style={styles.empty}>No visits recorded.</Text>}
        <Text style={styles.section}>Leave History</Text>
        {employeeLeaves.length ? employeeLeaves.map((leave) => <View key={leave.id} style={styles.row}><Text style={styles.rowTitle}>{leave.leaveType} · {leave.status}</Text><Text style={styles.rowMeta}>{leave.fromDate} to {leave.toDate}</Text></View>) : <Text style={styles.empty}>No leave requests recorded.</Text>}
        <Text style={styles.section}>GPS Location History</Text>
        {employeeLocations.length ? employeeLocations.slice(0,10).map((location)=><View key={location.id} style={styles.row}><Text style={styles.rowTitle}>{location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}</Text><Text style={styles.rowMeta}>{location.isWorking?'Active tracking':'Tracking stopped'} · ±{location.accuracy ? Math.round(location.accuracy)+'m':'unknown'} · {new Date(location.timestamp).toLocaleTimeString()}</Text></View>) : <Text style={styles.empty}>No GPS updates recorded.</Text>}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 12, paddingBottom: 28 },
  back: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: colors.softEmerald, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  initial: { color: colors.emerald, fontSize: 24, fontWeight: '800' },
  title: { color: colors.text, fontSize: 22, fontWeight: '800' },
  meta: { color: colors.secondary, fontSize: 12, marginTop: 3 },
  detail: { color: colors.secondary, fontSize: 12, marginTop: 4 },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 16 },
  section: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 12, marginBottom: 8 },
  row: { backgroundColor: colors.white, borderRadius: 12, borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 8 },
  rowTitle: { color: colors.text, fontSize: 13, fontWeight: '700' },
  rowMeta: { color: colors.secondary, fontSize: 11, marginTop: 4 },
  empty: { color: colors.secondary, backgroundColor: colors.white, borderRadius: 12, borderWidth: 1, borderColor: colors.border, padding: 14, fontSize: 12 },
});
