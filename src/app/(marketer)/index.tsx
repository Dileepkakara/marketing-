import { Bell, MapPin, Navigation } from 'lucide-react-native';
import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { MetricCard } from '../../components/cards/MetricCard';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';
import { StatusDot } from '../../components/common/StatusDot';

export default function MarketerHome() {
  const [locationState,setLocationState]=useState<'idle'|'requested'|'active'|'denied'>('idle');
  const trackingSubscription=useRef<Location.LocationSubscription|null>(null);
  const isWorking=useAppStore(s=>s.isWorking);
  const setWorking=useAppStore(s=>s.setWorking);
  const startAttendance=useAppStore(s=>s.startAttendance);
  const endAttendance=useAppStore(s=>s.endAttendance);
  const updateLocation=useAppStore(s=>s.updateLocation);
  const stopTracking=useAppStore(s=>s.stopTracking);
  const taskCount=useAppStore(s=>s.tasks.filter(task=>task.employeeId==='EMP001').length);
  const pendingTaskCount=useAppStore(s=>s.tasks.filter(task=>task.employeeId==='EMP001' && task.status!=='completed').length);
  const visitCount=useAppStore(s=>s.visits.filter(visit=>visit.employeeId==='EMP001').length);
  const todayExpenses=useAppStore(s=>s.expenses.filter(expense=>expense.date==='Today' && expense.employeeId==='EMP001').reduce((sum,expense)=>sum+expense.amount,0));
  const unreadCount=useAppStore(s=>s.notifications.filter(notification=>notification.role==='marketer' && !notification.read).length);
  const allTasks=useAppStore(s=>s.tasks);
  const tasks=allTasks.filter(task=>task.employeeId==='EMP001');
  const notifications=useAppStore(s=>s.notifications);
  useEffect(()=>{
    return ()=>{
      if(trackingSubscription.current){
        trackingSubscription.current.remove();
        trackingSubscription.current=null;
      }
    };
  },[]);
  async function toggleWork(){
    if(isWorking){
      try {
        const position=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
        endAttendance('EMP001',{latitude:position.coords.latitude,longitude:position.coords.longitude});
      } catch {
        endAttendance('EMP001');
      }
      if(trackingSubscription.current){trackingSubscription.current.remove();trackingSubscription.current=null;}
      stopTracking('EMP001');
      setWorking(false);setLocationState('idle');return;
    }
    setLocationState('requested');
    const {status}=await Location.requestForegroundPermissionsAsync();
    if(status!=='granted'){setLocationState('denied');Alert.alert('Location permission needed','GPS tracking cannot start until location permission is granted.');return;}
    try {
      const enabled=await Location.hasServicesEnabledAsync();
      if(!enabled){setLocationState('denied');Alert.alert('GPS unavailable','Location services are disabled. Tracking has not started.');return;}
      const position=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
      startAttendance('EMP001',{latitude:position.coords.latitude,longitude:position.coords.longitude});
      trackingSubscription.current=await Location.watchPositionAsync({
        accuracy:Location.Accuracy.Balanced,
        timeInterval:10000,
        distanceInterval:25,
      },(update)=>{
        updateLocation('EMP001','Dilip Kumar',{
          latitude:update.coords.latitude,
          longitude:update.coords.longitude,
          accuracy:update.coords.accuracy,
        });
      });
      setWorking(true);setLocationState('active');
    } catch {
      setLocationState('denied');
      Alert.alert('GPS unavailable','A current location could not be captured. Tracking has not started.');
    }
  }
  return (
    <Screen><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}><View><Text style={styles.overline}>GOOD MORNING</Text><View style={{flexDirection:'row',alignItems:'center',gap:8}}><Text style={styles.title}>Dilip Kumar</Text><StatusDot status={isWorking?'green':'grey'}/></View></View><Pressable accessibilityRole="button" style={styles.iconButton} onPress={()=>Alert.alert('Notifications',notifications.filter(n=>n.role==='marketer').map(n=>n.title).join('\n')||'No new notifications')}><Bell color={colors.navy} size={20}/>{unreadCount>0&&<View style={{position:'absolute',right:8,top:8,width:7,height:7,borderRadius:4,backgroundColor:colors.error}}/>}</Pressable></View>
      <View style={[styles.workCard,isWorking&&styles.workCardActive]}>
        <View style={{flexDirection:'row',alignItems:'center'}}><View style={[styles.statusDot,isWorking&&{backgroundColor:colors.emerald}]}/><View><Text style={styles.workTitle}>{isWorking?'Work in progress':'Ready to start'}</Text><Text style={styles.workText}>{isWorking?'Tracking starts only while working':'No GPS tracking is active'}</Text></View></View>
        <ActionButton label={isWorking?'End Work':'Start Work'} variant={isWorking?'secondary':'primary'} onPress={toggleWork}/>
      </View>
      {locationState==='denied'&&<Text style={styles.locationError}>Location unavailable. Tracking has not started.</Text>}
      {locationState==='active'&&<View style={styles.locationStatus}><Navigation color={colors.emerald} size={16}/><Text style={styles.locationText}>GPS tracking active</Text></View>}
      <View style={styles.metrics}><MetricCard label="Distance Today" value={isWorking?'Calculating':'—'} /><MetricCard label="Today’s Visits" value={visitCount} color={colors.emerald}/><MetricCard label="Today’s Expenses" value={`₹${todayExpenses}`} color={colors.amber}/><MetricCard label="Pending Tasks" value={pendingTaskCount} color={colors.error}/></View>
      <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Today’s tasks</Text><Text style={styles.link}>View all</Text></View>
      {tasks.slice(0,2).map(task=><View key={task.id} style={styles.task}><View style={styles.taskIcon}><MapPin color={colors.emerald} size={18}/></View><View style={{flex:1}}><Text style={styles.taskTitle}>{task.title}</Text><Text style={styles.taskMeta}>{task.businessName} · {task.dueDate}</Text></View><View style={[styles.priority,task.priority==='high'&&{backgroundColor:'#FDECEC'}]}><Text style={[styles.priorityText,task.priority==='high'&&{color:colors.error}]}>{task.priority}</Text></View></View>)}
    </ScrollView></Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:12,paddingBottom:28},header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:16},overline:{color:colors.emerald,fontSize:10,fontWeight:'900',letterSpacing:1},title:{color:colors.text,fontSize:24,fontWeight:'800',marginTop:4},iconButton:{width:44,height:44,borderRadius:12,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,alignItems:'center',justifyContent:'center'},workCard:{backgroundColor:colors.navy,borderRadius:18,padding:16,gap:14,marginBottom:12},workCardActive:{backgroundColor:'#183E37'},statusDot:{width:10,height:10,borderRadius:5,backgroundColor:colors.amber,marginRight:10},workTitle:{color:colors.white,fontSize:16,fontWeight:'800'},workText:{color:'#C8D3D0',fontSize:12,marginTop:3},locationError:{color:colors.error,fontSize:12,marginBottom:10},locationStatus:{height:38,borderRadius:10,backgroundColor:colors.softEmerald,flexDirection:'row',alignItems:'center',paddingHorizontal:12,marginBottom:10},locationText:{color:colors.emerald,fontSize:12,fontWeight:'700',marginLeft:8},metrics:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',marginTop:4},sectionHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10},sectionTitle:{color:colors.text,fontSize:16,fontWeight:'800'},link:{color:colors.emerald,fontSize:12,fontWeight:'700'},task:{height:68,borderRadius:14,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,marginBottom:8,paddingHorizontal:12,flexDirection:'row',alignItems:'center'},taskIcon:{width:38,height:38,borderRadius:10,backgroundColor:colors.softEmerald,alignItems:'center',justifyContent:'center',marginRight:10},taskTitle:{color:colors.text,fontSize:13,fontWeight:'700'},taskMeta:{color:colors.secondary,fontSize:11,marginTop:4},priority:{backgroundColor:colors.softAmber,borderRadius:10,paddingHorizontal:8,paddingVertical:5},priorityText:{color:'#9A6700',fontSize:10,fontWeight:'800'}});
