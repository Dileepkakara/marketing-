import React, { useState } from 'react';
import { router } from 'expo-router';
import { Pressable } from 'react-native';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function SuperAdminTasks() {
  const allEmployees = useAppStore((state) => state.employees);
  const employees = allEmployees.filter((employee) => employee.designation === 'Field Marketer');
  const tasks = useAppStore((state) => state.tasks);
  const addTask = useAppStore((state) => state.addTask);
  const cancelTask = useAppStore((state) => state.cancelTask);
  const [employeeId, setEmployeeId] = useState('EMP001');
  const [business, setBusiness] = useState('ABC Restaurant');
  const [purpose, setPurpose] = useState('Marketing');
  function assign() {
    const employee = employees.find((item) => item.id === employeeId);
    if (!employee) {
      Alert.alert('Employee required', 'Select an employee for this task.');
      return;
    }
    addTask({
      id: `T-${Date.now().toString().slice(-4)}`,
      title: 'Business marketing visit',
      businessName: business,
      location: 'MVP Colony',
      marketType: 'Restaurant',
      address: 'MVP Colony',
      purpose,
      description: 'Explain company services and collect market feedback.',
      instructions: 'Submit a geo-tagged visit photo.',
      priority: 'high',
      dueDate: 'Today',
      status: 'assigned',
      assignee: employee.name,
      employeeId: employee.id,
      assignedBy: 'Victoria Shah',
      assignedAt: new Date().toLocaleString(),
    });
    Alert.alert('Task assigned', `${employee.name} received the task notification.`);
  }
  return (
    <Screen><ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Task Management</Text>
      <View style={styles.form}>
        <Text style={styles.label}>EMPLOYEE</Text>
        <View style={styles.row}>{employees.map((employee)=><Text key={employee.id} onPress={()=>setEmployeeId(employee.id)} style={[styles.choice,employeeId===employee.id&&styles.choiceActive]}>{employee.name}</Text>)}</View>
        <Text style={styles.label}>BUSINESS</Text>
        <Text onPress={()=>setBusiness('ABC Restaurant')} style={styles.field}>{business}</Text>
        <Text style={styles.label}>PURPOSE</Text>
        <Text onPress={()=>setPurpose('Marketing')} style={styles.field}>{purpose}</Text>
        <ActionButton label="Assign Task & Notify" onPress={assign}/>
      </View>
      <Text style={styles.section}>All Tasks</Text>
      {tasks.map((task)=><Pressable key={task.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/operations/task/[id]',params:{id:task.id}})} style={styles.card}><View style={{flex:1}}><Text style={styles.cardTitle}>{task.title}</Text><Text style={styles.meta}>{task.assignee} · {task.businessName} · {task.status}</Text></View><Text onPress={()=>{Alert.alert('Cancel task','Remove this assigned task?',[{text:'Keep',style:'cancel'},{text:'Cancel',style:'destructive',onPress:()=>cancelTask(task.id)}])}} style={styles.cancel}>Cancel</Text></Pressable>)}
    </ScrollView></Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},title:{color:colors.text,fontSize:24,fontWeight:'800',marginBottom:14},form:{backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:14,marginBottom:12},label:{color:colors.secondary,fontSize:10,fontWeight:'800',marginBottom:7},row:{flexDirection:'row',flexWrap:'wrap',gap:7,marginBottom:12},choice:{backgroundColor:colors.background,borderRadius:20,paddingHorizontal:12,paddingVertical:8,color:colors.secondary,fontSize:12,fontWeight:'700'},choiceActive:{backgroundColor:colors.softEmerald,color:colors.emerald},field:{height:50,borderRadius:12,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,paddingTop:14,marginBottom:12,color:colors.text},section:{color:colors.text,fontSize:16,fontWeight:'800',marginBottom:10},card:{minHeight:68,borderRadius:14,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,paddingHorizontal:12,marginBottom:8,flexDirection:'row',alignItems:'center'},cardTitle:{color:colors.text,fontSize:14,fontWeight:'800'},meta:{color:colors.secondary,fontSize:11,marginTop:4},cancel:{color:colors.error,fontSize:10,fontWeight:'800'}});
