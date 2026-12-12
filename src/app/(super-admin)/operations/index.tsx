import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Screen } from '../../../components/common/Screen';
import { useAppStore } from '../../../store/appStore';
import { colors } from '../../../theme/theme';

type OperationKind = 'task' | 'visit' | 'expense' | 'leave';

export default function Operations() {
  const tasks = useAppStore((state) => state.tasks);
  const visits = useAppStore((state) => state.visits);
  const expenses = useAppStore((state) => state.expenses);
  const leaves = useAppStore((state) => state.leaves);
  const selectedFilter = useAppStore((state) => state.operationsFilter);
  const setSelectedFilter = useAppStore((state) => state.setOperationsFilter);
  const search = useAppStore((state) => state.operationsSearch);
  const setSearch = useAppStore((state) => state.setOperationsSearch);
  const dateFilter = useAppStore((state) => state.operationsDate);
  const setDateFilter = useAppStore((state) => state.setOperationsDate);
  const records = useMemo(() => [
    ...tasks.map((task) => ({ id: task.id, kind: 'task' as OperationKind, title: task.businessName, meta: `${task.assignee} · ${task.purpose} · ${task.dueDate}`, status: task.status })),
    ...visits.map((visit) => ({ id: visit.id, kind: 'visit' as OperationKind, title: visit.businessName, meta: `${visit.employeeName || 'Employee'} · ${visit.marketType} · ${visit.date}`, status: visit.reviewStatus || visit.status })),
    ...expenses.map((expense) => ({ id: expense.id, kind: 'expense' as OperationKind, title: `${expense.category} · ₹${expense.amount}`, meta: `${expense.employeeName || 'Employee'} · ${expense.description} · ${expense.date}`, status: expense.status })),
    ...leaves.map((leave) => ({ id: leave.id, kind: 'leave' as OperationKind, title: leave.employeeName, meta: `${leave.leaveType} · ${leave.fromDate} to ${leave.toDate}`, status: leave.status })),
  ], [tasks, visits, expenses, leaves]);
  const filtered = records.filter((record) => {
    const status = record.status.toLowerCase();
    let matchesStatus = selectedFilter === 'All';
    if (selectedFilter === 'Pending') matchesStatus = status.includes('pending') || status === 'assigned';
    if (selectedFilter === 'In Progress') matchesStatus = status.includes('progress') || status === 'accepted';
    if (selectedFilter === 'Completed') matchesStatus = status === 'completed' || status === 'verified';
    if (selectedFilter === 'Approved') matchesStatus = status === 'approved';
    if (selectedFilter === 'Rejected') matchesStatus = status === 'rejected';
    const haystack = `${record.id} ${record.title} ${record.meta}`.toLowerCase();
    return matchesStatus && (!search.trim() || haystack.includes(search.trim().toLowerCase())) && (!dateFilter.trim() || haystack.includes(dateFilter.trim().toLowerCase()));
  });
  const filters = ['All', 'Pending', 'In Progress', 'Completed', 'Approved', 'Rejected'];
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Operations</Text>
        <Text style={styles.subtitle}>{filtered.length} matching records</Text>
        <TextInput value={search} onChangeText={setSearch} placeholder="Search operations" style={styles.search} />
        <TextInput value={dateFilter} onChangeText={setDateFilter} placeholder="Date or date text filter" style={styles.search} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {filters.map((filter) => <Text key={filter} onPress={() => setSelectedFilter(filter)} style={[styles.filter, selectedFilter === filter && styles.filterActive]}>{filter}</Text>)}
        </ScrollView>
        {filtered.length === 0 ? (
          <View style={styles.empty}><Text style={styles.emptyTitle}>No matching records</Text><Text style={styles.emptyText}>Try another status, search term or date.</Text></View>
        ) : filtered.map((record) => (
          <Pressable key={`${record.kind}-${record.id}`} accessibilityRole="button" onPress={() => router.push({ pathname: `/operations/${record.kind}/[id]`, params: { id: record.id } })} style={styles.record}>
            <View style={{ flex: 1 }}><Text style={styles.recordTitle}>{record.title}</Text><Text style={styles.recordMeta}>{record.meta}</Text></View>
            <View style={styles.status}><Text style={styles.statusText}>{record.status.replaceAll('_', ' ')}</Text></View>
            <ChevronRight color={colors.secondary} size={18} />
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.secondary, fontSize: 12, marginTop: 5, marginBottom: 12 },
  search: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, paddingHorizontal: 12, marginBottom: 8 },
  filters: { gap: 7, paddingBottom: 10 },
  filter: { borderRadius: 20, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 7, color: colors.secondary, fontSize: 11, fontWeight: '700' },
  filterActive: { backgroundColor: colors.softEmerald, borderColor: colors.emerald, color: colors.emerald },
  record: { minHeight: 74, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, paddingHorizontal: 12, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  recordTitle: { color: colors.text, fontSize: 13, fontWeight: '800' },
  recordMeta: { color: colors.secondary, fontSize: 10, marginTop: 4 },
  status: { borderRadius: 10, backgroundColor: colors.softAmber, paddingHorizontal: 8, paddingVertical: 5, marginHorizontal: 8 },
  statusText: { color: colors.text, fontSize: 9, fontWeight: '800', textTransform: 'capitalize' },
  empty: { alignItems: 'center', backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 24 },
  emptyTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  emptyText: { color: colors.secondary, fontSize: 11, marginTop: 5 },
});
