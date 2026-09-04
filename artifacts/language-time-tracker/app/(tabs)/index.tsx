import React, { useMemo } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import {
  formatDuration,
  formatWeekRange,
  getActivityType,
  getWeekStart,
  useTracker,
} from '@/context/TrackerContext';
import { activityColors } from '@/constants/colors';
import {
  ActivityLegend,
  IconButton,
  LogRow,
  ScreenHeader,
  SectionTitle,
  uiStyles,
} from '@/components/TrackerUI';

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logs, isLoading } = useTracker();

  const sortedLogs = useMemo(
    () =>
      [...logs].sort(
        (a, b) =>
          new Date(`${b.attributedDate}T${b.startTime}`).getTime() -
          new Date(`${a.attributedDate}T${a.startTime}`).getTime(),
      ),
    [logs],
  );
  const totalMs = useMemo(() => logs.reduce((sum, log) => sum + log.durationMs, 0), [logs]);
  const currentWeek = getWeekStart(new Date());
  const currentWeekMs = useMemo(
    () =>
      logs
        .filter((log) => getWeekStart(log.attributedDate) === currentWeek)
        .reduce((sum, log) => sum + log.durationMs, 0),
    [currentWeek, logs],
  );
  const focusWeek = useMemo(() => {
    if (currentWeekMs > 0) return currentWeek;
    const latest = sortedLogs[0];
    return latest ? getWeekStart(latest.attributedDate) : currentWeek;
  }, [currentWeek, currentWeekMs, sortedLogs]);
  const focusWeekLogs = useMemo(
    () => logs.filter((log) => getWeekStart(log.attributedDate) === focusWeek),
    [focusWeek, logs],
  );
  const focusWeekMs = focusWeekLogs.reduce((sum, log) => sum + log.durationMs, 0);
  const dayBars = useMemo(() => {
    const start = new Date(`${focusWeek}T12:00:00`);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(start);
      date.setDate(date.getDate() + index);
      const key = date.toISOString().slice(0, 10);
      return {
        label: date.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1),
        value: focusWeekLogs
          .filter((log) => log.attributedDate === key)
          .reduce((sum, log) => sum + log.durationMs, 0),
      };
    });
  }, [focusWeek, focusWeekLogs]);
  const maxBar = Math.max(...dayBars.map((bar) => bar.value), 1);
  const activeLanguages = [...new Set(logs.map((log) => log.languageCode))].slice(0, 4);
  const activeWeeks = new Set(logs.map((log) => getWeekStart(log.attributedDate)));
  const recent = sortedLogs.slice(0, 4);

  if (isLoading) return <LoadingScreen />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          uiStyles.scrollContent,
          { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 118 },
          Platform.OS === 'web' && uiStyles.webTop,
        ]}
      >
        <ScreenHeader
          eyebrow="LANGUAGE PRACTICE"
          title="Make time to be understood."
          subtitle="A clear picture of the hours you are putting in."
          action={
            <IconButton
              icon="plus"
              accessibilityLabel="Add a language log"
              onPress={() => router.push('/add-log')}
            />
          }
        />

        <View style={[styles.heroCard, { backgroundColor: colors.foreground }]}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>ALL-TIME PRACTICE</Text>
              <Text style={styles.heroValue}>{formatDuration(totalMs)}</Text>
            </View>
            <View style={styles.heroIcon}>
              <Feather name="clock" size={21} color={colors.foreground} />
            </View>
          </View>
          <View style={styles.heroBottom}>
            <Text style={styles.heroSub}>{logs.length.toLocaleString()} recorded sessions</Text>
            <View style={styles.languageStack}>
              {activeLanguages.map((code) => (
                <View key={code} style={[styles.languageBubble, { backgroundColor: colors.primary }]}>
                  <Text style={styles.languageBubbleText}>{code.toUpperCase()}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.metricRow}>
          <View style={[styles.metricCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.metricLabel, { color: colors.mutedForeground }]}>THIS WEEK</Text>
            <Text style={[styles.metricValue, { color: colors.foreground }]}>
              {formatDuration(currentWeekMs)}
            </Text>
            <Text style={[styles.metricCaption, { color: colors.mutedForeground }]}>
              {currentWeekMs ? 'Keep the rhythm going' : 'Ready for a fresh start'}
            </Text>
          </View>
          <View style={[styles.metricCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.metricLabel, { color: colors.mutedForeground }]}>ACTIVE WEEKS</Text>
            <Text style={[styles.metricValue, { color: colors.foreground }]}>{activeWeeks.size}</Text>
            <Text style={[styles.metricCaption, { color: colors.mutedForeground }]}>In your history</Text>
          </View>
        </View>

        <View style={[styles.rhythmCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SectionTitle
            title="Your rhythm"
            action={
              <Text style={[styles.weekLabel, { color: colors.mutedForeground }]}>
                {formatWeekRange(focusWeek)}
              </Text>
            }
          />
          <View style={styles.chart}>
            {dayBars.map((bar, index) => (
              <View key={`${focusWeek}-${index}`} style={styles.chartColumn}>
                <View style={styles.chartTrack}>
                  <View
                    style={[
                      styles.chartBar,
                      {
                        backgroundColor: colors.primary,
                        height: `${Math.max((bar.value / maxBar) * 100, bar.value ? 10 : 3)}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.chartLabel, { color: colors.mutedForeground }]}>{bar.label}</Text>
              </View>
            ))}
          </View>
          <Text style={[styles.chartFooter, { color: colors.mutedForeground }]}>
            {formatDuration(focusWeekMs)} logged · {currentWeekMs ? 'this week' : 'most recent active week'}
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle
            title="Recent activity"
            action={
              <Pressable onPress={() => router.push('/activities')} hitSlop={8}>
                <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
              </Pressable>
            }
          />
          {recent.map((log) => (
            <LogRow key={log.id} log={log} compact />
          ))}
        </View>

        <PrimaryDashboardButton onPress={() => router.push('/add-log')} />
      </ScrollView>
    </View>
  );
}

function PrimaryDashboardButton({ onPress }: { onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable
      testID="Log time"
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickAdd,
        { backgroundColor: colors.primary },
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
      ]}
    >
      <Feather name="plus" size={20} color={colors.primaryForeground} />
      <Text style={[styles.quickAddText, { color: colors.primaryForeground }]}>Log time</Text>
    </Pressable>
  );
}

function LoadingScreen() {
  const colors = useColors();
  return (
    <View style={[styles.loadingScreen, { backgroundColor: colors.background }]}>
      <Text style={[styles.loadingTitle, { color: colors.foreground }]}>Loading history</Text>
      <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
        Bringing your language practice into focus.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loadingScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  loadingTitle: { fontFamily: 'Inter_700Bold', fontSize: 20 },
  loadingText: { fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 8, textAlign: 'center' },
  heroCard: { borderRadius: 24, padding: 20, marginBottom: 12 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  heroLabel: { color: '#AEB8C7', fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.2 },
  heroValue: { color: '#FFFFFF', fontFamily: 'Inter_700Bold', fontSize: 40, letterSpacing: -1.6, marginTop: 8 },
  heroIcon: { backgroundColor: '#FFFFFF', borderRadius: 19, width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  heroBottom: { borderTopColor: '#334052', borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, paddingTop: 14 },
  heroSub: { color: '#AEB8C7', fontFamily: 'Inter_500Medium', fontSize: 12 },
  languageStack: { flexDirection: 'row' },
  languageBubble: { borderColor: '#202A38', borderWidth: 2, borderRadius: 14, height: 28, minWidth: 28, alignItems: 'center', justifyContent: 'center', marginLeft: -5 },
  languageBubbleText: { color: '#FFFFFF', fontFamily: 'Inter_700Bold', fontSize: 8 },
  metricRow: { flexDirection: 'row', gap: 12, marginBottom: 22 },
  metricCard: { borderRadius: 18, borderWidth: 1, flex: 1, minHeight: 112, padding: 15 },
  metricLabel: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.8 },
  metricValue: { fontFamily: 'Inter_700Bold', fontSize: 25, letterSpacing: -0.6, marginTop: 10 },
  metricCaption: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 6 },
  rhythmCard: { borderRadius: 20, borderWidth: 1, padding: 16, marginBottom: 26 },
  weekLabel: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  chart: { flexDirection: 'row', height: 116, gap: 12, marginTop: 10 },
  chartColumn: { alignItems: 'center', flex: 1, gap: 8 },
  chartTrack: { backgroundColor: '#EEF1F5', borderRadius: 5, flex: 1, justifyContent: 'flex-end', overflow: 'hidden', width: 10 },
  chartBar: { borderRadius: 5, minHeight: 3, width: '100%' },
  chartLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 10 },
  chartFooter: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 9 },
  section: { marginBottom: 10 },
  seeAll: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  quickAdd: { borderRadius: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 52, marginTop: 6, marginBottom: 8 },
  quickAddText: { fontFamily: 'Inter_700Bold', fontSize: 15 },
});
