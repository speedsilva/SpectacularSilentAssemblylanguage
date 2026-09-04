import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { ActivityType, languageNames, useTracker } from '@/context/TrackerContext';
import { activityColors } from '@/constants/colors';
import { ActivityPill, IconButton, PrimaryButton } from '@/components/TrackerUI';

const languageOptions = ['pt', 'es', 'en', 'fr', 'de', 'it', 'ja', 'other'];
const activityOptions = Object.keys(activityColors) as ActivityType[];
const quickDurations = [15, 30, 45, 60, 90];

export default function AddLogScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addLog } = useTracker();
  const [languageCode, setLanguageCode] = useState('pt');
  const [activityType, setActivityType] = useState<ActivityType>('Reading');
  const [activityName, setActivityName] = useState('Reading practice');
  const [duration, setDuration] = useState('30');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const save = () => {
    const durationMinutes = Number(duration);
    if (!Number.isFinite(durationMinutes) || durationMinutes <= 0 || durationMinutes > 720) {
      setError('Enter a duration between 1 and 720 minutes.');
      return;
    }
    addLog({ languageCode, activityType, activityName, durationMinutes, note });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
    router.back();
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <KeyboardAwareScrollViewCompat
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, Platform.OS === 'web' ? 67 : 16) + 12,
          paddingBottom: insets.bottom + 26,
          paddingHorizontal: 20,
        }}
      >
        <View style={styles.sheetHeader}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>NEW SESSION</Text>
            <Text style={[styles.title, { color: colors.foreground }]}>Log your time</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
              Start time is calculated from now minus the duration.
            </Text>
          </View>
          <IconButton icon="x" accessibilityLabel="Close add log" onPress={() => router.back()} />
        </View>

        <Text style={[styles.label, { color: colors.foreground }]}>Language</Text>
        <View style={styles.optionWrap}>
          {languageOptions.map((code) => {
            const selected = code === languageCode;
            return (
              <Pressable
                key={code}
                testID={`language-${code}`}
                onPress={() => setLanguageCode(code)}
                style={[styles.languageOption, { backgroundColor: selected ? colors.foreground : colors.card, borderColor: selected ? colors.foreground : colors.border }]}
              >
                <Text style={[styles.languageCode, { color: selected ? colors.card : colors.primary }]}>{code.toUpperCase()}</Text>
                <Text style={[styles.languageOptionName, { color: selected ? colors.card : colors.mutedForeground }]}>
                  {languageNames[code]}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.foreground }]}>Activity type</Text>
        <View style={styles.activityWrap}>
          {activityOptions.map((type) => {
            const selected = type === activityType;
            return (
              <Pressable
                key={type}
                testID={`activity-${type}`}
                onPress={() => {
                  setActivityType(type);
                  if (!activityName || activityName === 'Reading practice') setActivityName(`${type} practice`);
                }}
                style={[styles.activityOption, { backgroundColor: selected ? `${activityColors[type]}22` : colors.card, borderColor: selected ? activityColors[type] : colors.border }]}
              >
                <ActivityPill type={type} />
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.foreground }]}>What did you do?</Text>
        <TextInput
          accessibilityLabel="Activity name"
          testID="Activity name"
          value={activityName}
          onChangeText={setActivityName}
          placeholder="e.g. Read a chapter"
          placeholderTextColor={colors.mutedForeground}
          style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
        />

        <Text style={[styles.label, { color: colors.foreground }]}>Duration</Text>
        <View style={styles.durationRow}>
          {quickDurations.map((minutes) => (
            <Pressable
              key={minutes}
              testID={`duration-${minutes}`}
              onPress={() => {
                setDuration(String(minutes));
                setError('');
              }}
              style={[styles.durationChip, { backgroundColor: duration === String(minutes) ? colors.primary : colors.card, borderColor: duration === String(minutes) ? colors.primary : colors.border }]}
            >
              <Text style={[styles.durationText, { color: duration === String(minutes) ? colors.primaryForeground : colors.foreground }]}>{minutes}m</Text>
            </Pressable>
          ))}
        </View>
        <View style={[styles.durationInputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TextInput
            accessibilityLabel="Duration in minutes"
            testID="Duration in minutes"
            value={duration}
            onChangeText={(value) => {
              setDuration(value.replace(/[^0-9]/g, ''));
              setError('');
            }}
            keyboardType="number-pad"
            style={[styles.durationInput, { color: colors.foreground }]}
          />
          <Text style={[styles.minutesSuffix, { color: colors.mutedForeground }]}>minutes</Text>
        </View>
        <Text style={[styles.helperText, { color: colors.mutedForeground }]}>
          The session will be saved with a start time of {duration || '0'} minutes ago.
        </Text>

        <Text style={[styles.label, { color: colors.foreground }]}>Note (optional)</Text>
        <TextInput
          accessibilityLabel="Note"
          testID="Note"
          value={note}
          onChangeText={setNote}
          placeholder="Add a small reflection"
          placeholderTextColor={colors.mutedForeground}
          multiline
          style={[styles.input, styles.noteInput, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
        />
        {error ? <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text> : null}
        <View style={styles.saveButton}>
          <PrimaryButton label="Save session" icon="check" onPress={save} />
        </View>
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginBottom: 24 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.4, marginBottom: 7 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 28, letterSpacing: -0.7 },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 19, marginTop: 7, maxWidth: 280 },
  label: { fontFamily: 'Inter_700Bold', fontSize: 13, marginBottom: 10, marginTop: 18 },
  optionWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  languageOption: { borderRadius: 14, borderWidth: 1, minWidth: 84, paddingHorizontal: 10, paddingVertical: 9 },
  languageCode: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.7 },
  languageOptionName: { fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 3 },
  activityWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  activityOption: { borderRadius: 12, borderWidth: 1, padding: 2 },
  input: { borderRadius: 14, borderWidth: 1, fontFamily: 'Inter_400Regular', fontSize: 14, minHeight: 50, paddingHorizontal: 14 },
  noteInput: { minHeight: 78, paddingTop: 14, textAlignVertical: 'top' },
  durationRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  durationChip: { borderRadius: 12, borderWidth: 1, flex: 1, alignItems: 'center', paddingVertical: 10 },
  durationText: { fontFamily: 'Inter_700Bold', fontSize: 12 },
  durationInputWrap: { alignItems: 'center', borderRadius: 14, borderWidth: 1, flexDirection: 'row', minHeight: 50, paddingHorizontal: 14 },
  durationInput: { flex: 1, fontFamily: 'Inter_700Bold', fontSize: 18 },
  minutesSuffix: { fontFamily: 'Inter_500Medium', fontSize: 12 },
  helperText: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 8 },
  errorText: { fontFamily: 'Inter_500Medium', fontSize: 12, marginTop: 8 },
  saveButton: { marginTop: 24 },
});