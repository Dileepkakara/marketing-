import { ChevronRight, Inbox } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/theme';
import { ActionButton } from './ActionButton';
import { Screen } from './Screen';

interface Props {
  title: string;
  subtitle?: string;
  items: string[];
  actionLabel?: string;
  onAction?: () => void;
}

export function ModuleScreen({ title, subtitle, items, actionLabel, onAction }: Props) {
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {actionLabel && onAction && <View style={styles.action}><ActionButton label={actionLabel} onPress={onAction} /></View>}
        {items.length === 0 ? (
          <View style={styles.empty}><Inbox color={colors.secondary} size={34}/><Text style={styles.emptyTitle}>Nothing here yet</Text><Text style={styles.emptyText}>New records will appear in this section.</Text></View>
        ) : items.map((item, index) => (
          <View key={`${item}-${index}`} style={styles.item}><View style={styles.dot}/><View style={{flex:1}}><Text style={styles.itemTitle}>{item}</Text><Text style={styles.itemMeta}>Updated in demo workspace</Text></View><ChevronRight color={colors.secondary} size={18}/></View>
        ))}
      </ScrollView>
    </Screen>
  );
}
const styles=StyleSheet.create({content:{paddingTop:18,paddingBottom:28},title:{color:colors.text,fontSize:24,fontWeight:'800'},subtitle:{color:colors.secondary,fontSize:13,marginTop:6,marginBottom:16},action:{marginBottom:16},item:{height:68,backgroundColor:colors.white,borderRadius:14,borderWidth:1,borderColor:colors.border,marginBottom:8,paddingHorizontal:14,flexDirection:'row',alignItems:'center'},dot:{width:9,height:9,borderRadius:5,backgroundColor:colors.emerald,marginRight:12},itemTitle:{color:colors.text,fontSize:14,fontWeight:'700'},itemMeta:{color:colors.secondary,fontSize:11,marginTop:4},empty:{alignItems:'center',backgroundColor:colors.white,borderRadius:16,padding:34,borderWidth:1,borderColor:colors.border},emptyTitle:{color:colors.text,fontWeight:'800',marginTop:10},emptyText:{color:colors.secondary,fontSize:12,marginTop:5}});
