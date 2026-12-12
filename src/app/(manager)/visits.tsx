import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function ManagerVisits() {
  const visits = useAppStore((state) => state.visits);
  const reviewVisit = useAppStore((state) => state.reviewVisit);
  const [notes, setNotes] = React.useState<Record<string, string>>({});
  function review(id: string, status: 'verified' | 'correction') {
    reviewVisit(id, status, notes[id] || '');
    Alert.alert(status === 'verified' ? 'Visit verified' : 'Correction requested', 'The shared visit record was updated.');
  }
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Visit Monitoring</Text>
        {visits.map((visit) => (
          <View key={visit.id} style={styles.card}>
            <Text style={styles.employee}>{visit.employeeName || 'Field employee'}</Text>
            <Text style={styles.business}>{visit.businessName}</Text>
            <Text style={styles.meta}>{visit.marketType} · {visit.checkInTime || visit.date}{visit.checkOutTime ? ` – ${visit.checkOutTime}` : ''}</Text>
            <Text style={styles.description}>{visit.description || visit.purpose}</Text>
            <Text style={styles.gps}>{visit.latitude && visit.longitude ? `GPS: ${visit.latitude.toFixed(5)}, ${visit.longitude.toFixed(5)}` : 'GPS: Location unavailable'}</Text>
            <TextInput value={notes[visit.id] || ''} onChangeText={(value) => setNotes((current) => ({ ...current, [visit.id]: value }))} placeholder="Review notes" style={styles.input} />
            <View style={styles.actions}>
              <ActionButton label="Needs Correction" variant="secondary" onPress={() => review(visit.id, 'correction')} />
              <ActionButton label="Verify" onPress={() => review(visit.id, 'verified')} />
            </View>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800', marginBottom: 14 },
  card: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 12 },
  employee: { color: colors.emerald, fontSize: 11, fontWeight: '800' },
  business: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 4 },
  meta: { color: colors.secondary, fontSize: 11, marginTop: 5 },
  description: { color: colors.text, fontSize: 12, marginTop: 12 },
  gps: { color: colors.secondary, fontSize: 11, marginTop: 8 },
  input: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, marginTop: 12 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
});
