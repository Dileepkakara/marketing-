import React from 'react';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MetricCard } from '../../components/cards/MetricCard';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { colors } from '../../theme/theme';
import { StatusDot } from '../../components/common/StatusDot';
import { useAppStore } from '../../store/appStore';
import { Pressable } from 'react-native';

export default function ManagerDashboard() {
  const allEmployees=useAppStore(s=>s.employees);
  const employees=allEmployees.filter(e=>e.manager==='Rohan Mehta');
  const tasks=useAppStore(s=>s.tasks);
  const visits=useAppStore(s=>s.visits);
  const expenses=useAppStore(s=>s.expenses);
  const leaves=useAppStore(s=>s.leaves);
  const teamIds=employees.map(e=>e.id);
  const teamTasks=tasks.filter(t=>t.employeeId ? teamIds.includes(t.employeeId) : false);
  const teamVisits=visits.filter(v=>v.employeeId ? teamIds.includes(v.employeeId) : false);
  const pendingApprovals=expenses.filter(e=>e.status==='pending').length+leaves.filter(l=>l.status==='pending'||l.status==='pending_manager_approval').length;
  return (
    <Screen><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.overline}>MANAGER WORKSPACE</Text><Text style={styles.title}>Good morning, Rohan</Text>
      <View style={styles.metrics}><MetricCard label="Team Members" value={employees.length} /><MetricCard label="Working Today" value={employees.filter(e=>e.workStatus==='working').length} color={colors.emerald}/><MetricCard label="Open Tasks" value={teamTasks.filter(t=>t.status!=='completed').length} color={colors.amber}/><MetricCard label="Pending Approvals" value={pendingApprovals} color={colors.error}/></View>
      <ActionButton label="+ Assign New Task" onPress={() => router.push('/(manager)/tasks')} />
      <View style={{height:10}} />
      <ActionButton label="Review Visits" variant="secondary" onPress={() => router.push('/(manager)/visits')} />
      <View style={{height:10}} />
      <ActionButton label="Review Leave Requests" variant="secondary" onPress={() => router.push('/(manager)/leaves')} />
      <Text style={styles.section}>Team status</Text>
      {employees.map((employee,i)=><Pressable key={employee.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:employee.id}})} style={styles.person}><View style={[styles.avatar,{backgroundColor:i===0?colors.softEmerald:i===1?colors.softAmber:'#EDF0F3'}]}><Text style={styles.initial}>{employee.name[0]}</Text></View><View style={{flex:1}}><View style={{flexDirection:'row',alignItems:'center',gap:7}}><Text style={styles.personName}>{employee.name}</Text><StatusDot status={employee.workStatus==='working'?'green':employee.workStatus==='leave'?'yellow':employee.workStatus==='offline'?'grey':'red'} /></View><Text style={styles.personStatus}>{employee.workStatus==='working'?`${teamVisits.filter(v=>v.employeeId===employee.id).length} visits today`:employee.workStatus==='leave'?'On leave':employee.workStatus==='offline'?'Tracking unavailable':'Not started'}</Text></View></Pressable>)}
    </ScrollView></Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:16,paddingBottom:24},overline:{color:colors.emerald,fontSize:10,fontWeight:'900',letterSpacing:1},title:{color:colors.text,fontSize:24,fontWeight:'800',marginBottom:18,marginTop:4},metrics:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},section:{color:colors.text,fontSize:16,fontWeight:'800',marginTop:22,marginBottom:10},person:{height:62,backgroundColor:colors.white,borderRadius:14,borderWidth:1,borderColor:colors.border,marginBottom:8,paddingHorizontal:12,flexDirection:'row',alignItems:'center'},avatar:{width:40,height:40,borderRadius:20,alignItems:'center',justifyContent:'center',marginRight:12},initial:{color:colors.navy,fontWeight:'800'},personName:{color:colors.text,fontSize:14,fontWeight:'700'},personStatus:{color:colors.secondary,fontSize:12,marginTop:3}});
