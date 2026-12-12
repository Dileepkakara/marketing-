import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../../components/common/ActionButton';
import { Screen } from '../../components/common/Screen';
import { useAppStore } from '../../store/appStore';
import { colors } from '../../theme/theme';

type SettingsDraft = {
  companyName: string;
  notificationsEnabled: boolean;
  trackingEnabled: boolean;
  compactLists: boolean;
};

const defaultSettings: SettingsDraft = {
  companyName: 'FIELD FLOW',
  notificationsEnabled: true,
  trackingEnabled: true,
  compactLists: false,
};

export default function Settings() {
  const reset = useAppStore((state) => state.resetDemo);
  const [draft, setDraft] = useState<SettingsDraft>(defaultSettings);
  const [saved, setSaved] = useState<SettingsDraft>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('fieldflow_super_admin_settings')
      .then((value) => {
        if (value) {
          const parsed = JSON.parse(value) as SettingsDraft;
          setDraft(parsed);
          setSaved(parsed);
        }
      })
      .catch(() => {
        Alert.alert('Settings unavailable', 'Saved settings could not be loaded.');
      })
      .finally(() => setLoading(false));
  }, []);

  async function saveSettings() {
    try {
      await AsyncStorage.setItem('fieldflow_super_admin_settings', JSON.stringify(draft));
      setSaved(draft);
      Alert.alert('Settings saved', 'Your Super Admin preferences were updated.');
    } catch {
      Alert.alert('Save failed', 'The settings could not be saved.');
    }
  }

  function cancelChanges() {
    setDraft(saved);
  }

  function resetDemoData() {
    Alert.alert(
      'Reset demo data',
      'Restore demo records while keeping saved settings?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: () => {
          reset();
          Alert.alert('Demo reset', 'Demo records were restored.');
        } },
      ],
    );
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Super Admin workspace preferences</Text>

        <SettingGroup title="Account">
          <SettingLink label="Profile & Account Information" onPress={() => router.push('/(super-admin)/profile')} />
        </SettingGroup>

        <SettingGroup title="Company Information">
          <Text style={styles.label}>COMPANY NAME</Text>
          <TextInput
            value={draft.companyName}
            onChangeText={(companyName) => setDraft((current) => ({ ...current, companyName }))}
            placeholder="Company name"
            style={styles.input}
          />
        </SettingGroup>

        <SettingGroup title="Preferences">
          <SettingSwitch label="Notification preferences" value={draft.notificationsEnabled} onValueChange={(notificationsEnabled) => setDraft((current) => ({ ...current, notificationsEnabled }))} />
          <SettingSwitch label="Location and tracking" value={draft.trackingEnabled} onValueChange={(trackingEnabled) => setDraft((current) => ({ ...current, trackingEnabled }))} />
          <SettingSwitch label="Compact report lists" value={draft.compactLists} onValueChange={(compactLists) => setDraft((current) => ({ ...current, compactLists }))} />
        </SettingGroup>

        <SettingGroup title="Administration">
          <SettingLink label="Permission Groups" onPress={() => Alert.alert('Unavailable', 'Permission management requires backend integration.')} />
          <SettingLink label="API Integration Settings" onPress={() => Alert.alert('Unavailable', 'Backend API configuration is not enabled in demo mode.')} />
          <SettingLink label="Privacy and Security" onPress={() => Alert.alert('Privacy and Security', 'Demo sessions are stored locally. Sensitive authentication uses SecureStore on native platforms.')} />
        </SettingGroup>

        <SettingGroup title="Demo Data">
          <Text style={styles.info}>Resetting demo data restores shared records but preserves these saved settings.</Text>
          <ActionButton label="Reset Demo Data" variant="secondary" onPress={resetDemoData} />
        </SettingGroup>

        <View style={styles.actions}>
          <ActionButton label="Cancel" variant="secondary" onPress={cancelChanges} />
          <ActionButton label={loading ? 'Loading...' : 'Save Changes'} onPress={saveSettings} disabled={loading} />
        </View>
      </ScrollView>
    </Screen>
  );
}

function SettingGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <View style={styles.group}><Text style={styles.groupTitle}>{title}</Text>{children}</View>;
}

function SettingLink({ label, onPress }: { label: string; onPress: () => void }) {
  return <Text accessibilityRole="button" onPress={onPress} style={styles.linkItem}>{label}</Text>;
}

function SettingSwitch({ label, value, onValueChange }: { label: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return <View style={styles.switchRow}><Text style={styles.switchLabel}>{label}</Text><Switch value={value} onValueChange={onValueChange} trackColor={{ false: '#CBD5E0', true: '#77BDB0' }} thumbColor={value ? colors.emerald : '#F7FAFC'} /></View>;
}

const styles = StyleSheet.create({
  content: { paddingTop: 18, paddingBottom: 28 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  subtitle: { color: colors.secondary, fontSize: 12, marginTop: 5, marginBottom: 14 },
  group: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 14, marginBottom: 10 },
  groupTitle: { color: colors.text, fontSize: 15, fontWeight: '800', marginBottom: 8 },
  label: { color: colors.secondary, fontSize: 10, fontWeight: '800', marginBottom: 7 },
  input: { height: 50, borderRadius: 12, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, color: colors.text },
  linkItem: { height: 46, color: colors.text, borderBottomWidth: 1, borderBottomColor: colors.border, textAlignVertical: 'center', fontSize: 13, fontWeight: '700' },
  switchRow: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border },
  switchLabel: { color: colors.text, fontSize: 13, fontWeight: '700' },
  info: { color: colors.secondary, fontSize: 11, lineHeight: 16, marginBottom: 10 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 4 },
});
