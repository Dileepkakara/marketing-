import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

type Filter = 'All' | 'Working' | 'Not Started' | 'On Leave' | 'Offline';

export default function SuperAdminTracking() {
  const employees = useAppStore((state) => state.employees);
  const logs = useAppStore((state) => state.locationLogs);
  const [filter, setFilter] = useState<Filter>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredEmployees = useMemo(() => employees.filter((employee) => {
    if (filter === 'All') return true;
    if (filter === 'Working') return employee.workStatus === 'working';
    if (filter === 'Not Started') return employee.workStatus === 'not_started';
    if (filter === 'On Leave') return employee.workStatus === 'leave';
    return employee.workStatus === 'offline';
  }), [employees, filter]);

  const activeEmployees = filteredEmployees.filter((employee) =>
    logs.some((log) => log.employeeId === employee.id && log.isWorking),
  );
  const selected = selectedId ? employees.find((employee) => employee.id === selectedId) : null;
  const selectedLog = selected ? logs.find((log) => log.employeeId === selected.id && log.isWorking) : null;

  let MapView: any = null;
  let Marker: any = null;
  let Polyline: any = null;
  let mapKey = '';
  if (Platform.OS !== 'web') {
    const maps = require('react-native-maps');
    MapView = maps.default;
    Marker = maps.Marker;
    Polyline = maps.Polyline;
  }
  try {
    mapKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  } catch {
    mapKey = '';
  }

  if (Platform.OS === 'web') {
    return (
      <Screen>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Live Employee Tracking</Text>
          <FilterBar filter={filter} setFilter={setFilter} />
          <View style={styles.configuration}>
            <Text style={styles.configurationTitle}>Google Maps is available in Android builds</Text>
            <Text style={styles.configurationText}>Set EXPO_PUBLIC_GOOGLE_MAPS_API_KEY and rebuild the Android app. No live GPS is fabricated in this screen.</Text>
          </View>
          {activeEmployees.length === 0 ? <Text style={styles.empty}>No employees have active GPS updates.</Text> : activeEmployees.map((employee)=><EmployeeCard key={employee.id} employeeId={employee.id} name={employee.name} status={employee.workStatus} log={logs.find((log)=>log.employeeId===employee.id&&log.isWorking)} />)}
        </ScrollView>
      </Screen>
    );
  }

  if (!mapKey) {
    return (
      <Screen>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Live Employee Tracking</Text>
          <FilterBar filter={filter} setFilter={setFilter} />
          <View style={styles.configuration}>
            <Text style={styles.configurationTitle}>Google Maps API key required</Text>
            <Text style={styles.configurationText}>Add EXPO_PUBLIC_GOOGLE_MAPS_API_KEY to .env, rebuild the app, and enable Android Maps SDK. Tracking remains local and transparent.</Text>
            <ActionButton label="View Tracking Documentation" onPress={()=>Alert.alert('Setup','Configure EXPO_PUBLIC_GOOGLE_MAPS_API_KEY and app.config.ts for Android.')} />
          </View>
        </ScrollView>
      </Screen>
    );
  }

  const firstLog = activeEmployees.length ? logs.find((log)=>activeEmployees.some((employee)=>employee.id===log.employeeId)&&log.isWorking) : null;
  const region = firstLog ? {
    latitude: firstLog.latitude,
    longitude: firstLog.longitude,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  } : { latitude: 28.6139, longitude: 77.2090, latitudeDelta: 0.12, longitudeDelta: 0.12 };
  const clusters: Record<string,{latitude:number;longitude:number;employees:Array<{employee:any;log:any}>}>={}
  activeEmployees.forEach((employee)=>{
    const log=logs.find((item)=>item.employeeId===employee.id&&item.isWorking);
    if(!log)return;
    const key=`${log.latitude.toFixed(3)},${log.longitude.toFixed(3)}`;
    if(!clusters[key])clusters[key]={latitude:log.latitude,longitude:log.longitude,employees:[]};
    clusters[key].employees.push({employee,log});
  });

  return (
    <Screen>
      <View style={styles.mapHeader}><Text style={styles.title}>Live Employee Tracking</Text><FilterBar filter={filter} setFilter={setFilter} /></View>
      <MapView style={styles.map} initialRegion={region}>
        {Object.values(clusters).map((cluster)=>{
          const first=cluster.employees[0];
          if(!first)return null;
          return (
            <Marker key={`${cluster.latitude}-${cluster.longitude}`} coordinate={{latitude:cluster.latitude,longitude:cluster.longitude}} title={cluster.employees.length>1?`${cluster.employees.length} employees`:first.employee.name} onPress={()=>setSelectedId(first.employee.id)}>
              <View style={styles.marker}><Text style={styles.markerText}>{cluster.employees.length>1?`${cluster.employees.length}`:first.employee.name.split(' ').map((word:string)=>word[0]).join('').slice(0,2)}</Text></View>
            </Marker>
          );
        })}
        {activeEmployees.map((employee)=>{
          const log=logs.find((item)=>item.employeeId===employee.id&&item.isWorking);
          if(!log) return null;
          const route=logs.filter((item)=>item.employeeId===employee.id&&item.isWorking).slice(0,30).reverse();
          return (
            <React.Fragment key={employee.id}>
              {route.length>1 ? <Polyline coordinates={route.map((item)=>({latitude:item.latitude,longitude:item.longitude}))} strokeColor={colors.emerald} strokeWidth={3}/> : null}
            </React.Fragment>
          );
        })}
      </MapView>
      {activeEmployees.length===0 ? <View style={styles.emptyOverlay}><Text style={styles.empty}>No employees have active GPS updates.</Text></View> : null}
      {selected && selectedLog ? (
        <Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:selected.id}})} style={styles.employeeCard}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{selected.name[0]}</Text></View>
          <View style={{flex:1}}><Text style={styles.employeeName}>{selected.name}</Text><Text style={styles.employeeMeta}>Working · Updated {new Date(selectedLog.timestamp).toLocaleTimeString()} · ±{selectedLog.accuracy ? Math.round(selectedLog.accuracy)+'m' : 'unknown'}</Text></View>
        </Pressable>
      ) : null}
    </Screen>
  );
}

