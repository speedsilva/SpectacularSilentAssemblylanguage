import React, { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { activityColors } from '@/constants/colors';
import {
  ActivityType,
  formatDuration,
  formatWeekRange,
  getActivityType,
  getLanguageColor,
  getLanguageName,
  getWeekStart,
  useTracker,
} from '@/context/TrackerContext';
import { ActivityLegend, IconButton, LoadingState, ScreenHeader, SectionTitle, uiStyles } from '@/components/TrackerUI';

export default function StatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logs, isLoading } = useTracker();
  const [view, setView] = useState<'weeks' | 'activities'>('weeks');

  const weekly = useMemo(() => {
    const grouped = new Map<string, number>();
    logs.forEach((log) => {
      const week = getWeekStart(log.attributedDate);
      grouped.set(week, (grouped.get(week) ?? 0) + log.durationMs);
    });
    return [...grouped.entries()]
      .sort(([a], [b]) => b.localeCompare(a))
      .slice(0, 8)
      .map(([week, value]) => ({ week, value }));
  }, [logs]);

  const activities = useMemo(() => {
    const grouped = new Map<ActivityType, number>();
    logs.forEach((log) => {
      const type = getActivityType(log.activityName);
      grouped.set(type, (grouped.get(type) ?? 0) + log.durationMs);
    });
    return [...grouped.entries()].sort(([, a], [, b]) => b - a);
  }, [logs]);

  const languages = useMemo(() => {
    const grouped = new Map<string, number>();
    logs.forEach((log) => grouped.set(log.languageCode, (grouped.get(log.languageCode) ?? 0) + log.durationMs));
    return [...grouped.entries()].sort(([, a], [, b]) => b - a).slice(0, 6);
  }, [logs]);

  const total = logs.reduce((sum, log) => sum + log.durationMs, 0);
  const maxValue =
    view === 'weeks'
      ? Math.max(...weekly.map((item) => item.value), 1)
      : Math.max(...activities.map(([, value]) => value), 1);

  if (isLoading) return <LoadingState />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          uiStyles.scrollContent,
          { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 118 },
          Platform.OS === 'web' && uiStyles.webTop,
        ]}
      >
        <ScreenHeader
          eyebrow="THE BIG PICTURE"
          title="Statistics"
          subtitle="See where your practice time is going."
          action={
            <IconButton
              icon="plus"
              accessibilityLabel="Add a language log"
              onPress={() => router.push('/add-log')}
            />
          }
        />

        <View style={[styles.totalCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.totalLabel}>TOTAL TIME TRACKED</Text>
          <Text style={styles.totalValue}>{formatDuration(total)}</Text>
          <Text style={styles.totalCaption}>Across {logs.length.toLocaleString()} sessions</Text>
        </View>

        <View style={[styles.segmented, { backgroundColor: colors.muted }]}>
          <Pressable
            testID="Weekly statistics"
            onPress={() => setView('weeks')}
            style={[styles.segment, view === 'weeks' && { backgroundColor: colors.card }]}
          >
            <Text style={[styles.segmentText, { color: view === 'weeks' ? colors.foreground : colors.mutedForeground }]}>By week</Text>
          </Pressable>
          <Pressable
            testID="Activity statistics"
            onPress={() => setView('activities')}
            style={[styles.segment, view === 'activities' && { backgroundColor: colors.card }]}
          >
            <Text style={[styles.segmentText, { color: view === 'activities' ? colors.foreground : colors.mutedForeground }]}>By activity</Text>
          </Pressable>
        </View>

        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SectionTitle title={view === 'weeks' ? 'Weekly time' : 'Time by activity'} />
          {view === 'weeks'
            ? weekly.map(({ week, value }) => (
                <BarRow
                  key={week}
                  label={formatWeekRange(week)}
                  value={value}
                  maxValue={maxValue}
                  trailing={formatDuration(value)}
                  color={colors.primary}
                />
              ))
            : activities.map(([type, value]) => (
                <BarRow
                  key={type}
                  label={type}
                  value={value}
                  maxValue={maxValue}
                  trailing={formatDuration(value)}
                  color={activityColors[type]}
                />
              ))}
          {!weekly.length && view === 'weeks' ? (
            <Text style={[styles.noData, { color: colors.mutedForeground }]}>Log a session to start your weekly trend.</Text>
          ) : null}
        </View>

        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SectionTitle title="Time by language" />
          {languages.map(([code, value]) => (
            <BarRow
              key={code}
              label={getLanguageName(code)}
              value={value}
              maxValue={languages[0]?.[1] ?? 1}
              trailing={formatDuration(value)}
              color={getLanguageColor(code)}
              prefix={code.toUpperCase()}
            />
          ))}
          <ActivityLegend />
        </View>
      </ScrollView>
    </View>
  );
}

function BarRow({
  label,
  value,
  maxValue,
  trailing,
  color,
  prefix,
}: {
  label: string;
  value: number;
  maxValue: number;
  trailing: string;
  color: string;
  prefix?: string;
}) {
  const colors = useColors();
  return (
    <View style={styles.barRow}>
      <View style={styles.barHeading}>
        <View style={styles.barLabelWrap}>
          {prefix ? <Text style={[styles.barPrefix, { color }]}>{prefix}</Text> : null}
          <Text style={[styles.barLabel, { color: colors.foreground }]} numberOfLines={1}>{label}</Text>
        </View>
        <Text style={[styles.barValue, { color: colors.mutedForeground }]}>{trailing}</Text>
      </View>
      <View style={[styles.barTrack, { backgroundColor: colors.muted }]}>
        <View style={[styles.barFill, { backgroundColor: color, width: `${Math.max((value / maxValue) * 100, 4)}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  totalCard: { borderRadius: 22, padding: 20, marginBottom: 18 },
  totalLabel: { color: '#FFE0DB', fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.2 },
  totalValue: { color: '#FFFFFF', fontFamily: 'Inter_700Bold', fontSize: 38, letterSpacing: -1.4, marginTop: 8 },
  totalCaption: { color: '#FFE0DB', fontFamily: 'Inter_500Medium', fontSize: 12, marginTop: 8 },
  segmented: { borderRadius: 14, flexDirection: 'row', padding: 4, marginBottom: 18 },
  segment: { borderRadius: 11, flex: 1, alignItems: 'center', paddingVertical: 10 },
  segmentText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  chartCard: { borderRadius: 20, borderWidth: 1, padding: 16, marginBottom: 18 },
  barRow: { marginBottom: 15 },
  barHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7, gap: 10 },
  barLabelWrap: { alignItems: 'center', flexDirection: 'row', flex: 1, gap: 7 },
  barPrefix: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.5 },
  barLabel: { fontFamily: 'Inter_500Medium', fontSize: 12, flex: 1 },
  barValue: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
  barTrack: { borderRadius: 4, height: 8, overflow: 'hidden' },
  barFill: { borderRadius: 4, height: '100%' },
  noData: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 19, paddingVertical: 8 },
});