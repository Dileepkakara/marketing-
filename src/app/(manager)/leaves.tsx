import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { router } from 'expo-router';
import { Pressable } from 'react-native';

export default function ManagerLeaves() {
  const leaves = useAppStore((state) => state.leaves);
  const reviewLeave = useAppStore((state) => state.reviewLeave);
  const forwardLeaveToAdmin = useAppStore((state) => state.forwardLeaveToAdmin);
  const [notes, setNotes] = useState('');
  function review(id: string, status: 'approved' | 'rejected') {
    if (status === 'approved') {
      forwardLeaveToAdmin(id, 'Rohan Mehta', notes || 'Reviewed by manager');
      Alert.alert('Forwarded for approval', 'The leave request is now pending Super Admin approval.');
    } else {
      reviewLeave(id, 'rejected', 'Rohan Mehta', notes || 'Rejected by manager');
      Alert.alert('Leave rejected', 'The employee was notified.');
    }
    setNotes('');
  }
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Leave Approvals</Text>
        <TextInput value={notes} onChangeText={setNotes} placeholder="Review notes" style={styles.input} />
        {leaves.map((leave) => (
          <View key={leave.id} style={styles.card}>
            <Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:leave.employeeId}})}><Text style={styles.name}>{leave.employeeName}</Text></Pressable>
            <Text style={styles.meta}>{leave.leaveType} · {leave.fromDate} to {leave.toDate}</Text>
            <Text style={styles.reason}>{leave.reason}</Text>
            <View style={[styles.status, leave.status === 'approved' && styles.approved]}><Text style={styles.statusText}>{leave.status}</Text></View>
            {leave.status === 'pending' || leave.status === 'pending_manager_approval' ? (
              <View style={styles.actions}>
                <ActionButton label="REJECT" variant="secondary" onPress={() => review(leave.id, 'rejected')} />
                <ActionButton label="ACCEPT" onPress={() => review(leave.id, 'approved')} />
              </View>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800', marginBottom: 14 },
  input: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, paddingHorizontal: 12, marginBottom: 12 },
  card: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10 },
  name: { color: colors.text, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.secondary, fontSize: 12, marginTop: 4 },
  reason: { color: colors.text, fontSize: 12, marginTop: 12 },
  status: { alignSelf: 'flex-start', borderRadius: 10, backgroundColor: colors.softAmber, paddingHorizontal: 8, paddingVertical: 5, marginTop: 10 },
  approved: { backgroundColor: colors.softEmerald },
  statusText: { color: colors.emerald, fontSize: 10, fontWeight: '800', textTransform: 'capitalize' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
});
