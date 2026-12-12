import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../../components/common/ActionButton';
import { colors } from '../../../theme/theme';
import type { GeoSnapshot } from '../hooks/useVisitCapture';

interface Props {
  geo: GeoSnapshot | null;
  geoStatus: string;
  photoCount: number;
  onCaptureLocation: () => void;
  onCapturePhoto: () => void;
  onSave: (data: { businessName: string; marketType: string; purpose: string }) => void;
}

export function VisitForm({ geo, geoStatus, photoCount, onCaptureLocation, onCapturePhoto, onSave }: Props) {
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [marketType, setMarketType] = useState('Retail Shop');

  function submit() {
    if (!name.trim() || !purpose.trim()) {
      Alert.alert('Required', 'Enter a business name and visit purpose.');
      return;
    }
    onSave({ businessName: name, marketType, purpose });
  }

  return (
    <View style={styles.form}>
      <Text style={styles.label}>BUSINESS NAME</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Hotel, shop or customer" style={styles.input} />
      <Text style={styles.label}>MARKET TYPE</Text>
      <TextInput value={marketType} onChangeText={setMarketType} placeholder="Retail Shop, Office, Dealer..." style={styles.input} />
      <Text style={styles.label}>VISIT PURPOSE</Text>
      <TextInput value={purpose} onChangeText={setPurpose} placeholder="Describe purpose" style={[styles.input, styles.textArea]} multiline />
      <View style={[styles.geoCard, geo ? styles.geoVerified : null]}>
        <View>
          <Text style={styles.geoTitle}>{geoStatus}</Text>
          {geo ? <Text style={styles.geoMeta}>{geo.latitude.toFixed(5)}, {geo.longitude.toFixed(5)} · ±{geo.accuracy ? Math.round(geo.accuracy) : 'unknown'}m</Text> : null}
        </View>
        <Text onPress={onCaptureLocation} style={styles.geoAction}>Capture</Text>
      </View>
      <ActionButton label={`Capture Photo (${photoCount})`} variant="secondary" onPress={onCapturePhoto} />
      <View style={styles.space} />
      <ActionButton label="Check-out & Save Visit" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginTop: 14 },
  label: { color: colors.secondary, fontSize: 10, fontWeight: '800', marginTop: 4, marginBottom: 7 },
  input: { height: 50, borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, color: colors.text, marginBottom: 12 },
  textArea: { height: 82, paddingTop: 12, textAlignVertical: 'top' },
  geoCard: { minHeight: 58, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, marginBottom: 12, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  geoVerified: { borderColor: colors.emerald, backgroundColor: colors.softEmerald },
  geoTitle: { color: colors.text, fontSize: 12, fontWeight: '800' },
  geoMeta: { color: colors.secondary, fontSize: 10, marginTop: 4 },
  geoAction: { color: colors.emerald, fontSize: 12, fontWeight: '800' },
  space: { height: 10 },
});
