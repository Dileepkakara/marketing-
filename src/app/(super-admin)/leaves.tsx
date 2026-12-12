import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { router } from 'expo-router';
import { Pressable } from 'react-native';

export default function SuperAdminLeaves() {
  const leaves = useAppStore((state) => state.leaves);
  const reviewLeaveByAdmin = useAppStore((state) => state.reviewLeaveByAdmin);
  const [notes, setNotes] = useState<Record<string, string>>({});
  function review(id: string, status: 'approved' | 'rejected') {
    reviewLeaveByAdmin(id, status, 'Victoria Shah', notes[id] || (status === 'approved' ? 'Approved by Super Admin' : 'Rejected by Super Admin'));
    Alert.alert(status === 'approved' ? 'Leave approved' : 'Leave rejected', 'Dilip received an in-app notification.');
  }
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Leave Management</Text>
        {leaves.map((leave) => (
          <View key={leave.id} style={styles.card}>
            <Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:leave.employeeId}})}><Text style={styles.name}>{leave.employeeName}</Text></Pressable>
            <Text style={styles.meta}>{leave.leaveType} · {leave.fromDate} to {leave.toDate}</Text>
            <Text style={styles.reason}>{leave.reason}</Text>
            <Text style={styles.status}>{leave.status}</Text>
            {leave.status === 'pending_admin_approval' ? (
              <View>
                <TextInput value={notes[leave.id] || ''} onChangeText={(value)=>setNotes((current)=>({...current,[leave.id]:value}))} placeholder="Review notes or rejection reason" style={styles.input} />
                <View style={styles.actions}>
                  <ActionButton label="REJECT" variant="secondary" onPress={()=>review(leave.id,'rejected')} />
                  <ActionButton label="ACCEPT" onPress={()=>review(leave.id,'approved')} />
                </View>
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
  card: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10 },
  name: { color: colors.text, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.secondary, fontSize: 12, marginTop: 4 },
  reason: { color: colors.text, fontSize: 12, marginTop: 10 },
  status: { alignSelf: 'flex-start', color: colors.emerald, backgroundColor: colors.softEmerald, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 5, marginTop: 10, fontSize: 10, fontWeight: '800', textTransform: 'capitalize' },
  input: { height:48, borderRadius:12, borderWidth:1, borderColor:colors.border, paddingHorizontal:12, marginTop:12 },
  actions: { flexDirection:'row', gap:10, marginTop:12 },
});
