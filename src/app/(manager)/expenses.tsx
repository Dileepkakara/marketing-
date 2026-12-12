import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { router } from 'expo-router';
import { Pressable } from 'react-native';

export default function ManagerExpenses() {
  const expenses = useAppStore((state) => state.expenses);
  const reviewExpense = useAppStore((state) => state.reviewExpense);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  function review(id: string, status: 'approved' | 'rejected') {
    reviewExpense(id, status, 'Rohan Mehta', reasons[id]);
    Alert.alert(status === 'approved' ? 'Expense approved' : 'Expense rejected', 'The shared expense record was updated.');
  }
  return (
    <Screen><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Expense Approvals</Text>
      {expenses.map((expense) => (
        <View key={expense.id} style={styles.card}>
          <Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:expense.employeeId||'EMP001'}})}><Text style={styles.employee}>{expense.employeeName || 'Field employee'}</Text></Pressable>
          <Text style={styles.amount}>₹{expense.amount} · {expense.category}</Text>
          <Text style={styles.meta}>{expense.description} · {expense.status}</Text>
          {expense.status === 'pending' ? (
            <>
              <TextInput value={reasons[expense.id] || ''} onChangeText={(value) => setReasons((current) => ({ ...current, [expense.id]: value }))} placeholder="Rejection reason" style={styles.input} />
              <View style={styles.actions}><ActionButton label="Reject" variant="secondary" onPress={() => review(expense.id, 'rejected')} /><ActionButton label="Approve" onPress={() => review(expense.id, 'approved')} /></View>
            </>
          ) : null}
        </View>
      ))}
    </ScrollView></Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},title:{color:colors.text,fontSize:24,fontWeight:'800',marginBottom:14},card:{backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:14,marginBottom:10},employee:{color:colors.emerald,fontSize:11,fontWeight:'800'},amount:{color:colors.text,fontSize:16,fontWeight:'800',marginTop:4},meta:{color:colors.secondary,fontSize:12,marginTop:5},input:{height:48,borderRadius:12,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,marginTop:12},actions:{flexDirection:'row',gap:10,marginTop:12}});
