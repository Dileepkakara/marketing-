import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function SuperAdminVisits() {
  const visits = useAppStore((state) => state.visits);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Visit Monitoring</Text>
        {visits.map((visit) => (
          <View key={visit.id} style={styles.card}>
            <Text style={styles.employee}>{visit.employeeName || 'Field employee'} · {visit.employeeId}</Text>
            <Text style={styles.business}>{visit.businessName}</Text>
            <Text style={styles.meta}>{visit.marketType} · {visit.date}</Text>
            <Text style={styles.description}>{visit.description || visit.purpose}</Text>
            <Text style={styles.gps}>{visit.latitude && visit.longitude ? `GPS ${visit.latitude.toFixed(5)}, ${visit.longitude.toFixed(5)}` : 'Real GPS unavailable'}</Text>
            <Text style={styles.review}>{visit.reviewStatus || 'pending'}</Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800', marginBottom: 14 },
  card: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10 },
  employee: { color: colors.emerald, fontSize: 11, fontWeight: '800' },
  business: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 4 },
  meta: { color: colors.secondary, fontSize: 11, marginTop: 5 },
  description: { color: colors.text, fontSize: 12, marginTop: 10 },
  gps: { color: colors.secondary, fontSize: 11, marginTop: 8 },
  review: { alignSelf: 'flex-start', color: colors.emerald, backgroundColor: colors.softEmerald, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 5, marginTop: 10, fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
});
