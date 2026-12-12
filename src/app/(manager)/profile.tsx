import { router } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { authRepository } from '../../services/auth/authService';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function ManagerProfile() {
  const user = useAppStore((state) => state.user);
  const signOut = useAppStore((state) => state.signOut);
  const allNotifications = useAppStore((state) => state.notifications);
  const notifications = allNotifications.filter((item) => item.role === 'manager');
  const markAllNotificationsRead = useAppStore((state) => state.markAllNotificationsRead);
  function logout() {
    Alert.alert('Sign out', 'End the current demo session?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: async () => { await authRepository.clearSession(); signOut(); router.replace('/welcome'); } },
    ]);
  }
  return (
    <Screen><ScrollView contentContainerStyle={styles.content}>
      <View style={styles.card}><View style={styles.avatar}><Text style={styles.initial}>{user?.name?.[0] || 'R'}</Text></View><Text style={styles.name}>{user?.name || 'Rohan Mehta'}</Text><Text style={styles.phone}>Manager · +91 {user?.phone || '9876500020'}</Text><View style={styles.badge}><ShieldCheck color={colors.emerald} size={14}/><Text style={styles.badgeText}>TEAM MANAGEMENT</Text></View></View>
      {['Account Settings', 'Notification Preferences', 'Help & Support'].map((item)=><Text key={item} onPress={()=>Alert.alert(item,'Demo account setting is available in this workspace.')} style={styles.item}>{item}</Text>)}
      <View style={styles.notificationCard}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={styles.notificationTitle}>Notifications</Text><Text onPress={markAllNotificationsRead} style={styles.readAll}>Mark all read</Text></View>{notifications.map((item)=><Text key={item.id} onPress={()=>{if(item.relatedType==='leave')router.push('/(manager)/leaves');else if(item.relatedType==='expense')router.push('/(manager)/expenses');else if(item.relatedType==='visit')router.push('/(manager)/visits');else if(item.relatedType==='task')router.push('/(manager)/tasks');else if(item.employeeId)router.push({pathname:'/employee/[id]',params:{id:item.employeeId}});}} style={styles.notification}>{item.title} · {item.body}</Text>)}</View>
      <ActionButton label="Sign Out" variant="danger" onPress={logout}/>
    </ScrollView></Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},card:{backgroundColor:colors.white,borderRadius:18,borderWidth:1,borderColor:colors.border,alignItems:'center',paddingVertical:24,marginBottom:12},avatar:{width:68,height:68,borderRadius:34,backgroundColor:colors.emerald,alignItems:'center',justifyContent:'center'},initial:{color:colors.white,fontSize:28,fontWeight:'800'},name:{color:colors.text,fontSize:20,fontWeight:'800',marginTop:12},phone:{color:colors.secondary,fontSize:12,marginTop:4},badge:{flexDirection:'row',alignItems:'center',backgroundColor:colors.softEmerald,borderRadius:20,paddingHorizontal:10,paddingVertical:6,marginTop:12},badgeText:{color:colors.emerald,fontSize:9,fontWeight:'900',marginLeft:5},item:{height:48,backgroundColor:colors.white,borderRadius:12,borderWidth:1,borderColor:colors.border,marginBottom:8,paddingHorizontal:14,textAlignVertical:'center',color:colors.text,fontWeight:'700'},notificationCard:{backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:14,marginBottom:12},notificationTitle:{color:colors.text,fontSize:15,fontWeight:'800'},readAll:{color:colors.emerald,fontSize:11,fontWeight:'800'},notification:{color:colors.secondary,fontSize:12,marginTop:8}});
