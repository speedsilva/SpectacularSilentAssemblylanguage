import React, { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import {
  ActivityMode,
  ActivityType,
  ImportedLog,
  languageNames,
  NewLogInput,
  getActivityType,
  getActivityMetadata
} from '@/context/TrackerContext';
import { activityColors } from '@/constants/colors';
import { ActivityPill, IconButton, PrimaryButton } from '@/components/TrackerUI';

const languageOptions = ['pt', 'es', 'fr', 'yue', 'other'];
const customLanguageNames: Record<string, string> = {
  pt: 'Portuguese',
  es: 'Spanish',
  fr: 'French',
  yue: 'Cantonese',
  other: 'Other'
};

const activityOptions = Object.keys(activityColors) as ActivityType[];
const modeOptions: ActivityMode[] = ['Active', 'Freeflow', 'Passive', 'Sentence Mining'];
const durationSteps = [1, 5, 15];

function initialActivityTypes(log?: ImportedLog): ActivityType[] {
  const stored = log?.activityTypes?.filter((value): value is ActivityType =>
    activityOptions.includes(value as ActivityType),
  );
  if (stored?.length) return stored;
  return log ? [getActivityType(log.activityName)] : ['Listening'];
}

export function LogForm({
  initialLog,
  onSave,
  editing = false,
}: {
  initialLog?: ImportedLog;
  onSave: (input: NewLogInput) => void;
  editing?: boolean;
}) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const [attributedDate, setAttributedDate] = useState(
    initialLog?.attributedDate ?? new Date().toISOString().slice(0, 10)
  );
  const [languageCode, setLanguageCode] = useState(initialLog?.languageCode ?? 'pt');
  const [activityTypes, setActivityTypes] = useState<ActivityType[]>(initialActivityTypes(initialLog));
  const [activityMode, setActivityMode] = useState<ActivityMode>(
    initialLog?.activityMode ?? 'Freeflow',
  );
  const [nickname, setNickname] = useState(initialLog?.nickname ?? '');
  const [duration, setDuration] = useState(
    initialLog ? String(Math.max(1, Math.round(initialLog.durationMs / 60000))) : '30',
  );
  const [note, setNote] = useState(initialLog?.note ?? '');
  const [modeOpen, setModeOpen] = useState(false);
  const [error, setError] = useState('');

  const toggleActivityType = (type: ActivityType) => {
    setActivityTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type],
    );
    setError('');
  };

  const adjustDuration = (amount: number) => {
    setDuration((current) => {
      const currentValue = Number(current) || 30;
      return String(Math.min(720, Math.max(1, currentValue + amount)));
    });
    setError('');
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const save = () => {
    const durationMinutes = Number(duration);
    if (!activityTypes.length) {
      setError('Choose at least one activity type.');
      return;
    }
    if (!Number.isFinite(durationMinutes) || durationMinutes <= 0 || durationMinutes > 720) {
      setError('Enter a duration between 1 and 720 minutes.');
      return;
    }

    onSave({
      languageCode,
      activityTypes,
      activityMode,
      activityName: getActivityMetadata(activityTypes, activityMode).name,
      nickname,
      attributedDate,
      durationMinutes,
      note,
    } as any);

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
    handleBack();
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <KeyboardAwareScrollViewCompat
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={[
          styles.scrollContainer,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'web' ? 67 : 16) + 12,
            paddingBottom: insets.bottom + 26,
            paddingHorizontal: 20,
            backgroundColor: colors.background,
          },
        ]}
      >
        <View style={styles.sheetHeader}>
          <View style={styles.headerCopy}>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              {editing ? 'EDIT SESSION' : 'NEW SESSION'}
            </Text>
            <Text style={[styles.title, { color: colors.foreground }]}>
              {editing ? 'Edit your time' : 'Log your time'}
            </Text>
          </View>
          <IconButton
            icon="x"
            accessibilityLabel={editing ? 'Close edit log' : 'Close add log'}
            onPress={handleBack}
          />
        </View>

        <Text style={[styles.label, { color: colors.foreground, marginTop: 0 }]}>Date (YYYY-MM-DD)</Text>
        <TextInput
          accessibilityLabel="Date"
          testID="Date"
          value={attributedDate}
          onChangeText={setAttributedDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.mutedForeground}
          style={[
            styles.input,
            { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground },
          ]}
        />

        <Text style={[styles.label, { color: colors.foreground }]}>Language</Text>
        <View style={styles.optionWrap}>
          {languageOptions.map((code) => {
            const selected = code === languageCode;
            return (
              <Pressable
                key={code}
                testID={`language-${code}`}
                onPress={() => setLanguageCode(code)}
                style={[
                  styles.languageOption,
                  {
                    backgroundColor: selected ? colors.foreground : colors.card,
                    borderColor: selected ? colors.foreground : colors.border,
                  },
                ]}
              >
                <Text style={[styles.languageCode, { color: selected ? colors.card : colors.primary }]}>
                  {code.toUpperCase()}
                </Text>
                <Text
                  style={[
                    styles.languageOptionName,
                    { color: selected ? colors.card : colors.mutedForeground },
                  ]}
                >
                  {customLanguageNames[code] || languageNames[code] || code}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.foreground }]}>Activity type</Text>
        <Text style={[styles.sectionHint, { color: colors.mutedForeground }]}>
          Choose one or more. Reading and listening can be combined.
        </Text>
        <View style={styles.activityWrap}>
          {activityOptions.map((type) => {
            const selected = activityTypes.includes(type);
            return (
              <Pressable
                key={type}
                testID={`activity-${type}`}
                onPress={() => toggleActivityType(type)}
                style={[
                  styles.activityOption,
                  {
                    backgroundColor: selected ? `${activityColors[type]}22` : colors.card,
                    borderColor: selected ? activityColors[type] : colors.border,
                  },
                ]}
              >
                <ActivityPill type={type} />
                {selected ? (
                  <View style={[styles.selectedCheck, { backgroundColor: activityColors[type] }]}>
                    <Feather name="check" size={11} color="#FFFFFF" />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.foreground }]}>Practice mode</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Practice mode"
          testID="Practice mode"
          onPress={() => setModeOpen((open) => !open)}
          style={[
            styles.dropdown,
            { backgroundColor: colors.card, borderColor: modeOpen ? colors.primary : colors.border },
          ]}
        >
          <View>
            <Text style={[styles.dropdownCaption, { color: colors.mutedForeground }]}>
              Activity style
            </Text>
            <Text style={[styles.dropdownValue, { color: colors.foreground }]}>{activityMode}</Text>
          </View>
          <Feather
            name={modeOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={colors.mutedForeground}
          />
        </Pressable>
        {modeOpen ? (
          <View style={[styles.dropdownMenu, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {modeOptions.map((mode) => {
              const selected = mode === activityMode;
              return (
                <Pressable
                  key={mode}
                  testID={`mode-${mode}`}
                  onPress={() => {
                    setActivityMode(mode);
                    setModeOpen(false);
                  }}
                  style={[
                    styles.dropdownOption,
                    { backgroundColor: selected ? colors.accent : colors.card },
                  ]}
                >
                  <Text style={[styles.dropdownOptionText, { color: selected ? colors.accentForeground : colors.foreground }]}>
                    {mode}
                  </Text>
                  {selected ? <Feather name="check" size={16} color={colors.primary} /> : null}
                </Pressable>
              );
            })}
          </View>
        ) : null}

        <Text style={[styles.label, { color: colors.foreground }]}>What did you do?</Text>
        <TextInput
          accessibilityLabel="Nickname"
          testID="Nickname"
          value={nickname}
          onChangeText={setNickname}
          placeholder="E.g., YouTube (pt-pt), Book chapter, etc."
          placeholderTextColor={colors.mutedForeground}
          style={[
            styles.input,
            { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground },
          ]}
        />

        <Text style={[styles.label, { color: colors.foreground }]}>Duration</Text>
        <Text style={[styles.sectionHint, { color: colors.mutedForeground }]}>
          Start at 30 minutes, then adjust in 1, 5, or 15 minute steps.
        </Text>
        <View style={styles.durationControls}>
          <View style={styles.durationSide}>
            {durationSteps.map((step) => (
              <Pressable
                key={`minus-${step}`}
                accessibilityLabel={`Subtract ${step} minutes`}
                testID={`duration-minus-${step}`}
                onPress={() => adjustDuration(-step)}
                style={({ pressed }) => [
                  styles.durationButton,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.durationButtonText, { color: colors.foreground }]}>−{step}m</Text>
              </Pressable>
            ))}
          </View>
          <View style={[styles.durationInputWrap, { backgroundColor: colors.card, borderColor: colors.primary }]}>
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
          <View style={styles.durationSide}>
            {durationSteps.map((step) => (
              <Pressable
                key={`plus-${step}`}
                accessibilityLabel={`Add ${step} minutes`}
                testID={`duration-plus-${step}`}
                onPress={() => adjustDuration(step)}
                style={({ pressed }) => [
                  styles.durationButton,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.durationButtonText, { color: colors.foreground }]}>+{step}m</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={[styles.label, { color: colors.foreground }]}>Note (optional)</Text>
        <TextInput
          accessibilityLabel="Note"
          testID="Note"
          value={note}
          onChangeText={setNote}
          placeholder="Add a small reflection"
          placeholderTextColor={colors.mutedForeground}
          multiline
          style={[
            styles.input,
            styles.noteInput,
            { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground },
          ]}
        />
        {error ? <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text> : null}
        <View style={styles.saveButton}>
          <PrimaryButton label={editing ? 'Save changes' : 'Save session'} icon="check" onPress={save} />
        </View>
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContainer: { flexGrow: 1 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginBottom: 24 },
  headerCopy: { flex: 1 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.4, marginBottom: 7 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 28, letterSpacing: -0.7 },
  label: { fontFamily: 'Inter_700Bold', fontSize: 13, marginBottom: 7, marginTop: 18 },
  sectionHint: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 16, marginBottom: 10 },
  optionWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  languageOption: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6 },
  languageCode: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.7 },
  languageOptionName: { fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 1 },
  activityWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  activityOption: { alignItems: 'center', borderRadius: 12, borderWidth: 1, flexDirection: 'row', gap: 4, padding: 2 },
  selectedCheck: { alignItems: 'center', borderRadius: 8, height: 16, justifyContent: 'center', marginRight: 3, width: 16 },
  dropdown: { alignItems: 'center', borderRadius: 14, borderWidth: 1, flexDirection: 'row', justifyContent: 'space-between', minHeight: 58, paddingHorizontal: 15 },
  dropdownCaption: { fontFamily: 'Inter_400Regular', fontSize: 10, marginBottom: 3 },
  dropdownValue: { fontFamily: 'Inter_700Bold', fontSize: 15 },
  dropdownMenu: { borderRadius: 14, borderWidth: 1, marginTop: 7, overflow: 'hidden', paddingVertical: 4 },
  dropdownOption: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 12 },
  dropdownOptionText: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  input: { borderRadius: 14, borderWidth: 1, fontFamily: 'Inter_400Regular', fontSize: 14, minHeight: 50, paddingHorizontal: 14 },
  noteInput: { minHeight: 78, paddingTop: 14, textAlignVertical: 'top' },
  durationControls: { alignItems: 'stretch', flexDirection: 'row', gap: 7 },
  durationSide: { flex: 1, gap: 6, justifyContent: 'center' },
  durationButton: { alignItems: 'center', borderRadius: 10, borderWidth: 1, minHeight: 31, justifyContent: 'center', paddingHorizontal: 4 },
  durationButtonText: { fontFamily: 'Inter_700Bold', fontSize: 11 },
  durationInputWrap: { alignItems: 'center', borderRadius: 14, borderWidth: 1.5, flex: 1.4, flexDirection: 'row', minHeight: 105, paddingHorizontal: 10 },
  durationInput: { flex: 1, fontFamily: 'Inter_700Bold', fontSize: 25, minWidth: 0, textAlign: 'center' },
  minutesSuffix: { fontFamily: 'Inter_500Medium', fontSize: 10, maxWidth: 38 },
  errorText: { fontFamily: 'Inter_500Medium', fontSize: 12, marginTop: 8 },
  saveButton: { marginTop: 24 },
  pressed: { opacity: 0.72, transform: [{ scale: 0.97 }] },
});