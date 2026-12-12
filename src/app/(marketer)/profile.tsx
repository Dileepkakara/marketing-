import { router } from 'expo-router';
import { LogOut, ShieldCheck } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert,ScrollView,StyleSheet,Text,TextInput,View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { authRepository } from '../../services/auth/authService';

export default function Profile(){
 const reset=useAppStore(s=>s.resetDemo);const user=useAppStore(s=>s.user);
 const signOut=useAppStore(s=>s.signOut);
 const employee=useAppStore(s=>s.employees.find(e=>e.id==='EMP001'));
 const visits=useAppStore(s=>s.visits);
 const expenses=useAppStore(s=>s.expenses);
 const attendance=useAppStore(s=>s.attendance);
 const leaves=useAppStore(s=>s.leaves);
 const applyLeave=useAppStore(s=>s.applyLeave);
 const allNotifications=useAppStore(s=>s.notifications);
 const notifications=allNotifications.filter(n=>n.role==='marketer');
 const markAllNotificationsRead=useAppStore(s=>s.markAllNotificationsRead);
 const markNotificationRead=useAppStore(s=>s.markNotificationRead);
 const [leaveReason,setLeaveReason]=useState('');
 const [leaveType,setLeaveType]=useState<'Casual'|'Sick'|'Earned'>('Casual');
 const [fromDate,setFromDate]=useState('');
 const [toDate,setToDate]=useState('');
 function logout(){Alert.alert('Sign out','End the current demo session?',[{text:'Cancel',style:'cancel'},{text:'Sign out',style:'destructive',onPress:async()=>{await authRepository.clearSession();signOut();router.replace('/welcome')}}])}
 function submitLeave(){
  if(!leaveReason.trim()){Alert.alert('Reason required','Enter a reason for leave.');return;}
  if(!fromDate.trim()||!toDate.trim()){Alert.alert('Dates required','Enter from and to dates.');return;}
  applyLeave({id:`L-${Date.now()}`,employeeId:'EMP001',employeeName:employee?.name||'Dilip Kumar',leaveType,fromDate,toDate,reason:leaveReason,status:'pending',appliedAt:new Date().toLocaleString()});
  setLeaveReason('');
  Alert.alert('Leave submitted','Manager and Super Admin notifications were created.');
 }
 const employeeVisits=visits.filter(v=>v.employeeId==='EMP001');
 const employeeAttendance=attendance.filter(a=>a.employeeId==='EMP001');
 return <Screen><ScrollView contentContainerStyle={styles.content}><View style={styles.profileCard}><View style={styles.avatar}><Text style={styles.initial}>{employee?.name?.[0]||user?.name?.[0]||'D'}</Text></View><Text style={styles.name}>{employee?.name||user?.name||'Dilip Kumar'}</Text><Text style={styles.phone}>+91 {employee?.phone||user?.phone||'9876500011'}</Text><View style={styles.role}><ShieldCheck color={colors.emerald} size={14}/><Text style={styles.roleText}>MARKETER · EMP001</Text></View></View>
 <View style={styles.stats}><View style={styles.stat}><Text style={styles.statValue}>{employeeAttendance.length}</Text><Text style={styles.statLabel}>Working Days</Text></View><View style={styles.stat}><Text style={styles.statValue}>{employeeVisits.length}</Text><Text style={styles.statLabel}>Visits</Text></View><View style={styles.stat}><Text style={styles.statValue}>₹{expenses.filter(e=>e.employeeId==='EMP001').reduce((sum,e)=>sum+e.amount,0)}</Text><Text style={styles.statLabel}>Expenses</Text></View></View>
 <View style={styles.leaveCard}><Text style={styles.section}>Apply for leave</Text><View style={{flexDirection:'row',gap:7,marginBottom:10}}>{(['Casual','Sick','Earned'] as const).map(type=><Text key={type} onPress={()=>setLeaveType(type)} style={[styles.leaveType,leaveType===type&&styles.leaveTypeActive]}>{type}</Text>)}</View><TextInput value={fromDate} onChangeText={setFromDate} placeholder="From date (YYYY-MM-DD)" style={styles.input}/><TextInput value={toDate} onChangeText={setToDate} placeholder="To date (YYYY-MM-DD)" style={styles.input}/><TextInput value={leaveReason} onChangeText={setLeaveReason} placeholder="Reason" style={styles.input}/><ActionButton label="Submit Leave Request" onPress={submitLeave}/>{leaves.filter(l=>l.employeeId==='EMP001').map(l=><Text key={l.id} style={styles.leaveText}>{l.leaveType} · {String(l.status).replaceAll('_',' ')}</Text>)}</View>
 <View style={styles.leaveCard}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={styles.section}>Notifications</Text><Text onPress={markAllNotificationsRead} style={{color:colors.emerald,fontSize:11,fontWeight:'800'}}>Mark all read</Text></View>{notifications.slice(0,5).map(n=><Text key={n.id} onPress={()=>{markNotificationRead(n.id);if(n.relatedType==='task')router.push('/(marketer)/tasks');else if(n.relatedType==='expense')router.push('/(marketer)/expenses');else if(n.relatedType==='leave'||n.relatedType==='visit')router.push('/(marketer)/visits');}} style={[styles.leaveText,!n.read&&{color:colors.text,fontWeight:'700'}]}>{n.title} · {n.body}</Text>)}</View>
 <ActionButton label="Switch Demo Role" variant="secondary" onPress={()=>router.replace('/welcome')}/>
 <ActionButton label="Reset Demo Data" variant="secondary" onPress={()=>Alert.alert('Demo reset','Demo records are restored to the initial state.',[{text:'Cancel',style:'cancel'},{text:'Reset',onPress:reset}])}/><View style={styles.spacer}/><ActionButton label="Sign Out" variant="danger" onPress={logout}/></ScrollView></Screen>;
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:24},profileCard:{backgroundColor:colors.white,borderRadius:18,borderWidth:1,borderColor:colors.border,alignItems:'center',paddingVertical:24,marginBottom:12},avatar:{width:68,height:68,borderRadius:34,backgroundColor:colors.softEmerald,alignItems:'center',justifyContent:'center'},initial:{color:colors.emerald,fontSize:28,fontWeight:'800'},name:{color:colors.text,fontSize:20,fontWeight:'800',marginTop:12},phone:{color:colors.secondary,fontSize:13,marginTop:4},role:{flexDirection:'row',alignItems:'center',backgroundColor:colors.softEmerald,borderRadius:20,paddingHorizontal:10,paddingVertical:6,marginTop:12},roleText:{color:colors.emerald,fontSize:10,fontWeight:'900',marginLeft:5},stats:{flexDirection:'row',justifyContent:'space-between',marginBottom:12},stat:{width:'31%',height:72,borderRadius:14,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,alignItems:'center',justifyContent:'center'},statValue:{color:colors.text,fontSize:16,fontWeight:'800'},statLabel:{color:colors.secondary,fontSize:9,marginTop:4},leaveCard:{backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:14,marginBottom:12},section:{color:colors.text,fontSize:15,fontWeight:'800',marginBottom:10},input:{height:48,borderRadius:12,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,marginBottom:10},leaveType:{borderRadius:20,backgroundColor:colors.background,paddingHorizontal:10,paddingVertical:7,color:colors.secondary,fontSize:11,fontWeight:'700'},leaveTypeActive:{backgroundColor:colors.softEmerald,color:colors.emerald},leaveText:{color:colors.secondary,fontSize:12,marginTop:10},spacer:{height:18}});