function FilterBar({filter,setFilter}:{filter:Filter;setFilter:(filter:Filter)=>void}) {
  const filters:Filter[]=['All','Working','Not Started','On Leave','Offline'];
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{filters.map(item=><Text key={item} onPress={()=>setFilter(item)} style={[styles.filter,item===filter&&styles.filterActive]}>{item}</Text>)}</ScrollView>;
}

function EmployeeCard({employeeId,name,status,log}:{employeeId:string;name:string;status:string;log:any}) {
  return (
    <Pressable accessibilityRole="button" onPress={()=>router.push({pathname:'/employee/[id]',params:{id:employeeId}})} style={styles.employeeCardList}>
      <View style={styles.avatar}><Text style={styles.avatarText}>{name[0]}</Text></View>
      <View style={{flex:1}}><Text style={styles.employeeName}>{name}</Text><Text style={styles.employeeMeta}>{status} · {log ? new Date(log.timestamp).toLocaleTimeString() : 'No GPS update'}</Text></View>
    </Pressable>
  );
}

const styles=StyleSheet.create({
  content:{paddingTop:18,paddingBottom:28},
  mapHeader:{paddingTop:18,paddingBottom:8},
  title:{color:colors.text,fontSize:24,fontWeight:'800'},
  filters:{gap:8,paddingVertical:10},
  filter:{backgroundColor:colors.white,borderRadius:20,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,paddingVertical:7,color:colors.secondary,fontSize:11,fontWeight:'700'},
  filterActive:{backgroundColor:colors.softEmerald,borderColor:colors.emerald,color:colors.emerald},
  map:{flex:1,borderRadius:18,overflow:'hidden'},
  marker:{width:42,height:42,borderRadius:21,backgroundColor:colors.navy,borderWidth:3,borderColor:colors.white,alignItems:'center',justifyContent:'center'},
  markerText:{color:colors.white,fontSize:11,fontWeight:'900'},
  employeeCard:{position:'absolute',left:20,right:20,bottom:18,height:74,borderRadius:16,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,flexDirection:'row',alignItems:'center',shadowColor:'#14243A',shadowOpacity:.12,shadowRadius:12,elevation:5},
  employeeCardList:{height:68,borderRadius:14,backgroundColor:colors.white,borderWidth:1,borderColor:colors.border,paddingHorizontal:12,marginBottom:8,flexDirection:'row',alignItems:'center'},
  avatar:{width:42,height:42,borderRadius:21,backgroundColor:colors.softEmerald,alignItems:'center',justifyContent:'center',marginRight:10},
  avatarText:{color:colors.emerald,fontSize:15,fontWeight:'800'},
  employeeName:{color:colors.text,fontSize:14,fontWeight:'800'},
  employeeMeta:{color:colors.secondary,fontSize:10,marginTop:4},
  configuration:{borderRadius:16,borderWidth:1,borderColor:colors.border,backgroundColor:colors.white,padding:16,marginTop:10},
  configurationTitle:{color:colors.text,fontSize:15,fontWeight:'800'},
  configurationText:{color:colors.secondary,fontSize:12,lineHeight:18,marginTop:6,marginBottom:12},
  empty:{color:colors.secondary,backgroundColor:colors.white,borderRadius:12,borderWidth:1,borderColor:colors.border,padding:14,textAlign:'center',marginTop:10},
  emptyOverlay:{position:'absolute',left:20,right:20,bottom:20},
});
