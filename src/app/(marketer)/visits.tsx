import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/common/Screen';
import { VisitForm } from '../../features/visits/components/VisitForm';
import { useVisitCapture } from '../../features/visits/hooks/useVisitCapture';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

export default function Visits() {
  const visits = useAppStore((state) => state.visits);
  const addVisit = useAppStore((state) => state.addVisit);
  const capture = useVisitCapture();

  function saveVisit(data: { businessName: string; marketType: string; purpose: string }) {
    if (!capture.geo) {
      Alert.alert('Location required', 'Capture the current GPS location before saving.');
      return;
    }
    if (capture.photos.length === 0) {
      Alert.alert('Photo required', 'Capture at least one visit photo.');
      return;
    }
    const visitId = `V-${Date.now().toString().slice(-4)}`;
    addVisit({
      id: visitId,
      businessName: data.businessName,
      marketType: data.marketType,
      address: 'Current GPS location',
      purpose: data.purpose,
      date: 'Today, just now',
      status: 'completed',
      employeeId: 'EMP001',
      employeeName: 'Dilip Kumar',
      checkInTime: 'Just now',
      submissionTime: new Date().toLocaleString(),
      latitude: capture.geo.latitude,
      longitude: capture.geo.longitude,
      accuracy: capture.geo.accuracy ?? undefined,
      photos: capture.photos,
      photoMetadata: capture.photos.map((photoUri, index) => ({
        photoId: `P-${Date.now()}-${index}`,
        employeeId: 'EMP001',
        employeeName: 'Dilip Kumar',
        visitId,
        businessName: data.businessName,
        marketType: data.marketType,
        photoUri,
        latitude: capture.geo?.latitude,
        longitude: capture.geo?.longitude,
        accuracy: capture.geo?.accuracy,
        gpsCaptureTimestamp: new Date().toISOString(),
        photoCaptureTimestamp: new Date().toISOString(),
        address: 'Current GPS location',
        uploadTimestamp: new Date().toISOString(),
        uploadStatus: 'saved' as const,
      })),
    });
    capture.clearCapture();
    Alert.alert('Visit saved', 'The geo-tagged visit is stored in the demo workspace.');
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Market Visits</Text>
        <VisitForm
          geo={capture.geo}
          geoStatus={capture.geoStatus}
          photoCount={capture.photos.length}
          onCaptureLocation={capture.captureLocation}
          onCapturePhoto={capture.capturePhoto}
          onSave={saveVisit}
        />
        <Text style={styles.section}>Recent visits</Text>
        {visits.map((visit) => (
          <View key={visit.id} style={styles.visit}>
            <View style={styles.visitCopy}>
              <Text style={styles.visitTitle}>{visit.businessName}</Text>
              <Text style={styles.visitMeta}>{visit.marketType} · {visit.latitude ? 'GPS verified' : visit.date}</Text>
            </View>
            <View style={styles.status}>
              <Text style={styles.statusText}>{visit.status.replace('_', ' ')}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  section: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 18, marginBottom: 10 },
  visit: { height: 68, borderRadius: 14, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 8 },
  visitCopy: { flex: 1 },
  visitTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  visitMeta: { color: colors.secondary, fontSize: 11, marginTop: 4 },
  status: { backgroundColor: colors.softEmerald, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 5 },
  statusText: { color: colors.emerald, fontSize: 9, fontWeight: '800', textTransform: 'capitalize' },
});
