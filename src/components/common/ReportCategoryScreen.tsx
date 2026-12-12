import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { Screen } from './Screen';

export type Category = 'attendance' | 'tasks' | 'visits' | 'tracking' | 'expenses' | 'leaves' | 'complaints' | 'performance';

export function ReportCategoryScreen({ category }: { category: Category }) {
  const employees = useAppStore((state)=>state.employees);
  const attendance = useAppStore((state)=>state.attendance);
  const tasks = useAppStore((state)=>state.tasks);
  const visits = useAppStore((state)=>state.visits);
  const locationLogs = useAppStore((state)=>state.locationLogs);
  const expenses = useAppStore((state)=>state.expenses);
  const leaves = useAppStore((state)=>state.leaves);
  const [search,setSearch]=useState('');
  const [status,setStatus]=useState('All');
  const records=useMemo(()=>{
    if(category==='attendance')return attendance.map((item)=>({id:item.id,routeId:item.employeeId,title:employees.find(e=>e.id===item.employeeId)?.name||item.employeeId,meta:`${item.date} · ${item.checkIn||'No check-in'}${item.checkOut?` – ${item.checkOut}`:''}`,status:item.status,kind:'attendance'}));
    if(category==='tasks')return tasks.map((item)=>({id:item.id,routeId:item.id,title:item.title,meta:`${item.assignee} · ${item.businessName} · Due ${item.dueDate}`,status:item.status,kind:'task'}));
    if(category==='visits')return visits.map((item)=>({id:item.id,routeId:item.id,title:item.businessName,meta:`${item.employeeName||item.employeeId||'Employee'} · ${item.marketType} · ${item.date}`,status:item.reviewStatus||item.status,kind:'visit'}));
    if(category==='tracking')return locationLogs.map((item)=>({id:item.id,routeId:item.employeeId,title:item.employeeName,meta:`${item.latitude.toFixed(5)}, ${item.longitude.toFixed(5)} · ±${item.accuracy?Math.round(item.accuracy):'unknown'}m`,status:item.isWorking?'active':'stopped',kind:'tracking'}));
    if(category==='expenses')return expenses.map((item)=>({id:item.id,routeId:item.id,title:`${item.category} · ₹${item.amount}`,meta:`${item.employeeName||item.employeeId||'Employee'} · ${item.description} · ${item.date}`,status:item.status,kind:'expense'}));
    if(category==='leaves')return leaves.map((item)=>({id:item.id,routeId:item.id,title:item.employeeName,meta:`${item.leaveType} · ${item.fromDate} to ${item.toDate} · ${item.reason}`,status:item.status,kind:'leave'}));
    if(category==='complaints')return [];
    return employees.map((item)=>({id:item.id,routeId:item.id,title:item.name,meta:`${tasks.filter(t=>t.employeeId===item.id&&t.status==='completed').length} completed tasks · ${visits.filter(v=>v.employeeId===item.id).length} visits`,status:item.workStatus,kind:'employee'}));
  },[category,employees,attendance,tasks,visits,locationLogs,expenses,leaves]);
  const statuses=['All',...Array.from(new Set(records.map((record)=>record.status)))];
  const filtered=records.filter((record)=>(status==='All'||record.status===status)&&`${record.id} ${record.title} ${record.meta}`.toLowerCase().includes(search.toLowerCase()));
  const titleMap:Record<Category,string>={attendance:'Attendance Report Details',tasks:'Task Report Details',visits:'Visit Report Details',tracking:'Tracking Report Details',expenses:'Expense Report Details',leaves:'Leave Report Details',complaints:'Complaint Report Details',performance:'Team Performance Details'};
  function open(record:any){
    if(record.kind==='task')router.push({pathname:'/operations/task/[id]',params:{id:record.routeId}});
    else if(record.kind==='visit')router.push({pathname:'/operations/visit/[id]',params:{id:record.routeId}});
    else if(record.kind==='expense')router.push({pathname:'/operations/expense/[id]',params:{id:record.routeId}});
    else if(record.kind==='leave')router.push({pathname:'/operations/leave/[id]',params:{id:record.routeId}});
    else if(record.kind==='employee'||record.kind==='attendance')router.push({pathname:'/employee/[id]',params:{id:record.routeId}});
    else if(record.kind==='tracking')router.push('/tracking');
  }
  return (
    <Screen>
      <View style={styles.header}><Pressable accessibilityRole="button" onPress={()=>router.back()} style={styles.back}><ChevronLeft color={colors.navy} size={22}/></Pressable><View><Text style={styles.title}>{titleMap[category]}</Text><Text style={styles.subtitle}>{filtered.length} matching records</Text></View></View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Search records" style={styles.search}/>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{statuses.map((item)=><Text key={item} onPress={()=>setStatus(item)} style={[styles.filter,status===item&&styles.filterActive]}>{item.replaceAll('_',' ')}</Text>)}</ScrollView>
      {filtered.length===0?<View style={styles.empty}><Text style={styles.emptyTitle}>No records found</Text><Text style={styles.emptyText}>Try another status or search term.</Text></View>:<ScrollView contentContainerStyle={styles.records} showsVerticalScrollIndicator={false}>{filtered.map((record)=><Pressable key={record.id} accessibilityRole="button" onPress={()=>open(record)} style={styles.card}><View style={{flex:1}}><Text style={styles.cardTitle}>{record.title}</Text><Text style={styles.meta}>{record.meta}</Text></View><View style={styles.status}><Text style={styles.statusText}>{record.status.replaceAll('_',' ')}</Text></View></Pressable>)}</ScrollView>}
    </Screen>
  );
}
const styles=StyleSheet.create({header:{height:76,flexDirection:'row',alignItems:'center'},back:{width:44,height:44,borderRadius:12,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,alignItems:'center',justifyContent:'center',marginRight:10},title:{color:colors.text,fontSize:20,fontWeight:'800'},subtitle:{color:colors.secondary,fontSize:11,marginTop:3},search:{height:48,borderRadius:12,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,paddingHorizontal:12,marginBottom:8},filters:{gap:7,paddingBottom:8},filter:{borderRadius:20,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,paddingHorizontal:11,paddingVertical:7,color:colors.secondary,fontSize:10,fontWeight:'700'},filterActive:{backgroundColor:colors.softEmerald,borderColor:colors.emerald,color:colors.emerald},records:{paddingBottom:28},card:{minHeight:68,borderRadius:14,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,paddingHorizontal:12,marginBottom:8,flexDirection:'row',alignItems:'center'},cardTitle:{color:colors.text,fontSize:13,fontWeight:'800'},meta:{color:colors.secondary,fontSize:10,marginTop:4},status:{borderRadius:10,backgroundColor:colors.softAmber,paddingHorizontal:8,paddingVertical:5},statusText:{color:colors.text,fontSize:9,fontWeight:'800',textTransform:'capitalize'},empty:{alignItems:'center',backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:24},emptyTitle:{color:colors.text,fontSize:14,fontWeight:'800'},emptyText:{color:colors.secondary,fontSize:11,marginTop:5}});
