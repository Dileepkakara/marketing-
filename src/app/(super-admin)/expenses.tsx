import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { router } from 'expo-router';
import { Pressable } from 'react-native';

export default function SuperAdminExpenses() {
  const expenses = useAppStore((state) => state.expenses);
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const pending = expenses.filter((expense) => expense.status === 'pending').length;
  return (
    <Screen><ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Expense Management</Text>
      <View style={styles.summary}><Text style={styles.summaryText}>Total ₹{total}</Text><Text style={styles.summaryMeta}>{pending} pending approvals</Text></View>
      {expenses.map((expense)=><View key={expense.id} style={styles.card}><View style={{flex:1}}><Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:expense.employeeId||'EMP001'}})}><Text style={styles.name}>{expense.employeeName || 'Field employee'} · {expense.category}</Text></Pressable><Text style={styles.meta}>{expense.description} · {expense.status}</Text></View><Text style={styles.amount}>₹{expense.amount}</Text></View>)}
    </ScrollView></Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},title:{color:colors.text,fontSize:24,fontWeight:'800',marginBottom:14},summary:{height:82,borderRadius:16,backgroundColor:colors.navy,padding:16,marginBottom:12},summaryText:{color:colors.white,fontSize:22,fontWeight:'800'},summaryMeta:{color:'#C8D3D0',fontSize:11,marginTop:5},card:{minHeight:68,borderRadius:14,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,paddingHorizontal:14,marginBottom:8,flexDirection:'row',alignItems:'center'},name:{color:colors.text,fontSize:13,fontWeight:'800'},meta:{color:colors.secondary,fontSize:11,marginTop:4},amount:{color:colors.text,fontSize:14,fontWeight:'800'}});
