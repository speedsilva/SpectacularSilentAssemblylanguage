import React, { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { activityChartColors, activityColors } from '@/constants/colors';
import {
  ActivityType,
  formatDuration,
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
      .slice(0, 12)
      .map(([week, value]) => ({ week, value }));
  }, [logs]);

  const activities = useMemo(() => {
    const grouped = new Map<string, { value: number; type: ActivityType }>();
    logs.forEach((log) => {
      const type = getActivityType(log.activityName);
      const label = log.activityName.trim() || 'Untitled practice';
      const previous = grouped.get(label);
      grouped.set(label, {
        value: (previous?.value ?? 0) + log.durationMs,
        type: previous?.type ?? type,
      });
    });
    return [...grouped.entries()]
      .map(([label, details]) => ({ label, ...details }))
      .sort((a, b) => b.value - a.value);
  }, [logs]);

  const pieSegments = useMemo(() => {
    const top = activities.slice(0, 6).map((activity, index) => ({
      label: activity.label,
      value: activity.value,
      color: activityChartColors[index],
    }));
    const otherValue = activities.slice(6).reduce((sum, activity) => sum + activity.value, 0);
    return otherValue > 0
      ? [...top, { label: 'Other activities', value: otherValue, color: activityChartColors[top.length] }]
      : top;
  }, [activities]);

  const languages = useMemo(() => {
    const grouped = new Map<string, number>();
    logs.forEach((log) => grouped.set(log.languageCode, (grouped.get(log.languageCode) ?? 0) + log.durationMs));
    return [...grouped.entries()].sort(([, a], [, b]) => b - a).slice(0, 6);
  }, [logs]);

  const total = logs.reduce((sum, log) => sum + log.durationMs, 0);
  const maxValue =
    view === 'weeks'
      ? Math.max(...weekly.map((item) => item.value), 1)
      : Math.max(...activities.map((item) => item.value), 1);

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
            <View style={styles.headerActions}>
              <IconButton icon="settings" accessibilityLabel="Open settings" onPress={() => router.push('/settings')} />
              <IconButton icon="plus" accessibilityLabel="Add a language log" onPress={() => router.push('/add-log')} />
            </View>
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
            ? <WeeklyVerticalChart weekly={weekly} maxValue={maxValue} />
            : activities.map(({ label, type, value }) => (
                <BarRow
                  key={label}
                  label={label}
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
          <SectionTitle title="Activity mix" />
          <Text style={[styles.chartDescription, { color: colors.mutedForeground }]}>
            Your most-used activity labels, kept as they appeared in the spreadsheet.
          </Text>
          <View style={styles.pieRow}>
            <PieChart segments={pieSegments} holeColor={colors.card} />
            <View style={styles.pieLegend}>
              {pieSegments.map((segment) => {
                const percentage = total ? Math.round((segment.value / total) * 100) : 0;
                return (
                  <View key={segment.label} style={styles.pieLegendItem}>
                    <View style={[styles.pieDot, { backgroundColor: segment.color }]} />
                    <Text numberOfLines={1} style={[styles.pieLabel, { color: colors.foreground }]}>
                      {segment.label}
                    </Text>
                    <Text style={[styles.piePercent, { color: colors.mutedForeground }]}>{percentage}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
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

function WeeklyVerticalChart({
  weekly,
  maxValue,
}: {
  weekly: { week: string; value: number }[];
  maxValue: number;
}) {
  const colors = useColors();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.verticalChart}
    >
      {weekly.map(({ week, value }) => (
        <View key={week} style={styles.weekColumn}>
          <Text style={[styles.weekValue, { color: colors.mutedForeground }]}>{formatDuration(value)}</Text>
          <View style={[styles.verticalTrack, { backgroundColor: colors.muted }]}>
            <View
              style={[
                styles.verticalFill,
                {
                  backgroundColor: colors.primary,
                  height: `${Math.max((value / maxValue) * 100, 5)}%`,
                },
              ]}
            />
          </View>
          <Text style={[styles.weekAxisLabel, { color: colors.mutedForeground }]}>
            {week.slice(5).replace('-', '/')}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

function PieChart({
  segments,
  holeColor,
}: {
  segments: { label: string; value: number; color: string }[];
  holeColor: string;
}) {
  const size = 136;
  const center = size / 2;
  const radius = 58;
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  let cursor = -90;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {segments.map((segment) => {
        const sweep = total ? (segment.value / total) * 360 : 0;
        const start = polarPoint(center, center, radius, cursor);
        const end = polarPoint(center, center, radius, cursor + sweep);
        const largeArc = sweep > 180 ? 1 : 0;
        const path =
          sweep >= 359.9
            ? `M ${center} ${center - radius} A ${radius} ${radius} 0 1 1 ${center - 0.01} ${center - radius} Z`
            : `M ${center} ${center} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
        cursor += sweep;
        return <Path key={segment.label} d={path} fill={segment.color} />;
      })}
      <Path d={`M ${center} ${center - 29} A 29 29 0 1 1 ${center - 0.01} ${center - 29} Z`} fill={holeColor} />
    </Svg>
  );
}

function polarPoint(cx: number, cy: number, radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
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
  headerActions: { flexDirection: 'row', gap: 8 },
  totalCard: { borderRadius: 22, padding: 20, marginBottom: 18 },
  totalLabel: { color: '#FFE0DB', fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.2 },
  totalValue: { color: '#FFFFFF', fontFamily: 'Inter_700Bold', fontSize: 38, letterSpacing: -1.4, marginTop: 8 },
  totalCaption: { color: '#FFE0DB', fontFamily: 'Inter_500Medium', fontSize: 12, marginTop: 8 },
  segmented: { borderRadius: 14, flexDirection: 'row', padding: 4, marginBottom: 18 },
  segment: { borderRadius: 11, flex: 1, alignItems: 'center', paddingVertical: 10 },
  segmentText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  chartCard: { borderRadius: 20, borderWidth: 1, padding: 16, marginBottom: 18 },
  chartDescription: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 17, marginTop: -4, marginBottom: 14 },
  verticalChart: { flexDirection: 'row', gap: 9, paddingTop: 5, paddingRight: 2 },
  weekColumn: { alignItems: 'center', width: 25 },
  weekValue: { fontFamily: 'Inter_500Medium', fontSize: 9, height: 20, marginBottom: 6, textAlign: 'center' },
  verticalTrack: { borderRadius: 5, height: 132, justifyContent: 'flex-end', overflow: 'hidden', width: 13 },
  verticalFill: { borderRadius: 5, minHeight: 5, width: '100%' },
  weekAxisLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 9, marginTop: 8 },
  pieRow: { alignItems: 'center', flexDirection: 'row', gap: 13 },
  pieLegend: { flex: 1, gap: 8 },
  pieLegendItem: { alignItems: 'center', flexDirection: 'row', gap: 6 },
  pieDot: { borderRadius: 4, height: 8, width: 8 },
  pieLabel: { flex: 1, fontFamily: 'Inter_500Medium', fontSize: 10 },
  piePercent: { fontFamily: 'Inter_700Bold', fontSize: 10, width: 28, textAlign: 'right' },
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