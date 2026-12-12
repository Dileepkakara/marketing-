import { Bell, MapPin, UserPlus } from 'lucide-react-native';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MetricCard } from '../../components/cards/MetricCard';
import { Screen } from '../../components/common/Screen';
import { colors } from '../../theme/theme';
import { useAppStore } from '../../store/appStore';
import { router } from 'expo-router';

export default function SuperAdminDashboard() {
  const employees=useAppStore(s=>s.employees);
  const tasks=useAppStore(s=>s.tasks);
  const visits=useAppStore(s=>s.visits);
  const expenses=useAppStore(s=>s.expenses);
  const leaves=useAppStore(s=>s.leaves);
  const user=useAppStore(s=>s.user);
  const unreadNotifications=useAppStore(s=>s.notifications.filter(n=>n.role==='super_admin'&&!n.read).length);
  const recentActivities=[
    ...visits.slice(0,2).map(v=>`${v.employeeName||'Employee'} submitted a visit at ${v.businessName}`),
    ...expenses.slice(0,2).map(e=>`${e.employeeName||'Employee'} submitted ${e.category} expenses`),
    ...leaves.slice(0,2).map(l=>`${l.employeeName} ${l.status==='approved'?'leave was approved':l.status==='rejected'?'leave was rejected':'submitted a leave request'}`),
  ].slice(0,5);
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}><View><Text style={styles.overline}>FIELD FLOW HQ</Text><Text style={styles.title}>Company overview</Text></View><View style={{flexDirection:'row',gap:8}}><Pressable accessibilityRole="button" accessibilityLabel="Open Super Admin profile" onPress={()=>router.push({pathname:'/(super-admin)/profile'})} style={styles.iconButton}><Text style={{color:colors.navy,fontWeight:'800'}}>{(user?.name||'Victoria Shah').split(' ').map(word=>word[0]).join('').slice(0,2).toUpperCase()}</Text></Pressable><Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/(super-admin)/profile'})} style={styles.iconButton}><Bell color={colors.navy} size={20} />{unreadNotifications>0&&<View style={styles.badge} />}</Pressable></View></View>
        <View style={styles.metrics}>
          <MetricCard label="Total Employees" value={employees.length} />
          <MetricCard label="Active Employees" value={employees.filter(e=>e.status==='active').length} color={colors.emerald} />
          <MetricCard label="Active Tasks" value={tasks.filter(t=>t.status!=='completed').length} color={colors.amber} />
          <MetricCard label="Completed Tasks" value={tasks.filter(t=>t.status==='completed').length} color="#5B72A7" />
          <MetricCard label="Total Visits" value={visits.length} color="#7C5BA7" />
          <MetricCard label="Expenses" value={`₹${expenses.reduce((sum,e)=>sum+e.amount,0)}`} color={colors.error} />
          <MetricCard label="Pending Leaves" value={leaves.filter(l=>l.status==='pending').length} color={colors.amber} />
        </View>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Live operations</Text><Pressable accessibilityRole="button" onPress={()=>router.push('/(super-admin)/tracking')}><Text style={styles.link}>View map</Text></Pressable></View>
        <Pressable accessibilityRole="button" onPress={()=>router.push('/(super-admin)/tracking')} style={styles.mapCard}><View style={styles.mapPattern}><MapPin color={colors.emerald} size={32} /><MapPin color={colors.amber} size={22} /><MapPin color={colors.navy} size={26} /></View><Text style={styles.mapLabel}>Open live employee tracking</Text></Pressable>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Recent activity</Text></View>
        {recentActivities.map((item, i) => (
          <View key={item} style={styles.activity}><View style={[styles.activityDot, i === 1 && { backgroundColor: colors.amber }, i === 2 && { backgroundColor: colors.emerald }]} /><Text style={styles.activityText}>{item}</Text></View>
        ))}
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content:{paddingTop:12,paddingBottom:28}, header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:18},
  overline:{color:colors.emerald,fontSize:10,fontWeight:'900',letterSpacing:1}, title:{color:colors.text,fontSize:24,fontWeight:'800',marginTop:4},
  iconButton:{width:44,height:44,borderRadius:12,backgroundColor:colors.white,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:colors.border},
  badge:{position:'absolute',right:9,top:8,width:7,height:7,borderRadius:4,backgroundColor:colors.error},
  metrics:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}, sectionHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:8,marginBottom:10},
  sectionTitle:{color:colors.text,fontSize:16,fontWeight:'800'}, link:{color:colors.emerald,fontSize:12,fontWeight:'700'},
  mapCard:{height:170,borderRadius:18,backgroundColor:'#E8EFEC',overflow:'hidden',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:colors.border},
  mapPattern:{position:'absolute',inset:0,alignItems:'center',justifyContent:'space-evenly',flexDirection:'row'},
  mapLabel:{position:'absolute',bottom:12,left:12,right:12,textAlign:'center',backgroundColor:'rgba(255,255,255,.92)',borderRadius:10,padding:8,color:colors.secondary,fontSize:11},
  activity:{height:54,backgroundColor:colors.white,borderRadius:12,marginBottom:8,paddingHorizontal:14,flexDirection:'row',alignItems:'center',borderWidth:1,borderColor:colors.border},
  activityDot:{width:9,height:9,borderRadius:5,backgroundColor:'#5B72A7',marginRight:12}, activityText:{color:colors.text,fontSize:13,fontWeight:'600'},
});
