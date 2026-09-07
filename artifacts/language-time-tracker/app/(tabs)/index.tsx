import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useSettings } from '@/context/SettingsContext';
import { useTabBarVisibility } from '@/context/TabBarContext';
import { portugueseMilestones, getPortugueseMilestone } from '@/constants/milestones';
import {
  formatDuration,
  getWeekStart,
  toDateKey,
  useTracker,
} from '@/context/TrackerContext';
import {
  IconButton,
  LogRow,
  SectionTitle,
  uiStyles,
} from '@/components/TrackerUI';

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logs, isLoading } = useTracker();
  const { milestoneTargetHours, setMilestoneTargetHours } = useSettings();
  const { setIsTabBarVisible } = useTabBarVisibility();
  const [milestoneInput, setMilestoneInput] = useState(String(milestoneTargetHours));

  useEffect(() => setMilestoneInput(String(milestoneTargetHours)), [milestoneTargetHours]);

  const lastOffsetY = useRef(0);

  const handleScroll = (event: any) => {
    const currentOffsetY = event.nativeEvent.contentOffset.y;
    const diff = currentOffsetY - lastOffsetY.current;

    if (currentOffsetY <= 15) {
      setIsTabBarVisible(true);
    } else if (diff > 3) {
      setIsTabBarVisible(false); // Hide immediately on downward scroll
    } else if (diff < -3) {
      setIsTabBarVisible(true); // Show immediately on upward scroll
    }

    lastOffsetY.current = currentOffsetY;
  };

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

  const { currentStreak, maxStreak } = useMemo(() => {
    const activeDates = new Set<string>();
    logs.forEach(l => { if (l.durationMs > 0) activeDates.add(l.attributedDate); });
    const sortedDates = Array.from(activeDates).sort();

    if (sortedDates.length === 0) return { currentStreak: 0, maxStreak: 0 };

    let max = 0;
    let tempStreak = 0;
    let previousDate: Date | null = null;

    for (let i = 0; i < sortedDates.length; i++) {
      const d = new Date(`${sortedDates[i]}T12:00:00`);
      if (!previousDate) {
        tempStreak = 1;
      } else {
        const diffTime = Math.abs(d.getTime() - previousDate.getTime());
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          tempStreak++;
        } else {
          tempStreak = 1;
        }
      }
      if (tempStreak > max) max = tempStreak;
      previousDate = d;
    }

    let checkDate = new Date();
    let checkKey = checkDate.toISOString().slice(0,10);
    let curr = 0;

    if (!activeDates.has(checkKey)) {
      checkDate.setDate(checkDate.getDate() - 1);
      checkKey = checkDate.toISOString().slice(0,10);
    }

    while (activeDates.has(checkKey)) {
      curr++;
      checkDate.setDate(checkDate.getDate() - 1);
      checkKey = checkDate.toISOString().slice(0,10);
    }

    return { currentStreak: curr, maxStreak: max };
  }, [logs]);

  const rollingDayBars = useMemo(() => {
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const dates = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      dates.push(d);
    }

    return dates.map((date) => {
      const key = toDateKey(date);
      const val = logs
        .filter((log) => log.attributedDate === key)
        .reduce((sum, log) => sum + log.durationMs, 0);
      return {
        label: date.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1),
        value: val,
      };
    });
  }, [logs]);

  const rollingTotalMs = rollingDayBars.reduce((sum, bar) => sum + bar.value, 0);
  const maxBar = Math.max(...rollingDayBars.map((bar) => bar.value), 1);

  const activeLanguages = [...new Set(logs.map((log) => log.languageCode))].slice(0, 4);
  const activeWeeks = new Set(logs.map((log) => getWeekStart(log.attributedDate)));
  const recent = sortedLogs.slice(0, 4);

  const portugueseHours = useMemo(
    () =>
      logs
        .filter((log) => log.languageCode === 'pt')
        .reduce((sum, log) => sum + log.durationMs, 0) / 3600000,
    [logs],
  );

  const milestone = getPortugueseMilestone(milestoneTargetHours);
  const milestoneProgress = Math.min(portugueseHours / milestoneTargetHours, 1);

  if (isLoading) return <LoadingScreen />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          uiStyles.scrollContent,
          { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 118 },
          Platform.OS === 'web' && uiStyles.webTop,
        ]}
      >
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>LANGUAGE TRACKER</Text>
            <Text style={[styles.screenTitle, { color: colors.foreground }]}>InTrack</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>A clear picture of the hours you are putting in.</Text>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.headerActions}>
              <IconButton icon="settings" accessibilityLabel="Open settings" onPress={() => router.push('/settings')} />
              <IconButton icon="plus" accessibilityLabel="Add a language log" onPress={() => router.push('/add-log')} />
            </View>
            <View style={styles.streakStack}>
              <View style={styles.streakStackRow}>
                <Text style={[styles.streakStackValue, { color: colors.primary }]}>{currentStreak}</Text>
                <Text style={[styles.streakStackLabel, { color: colors.mutedForeground }]}>Day Streak</Text>
              </View>
              <View style={styles.streakStackRow}>
                <Text style={[styles.streakStackValue, { color: colors.foreground }]}>{maxStreak}</Text>
                <Text style={[styles.streakStackLabel, { color: colors.mutedForeground }]}>All-Time Best</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.heroCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.heroTop}>
            <View>
              <Text style={[styles.heroLabel, { color: colors.primary }]}>ALL-TIME PRACTICE</Text>
              <Text style={[styles.heroValue, { color: colors.foreground }]}>{formatDuration(totalMs)}</Text>
            </View>
            <View style={[styles.heroIcon, { backgroundColor: colors.primary }]}>
              <Feather name="clock" size={21} color={colors.primaryForeground} />
            </View>
          </View>
          <View style={[styles.heroBottom, { borderTopColor: colors.border }]}>
            <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>{logs.length.toLocaleString()} recorded sessions</Text>
            <View style={styles.languageStack}>
              {activeLanguages.map((code) => (
                <View key={code} style={[styles.languageBubble, { backgroundColor: colors.primary, borderColor: colors.card }]}>
                  <Text style={[styles.languageBubbleText, { color: colors.primaryForeground }]}>{code.toUpperCase()}</Text>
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

        <View style={[styles.milestoneCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.milestoneHeader}>
            <View style={styles.milestoneCopy}>
              <Text style={[styles.milestoneEyebrow, { color: colors.primary }]}>PORTUGUESE MILESTONE</Text>
              <Text style={[styles.milestoneTitle, { color: colors.foreground }]} numberOfLines={1}>
                {milestone ? `${milestone.level} · ${milestone.label}` : 'Personal milestone'}
              </Text>
              <Text style={[styles.milestoneSubtitle, { color: colors.mutedForeground }]}>
                {Math.max(milestoneTargetHours - portugueseHours, 0).toFixed(1)} hours to your next target
              </Text>
            </View>
            <View style={[styles.milestoneInputWrap, { backgroundColor: colors.accent, borderColor: colors.primary }]}>
              <TextInput
                accessibilityLabel="Next milestone hours"
                testID="Next milestone hours"
                value={milestoneInput}
                onChangeText={(value) => {
                  const clean = value.replace(/[^0-9]/g, '');
                  setMilestoneInput(clean);
                  if (clean) setMilestoneTargetHours(Number(clean));
                }}
                keyboardType="number-pad"
                style={[styles.milestoneInput, { color: colors.accentForeground }]}
              />
              <Text style={[styles.milestoneInputSuffix, { color: colors.accentForeground }]}>h</Text>
            </View>
          </View>
          <View style={[styles.milestoneTrack, { backgroundColor: colors.muted }]}>
            <View style={[styles.milestoneFill, { backgroundColor: colors.primary, width: `${milestoneProgress * 100}%` }]} />
          </View>
          <View style={styles.milestoneMeta}>
            <Text style={[styles.milestoneMetaText, { color: colors.foreground }]}>
              {portugueseHours.toFixed(1)}h logged
            </Text>
            <Text style={[styles.milestoneMetaText, { color: colors.mutedForeground }]}>
              Goal: {milestoneTargetHours}h
            </Text>
          </View>
          <View style={styles.milestoneLadder}>
            {portugueseMilestones.map((item) => (
              <View key={item.level} style={styles.milestoneStep}>
                <View style={[styles.milestoneDot, { backgroundColor: portugueseHours >= item.hours ? colors.primary : colors.border }]} />
                <Text style={[styles.milestoneLevel, { color: colors.foreground }]} numberOfLines={1}>
                  {item.level}
                </Text>
                <Text style={[styles.milestoneHours, { color: colors.mutedForeground }]} numberOfLines={1}>
                  {item.hours}h
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.rhythmCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SectionTitle
            title="Your rhythm"
            action={
              <Text style={[styles.weekLabel, { color: colors.mutedForeground }]}>
                Last 7 days
              </Text>
            }
          />
          <View style={styles.chart}>
            {rollingDayBars.map((bar, index) => (
              <View key={`rolling-${index}`} style={styles.chartColumn}>
                <View style={[styles.chartTrack, { backgroundColor: colors.muted }]}>
                  <View
                    style={[
                      styles.chartBar,
                      {
                        backgroundColor: colors.primary,
                        height: bar.value > 0 ? `${Math.max((bar.value / maxBar) * 100, 10)}%` : '0%',
                        minHeight: bar.value > 0 ? 4 : 0,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.chartLabel, { color: colors.mutedForeground }]}>{bar.label}</Text>
              </View>
            ))}
          </View>
          <Text style={[styles.chartFooter, { color: colors.mutedForeground }]}>
            {formatDuration(rollingTotalMs)} logged · over the last 7 days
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

      </ScrollView>
    </View>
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
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 26 },
  headerLeft: { flex: 1, paddingRight: 12 },
  headerRight: { alignItems: 'flex-end', gap: 14 },
  headerActions: { flexDirection: 'row', gap: 8 },
  eyebrow: { fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 1.5, marginBottom: 8 },
  screenTitle: { fontFamily: 'Inter_700Bold', fontSize: 30, letterSpacing: -0.8 },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20, marginTop: 8 },
  streakStack: { alignItems: 'flex-end', justifyContent: 'center', gap: 4 },
  streakStackRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  streakStackValue: { fontFamily: 'Inter_700Bold', fontSize: 15, lineHeight: 15 },
  streakStackLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 10, paddingBottom: 1 },
  loadingScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  loadingTitle: { fontFamily: 'Inter_700Bold', fontSize: 20 },
  loadingText: { fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 8, textAlign: 'center' },
  heroCard: { borderRadius: 24, borderWidth: 1, padding: 20, marginBottom: 12 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  heroLabel: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 1.2 },
  heroValue: { fontFamily: 'Inter_700Bold', fontSize: 40, letterSpacing: -1.6, marginTop: 8 },
  heroIcon: { borderRadius: 19, width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  heroBottom: { borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, paddingTop: 14 },
  heroSub: { fontFamily: 'Inter_500Medium', fontSize: 12 },
  languageStack: { flexDirection: 'row' },
  languageBubble: { borderWidth: 2, borderRadius: 14, height: 28, minWidth: 28, alignItems: 'center', justifyContent: 'center', marginLeft: -5 },
  languageBubbleText: { fontFamily: 'Inter_700Bold', fontSize: 8 },
  metricRow: { flexDirection: 'row', gap: 12, marginBottom: 22 },
  metricCard: { borderRadius: 18, borderWidth: 1, flex: 1, minHeight: 112, padding: 15 },
  metricLabel: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.8 },
  metricValue: { fontFamily: 'Inter_700Bold', fontSize: 25, letterSpacing: -0.6, marginTop: 10 },
  metricCaption: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 6 },
  milestoneCard: { borderRadius: 20, borderWidth: 1, marginBottom: 22, padding: 16 },
  milestoneHeader: { alignItems: 'center', flexDirection: 'row', gap: 12, justifyContent: 'space-between', width: '100%' },
  milestoneCopy: { flex: 1, flexShrink: 1, minWidth: 0 },
  milestoneEyebrow: { fontFamily: 'Inter_700Bold', fontSize: 9, letterSpacing: 1.1 },
  milestoneTitle: { fontFamily: 'Inter_700Bold', fontSize: 18, marginTop: 4 },
  milestoneSubtitle: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 15, marginTop: 3 },
  milestoneInputWrap: { alignItems: 'center', borderRadius: 12, borderWidth: 1, flexDirection: 'row', paddingHorizontal: 10, height: 36, flexShrink: 0 },
  milestoneInput: { fontFamily: 'Inter_700Bold', fontSize: 18, width: 48, padding: 0, textAlign: 'right', height: 24 },
  milestoneInputSuffix: { fontFamily: 'Inter_700Bold', fontSize: 12, marginLeft: 2 },
  milestoneTrack: { borderRadius: 5, height: 9, marginTop: 16, overflow: 'hidden' },
  milestoneFill: { borderRadius: 5, height: '100%' },
  milestoneMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  milestoneMetaText: { fontFamily: 'Inter_600SemiBold', fontSize: 10 },
  milestoneLadder: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, gap: 2 },
  milestoneStep: { alignItems: 'center', flex: 1, minWidth: 0 },
  milestoneDot: { borderRadius: 5, height: 9, marginBottom: 6, width: 9 },
  milestoneLevel: { fontFamily: 'Inter_700Bold', fontSize: 10, textAlign: 'center' },
  milestoneHours: { fontFamily: 'Inter_400Regular', fontSize: 9, marginTop: 2, textAlign: 'center' },
  rhythmCard: { borderRadius: 20, borderWidth: 1, padding: 16, marginBottom: 26 },
  weekLabel: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  chart: { flexDirection: 'row', height: 116, gap: 12, marginTop: 10 },
  chartColumn: { alignItems: 'center', flex: 1, gap: 8 },
  chartTrack: { borderRadius: 5, flex: 1, justifyContent: 'flex-end', overflow: 'hidden', width: 10 },
  chartBar: { borderRadius: 5, width: '100%' },
  chartLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 10 },
  chartFooter: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 9 },
  section: { marginBottom: 10 },
  seeAll: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
});