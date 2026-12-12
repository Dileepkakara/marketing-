import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function Tasks(){
 const allTasks=useAppStore(s=>s.tasks);
 const tasks=allTasks.filter(task=>task.employeeId==='EMP001');
 const updateTask=useAppStore(s=>s.updateTask);
 return (
  <Screen>
   <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <Text style={styles.title}>My Tasks</Text>
    <Text style={styles.subtitle}>{tasks.length} assigned tasks</Text>
    {tasks.map(task=>(
     <View key={task.id} style={styles.card}>
      <View style={styles.top}>
       <View>
        <Text style={styles.cardTitle}>{task.title}</Text>
        <Text style={styles.meta}>{task.businessName} · {task.location}</Text>
       </View>
       <View style={styles.badge}>
        <Text style={styles.badgeText}>{task.status.replace('_',' ')}</Text>
       </View>
      </View>
      <Text style={styles.purpose}>{task.purpose}</Text>
      <Text style={styles.due}>Due {task.dueDate}</Text>
      {task.status==='assigned' && (
       <View style={styles.actions}>
        <ActionButton label="Reject" variant="secondary" onPress={()=>{Alert.alert('Reject task','Reject this assignment?',[{text:'Cancel',style:'cancel'},{text:'Reject',style:'destructive',onPress:()=>updateTask(task.id,'rejected')}])}}/>
        <ActionButton label="Accept" onPress={()=>updateTask(task.id,'accepted')}/>
       </View>
      )}
      {task.status==='accepted' && (
       <ActionButton label="Start Task" onPress={()=>updateTask(task.id,'in_progress')}/>
      )}
      {task.status==='in_progress' && (
       <ActionButton label="Complete Task" onPress={()=>{updateTask(task.id,'completed');Alert.alert('Task completed','The completion is saved in the demo workspace.')}}/>
      )}
     </View>
    ))}
   </ScrollView>
  </Screen>
 );
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},title:{color:colors.text,fontSize:24,fontWeight:'800'},subtitle:{color:colors.secondary,fontSize:13,marginTop:6,marginBottom:16},card:{backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:14,marginBottom:12},top:{flexDirection:'row',justifyContent:'space-between'},cardTitle:{color:colors.text,fontSize:15,fontWeight:'800'},meta:{color:colors.secondary,fontSize:11,marginTop:4},badge:{borderRadius:10,backgroundColor:colors.softEmerald,paddingHorizontal:8,paddingVertical:5},badgeText:{color:colors.emerald,fontSize:9,fontWeight:'800',textTransform:'uppercase'},purpose:{color:colors.text,fontSize:12,marginTop:14},due:{color:colors.secondary,fontSize:11,marginTop:5,marginBottom:12},actions:{flexDirection:'row',gap:10}});
