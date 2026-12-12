import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function Tasks(){
 const allEmployees=useAppStore(s=>s.employees);
 const employees=allEmployees.filter(e=>e.designation==='Field Marketer');
 const [employeeId,setEmployeeId]=useState('EMP001');
 const employee=employees.find(e=>e.id===employeeId)?.name || 'Dilip Kumar';
 const [business,setBusiness]=useState('');
 const [marketType,setMarketType]=useState('Retail Shop');
 const [location,setLocation]=useState('');
 const [purpose,setPurpose]=useState('');
 const [priority,setPriority]=useState<'low'|'medium'|'high'>('medium');
 const [instructions,setInstructions]=useState('');
 const updateTask=useAppStore(s=>s.updateTask);
 const addNotification=useAppStore(s=>s.addNotification);
 const addTask=useAppStore(s=>s.addTask);
 const tasks=useAppStore(s=>s.tasks);
 const cancelTask=useAppStore(s=>s.cancelTask);
 function assign(){
  if(!business.trim()||!location.trim()||!purpose.trim()){Alert.alert('Required','Add business name, location and visit purpose.');return;}
  Alert.alert('Task assigned',`${employee} received the task notification.`);
  addNotification('New task assigned',`${business} · ${marketType} · ${priority} priority`);
  addTask({id:`T-${Date.now().toString().slice(-4)}`,title:`${marketType} visit`,businessName:business,location,instructions,employeeId,assignee:employee,marketType,address:location,purpose,description:instructions,priority,dueDate:'Today',status:'assigned',assignedBy:'Rohan Mehta',assignedAt:new Date().toLocaleString()});
  setBusiness('');setLocation('');setPurpose('');setInstructions('');
 }
 return <Screen><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><Text style={styles.title}>Assign Task</Text><Text style={styles.subtitle}>Create field work for any business location</Text>
 <View style={styles.form}><Field label="EMPLOYEE"><View style={styles.priorityRow}>{employees.map(e=><Text key={e.id} onPress={()=>setEmployeeId(e.id)} style={[styles.priority,employeeId===e.id&&styles.priorityActive]}>{e.name}</Text>)}</View></Field><Field label="MARKET / BUSINESS NAME"><TextInput value={business} onChangeText={setBusiness} placeholder="Business or customer name" style={styles.input}/></Field><Field label="MARKET TYPE"><TextInput value={marketType} onChangeText={setMarketType} placeholder="Hotel, shop, office, dealer..." style={styles.input}/></Field><Field label="LOCATION NAME"><TextInput value={location} onChangeText={setLocation} placeholder="Area or map location" style={styles.input}/></Field><Field label="VISIT PURPOSE"><TextInput value={purpose} onChangeText={setPurpose} placeholder="Purpose" style={styles.input}/></Field><Field label="DESCRIPTION / INSTRUCTIONS"><TextInput value={instructions} onChangeText={setInstructions} placeholder="Field instructions" multiline style={[styles.input,styles.textArea]}/></Field><Text style={styles.label}>PRIORITY</Text><View style={styles.priorityRow}>{(['low','medium','high'] as const).map(item=><Text key={item} onPress={()=>setPriority(item)} style={[styles.priority,item===priority&&styles.priorityActive]}>{item}</Text>)}</View><ActionButton label="Assign Task & Notify" onPress={assign}/></View>
 <Text style={styles.section}>Recent tasks</Text>{tasks.map(task=><View key={task.id} style={styles.task}><View style={styles.dot}/><View style={{flex:1}}><Text style={styles.taskText}>{task.id} · {task.businessName} · {task.status}</Text><Text style={{color:colors.secondary,fontSize:10,marginTop:3}}>{task.assignee}</Text></View><Text onPress={()=>{Alert.alert('Cancel task','Remove this assigned task?',[{text:'Keep',style:'cancel'},{text:'Cancel Task',style:'destructive',onPress:()=>cancelTask(task.id)}])}} style={{color:colors.error,fontSize:10,fontWeight:'800'}}>Cancel</Text></View>)}
 </ScrollView></Screen>;
}
function Field({label,children}:{label:string;children:React.ReactNode}){return <View><Text style={styles.label}>{label}</Text>{children}</View>}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},title:{color:colors.text,fontSize:24,fontWeight:'800'},subtitle:{color:colors.secondary,fontSize:13,marginTop:5,marginBottom:14},form:{backgroundColor:colors.white,borderRadius:16,borderWidth:1,borderColor:colors.border,padding:14},label:{color:colors.secondary,fontSize:10,fontWeight:'800',marginBottom:7},input:{height:50,borderRadius:12,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,marginBottom:12,color:colors.text},textArea:{height:82,paddingTop:12,textAlignVertical:'top'},priorityRow:{flexDirection:'row',gap:8,marginBottom:14},priority:{borderRadius:20,backgroundColor:colors.background,paddingHorizontal:14,paddingVertical:8,color:colors.secondary,fontSize:12,fontWeight:'700',textTransform:'capitalize'},priorityActive:{backgroundColor:colors.softEmerald,color:colors.emerald},section:{color:colors.text,fontSize:16,fontWeight:'800',marginTop:18,marginBottom:10},task:{height:58,borderRadius:12,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,marginBottom:8,paddingHorizontal:12,flexDirection:'row',alignItems:'center'},dot:{width:8,height:8,borderRadius:4,backgroundColor:colors.amber,marginRight:10},taskText:{color:colors.text,fontSize:12,fontWeight:'700'}});
