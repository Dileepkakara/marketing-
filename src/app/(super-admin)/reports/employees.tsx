import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Screen } from '../../../components/common/Screen';
import { useAppStore } from '../../../store/appStore';
import { colors } from '../../../theme/theme';

export default function EmployeeReports() {
  const employees = useAppStore((state)=>state.employees);
  const attendance = useAppStore((state)=>state.attendance);
  const tasks = useAppStore((state)=>state.tasks);
  const visits = useAppStore((state)=>state.visits);
  const expenses = useAppStore((state)=>state.expenses);
  const leaves = useAppStore((state)=>state.leaves);
  const [search,setSearch]=useState('');
  const [team,setTeam]=useState('All');
  const teams=['All',...Array.from(new Set(employees.map((employee)=>employee.team)))];
  const filtered=useMemo(()=>employees.filter((employee)=>(team==='All'||employee.team===team)&&`${employee.name} ${employee.id} ${employee.team}`.toLowerCase().includes(search.toLowerCase())),[employees,team,search]);
  return (
    <Screen>
      <View style={styles.header}><Pressable accessibilityRole="button" onPress={()=>router.back()} style={styles.back}><ChevronLeft color={colors.navy} size={22}/></Pressable><View><Text style={styles.title}>Employee Report Details</Text><Text style={styles.subtitle}>{filtered.length} matching employees</Text></View></View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Search employee" style={styles.search}/>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{teams.map((item)=><Text key={item} onPress={()=>setTeam(item)} style={[styles.filter,team===item&&styles.filterActive]}>{item}</Text>)}</ScrollView>
      <ScrollView contentContainerStyle={styles.records} showsVerticalScrollIndicator={false}>
        {filtered.length===0?<View style={styles.empty}><Text style={styles.emptyTitle}>No employees found</Text><Text style={styles.emptyText}>Try another team or search term.</Text></View>:filtered.map((employee)=>{
          const employeeAttendance=attendance.filter((item)=>item.employeeId===employee.id);
          const employeeTasks=tasks.filter((item)=>item.employeeId===employee.id);
          const employeeVisits=visits.filter((item)=>item.employeeId===employee.id);
          const employeeExpenses=expenses.filter((item)=>item.employeeId===employee.id);
          const employeeLeaves=leaves.filter((item)=>item.employeeId===employee.id);
          return (
            <Pressable key={employee.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:employee.id}})} style={styles.card}>
              <View style={styles.avatar}><Text style={styles.initial}>{employee.name[0]}</Text></View>
              <View style={{flex:1}}><Text style={styles.name}>{employee.name}</Text><Text style={styles.meta}>{employee.id} · {employee.team} · {employee.manager}</Text><Text style={styles.summary}>{employeeAttendance.filter(a=>a.status==='present').length} present · {employeeLeaves.filter(l=>l.status==='approved').length} approved leave · {employeeTasks.filter(t=>t.status==='completed').length}/{employeeTasks.length} tasks · {employeeVisits.length} visits · ₹{employeeExpenses.reduce((sum,e)=>sum+e.amount,0)} expenses</Text></View>
            </Pressable>
          );
        })}
      </ScrollView>
    </Screen>
  );
}
const styles=StyleSheet.create({header:{height:76,flexDirection:'row',alignItems:'center'},back:{width:44,height:44,borderRadius:12,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,alignItems:'center',justifyContent:'center',marginRight:10},title:{color:colors.text,fontSize:20,fontWeight:'800'},subtitle:{color:colors.secondary,fontSize:11,marginTop:3},search:{height:48,borderRadius:12,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,paddingHorizontal:12,marginBottom:8},filters:{gap:7,paddingBottom:8},filter:{borderRadius:20,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,paddingHorizontal:11,paddingVertical:7,color:colors.secondary,fontSize:10,fontWeight:'700'},filterActive:{backgroundColor:colors.softEmerald,borderColor:colors.emerald,color:colors.emerald},records:{paddingBottom:28},card:{minHeight:88,borderRadius:14,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,padding:12,marginBottom:8,flexDirection:'row',alignItems:'center'},avatar:{width:48,height:48,borderRadius:24,backgroundColor:colors.softEmerald,alignItems:'center',justifyContent:'center',marginRight:12},initial:{color:colors.emerald,fontSize:18,fontWeight:'800'},name:{color:colors.text,fontSize:14,fontWeight:'800'},meta:{color:colors.secondary,fontSize:10,marginTop:3},summary:{color:colors.emerald,fontSize:10,marginTop:6,fontWeight:'700'},empty:{alignItems:'center',backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:24},emptyTitle:{color:colors.text,fontSize:14,fontWeight:'800'},emptyText:{color:colors.secondary,fontSize:11,marginTop:5}});
