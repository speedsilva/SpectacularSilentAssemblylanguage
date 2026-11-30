import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useSettings } from '@/context/SettingsContext';
import { useTabBarVisibility } from '@/context/TabBarContext';
import { portugueseMilestones, getPortugueseMilestone } from '@/constants/milestones';
import { useTracker } from '@/context/TrackerContext';
import { IconButton, LogRow, SectionTitle, uiStyles } from '@/components/TrackerUI';

type TimeScale = 'today' | 'week' | 'month' | 'year';
type ActiveScale = 'days' | 'weeks';

// --- HELPER FUNCTIONS MOVED HERE TO PREVENT EXPORT CACHE ERRORS ---
const toDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getWeekStart = (dateInput: Date | string): string => {
  const d = new Date(dateInput);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return toDateKey(monday);
};

const formatDuration = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  if (hours === 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
};

const formatLogDate = (dateStr: string): string => {
  try {
    const d = new Date(`${dateStr}T12:00:00`);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return dateStr;
  }
};

const getLanguageName = (code: string): string => {
  const map: Record<string, string> = { pt: 'Portuguese', es: 'Spanish', fr: 'French', de: 'German', en: 'English', zh: 'Mandarin' };
  return map[code.toLowerCase()] || code.toUpperCase();
};
// ------------------------------------------------------------------

export default function DashboardScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  // GUARANTEED SAFE DESTRUCTURING: Fallbacks prevent iterability crashes if context loads late
  const trackerContext = useTracker() || {};
  const logs = trackerContext.logs || [];
  const allLogs = trackerContext.allLogs || trackerContext.logs || [];
  const languageFilter = trackerContext.languageFilter || [];
  const toggleLanguageFilter = trackerContext.toggleLanguageFilter || (() => {});
  const isLoading = trackerContext.isLoading || false;

  const { milestoneTargetHours, setMilestoneTargetHours } = useSettings();
  const { setIsTabBarVisible } = useTabBarVisibility();
  const [milestoneInput, setMilestoneInput] = useState(String(milestoneTargetHours));
  const [milestoneOpen, setMilestoneOpen] = useState(false);
  const [milestoneLang, setMilestoneLang] = useState('pt');

  const [timeScale, setTimeScale] = useState<TimeScale>('week');
  const [timeScaleOpen, setTimeScaleOpen] = useState(false);

  const [activeScale, setActiveScale] = useState<ActiveScale>('weeks');
  const [activeScaleOpen, setActiveScaleOpen] = useState(false);

  const [streakInfoVisible, setStreakInfoVisible] = useState<'current' | 'max' | null>(null);

  useEffect(() => setMilestoneInput(String(milestoneTargetHours)), [milestoneTargetHours]);

  const lastOffsetY = useRef(0);
  const handleScroll = (event: any) => {
    const currentOffsetY = event.nativeEvent.contentOffset.y;
    const diff = currentOffsetY - lastOffsetY.current;
    if (currentOffsetY <= 15) {
      setIsTabBarVisible(true);
    } else if (diff > 3) {
      setIsTabBarVisible(false);
    } else if (diff < -3) {
      setIsTabBarVisible(true);
    }
    lastOffsetY.current = currentOffsetY;
  };

  const sortedLogs = useMemo(() => {
    return [...allLogs].sort((a, b) => {
      const dateDiff = (b.attributedDate || '').localeCompare(a.attributedDate || '');
      if (dateDiff !== 0) return dateDiff;
      const timeA = new Date(a.startTime || 0).getTime();
      const timeB = new Date(b.startTime || 0).getTime();
      if (!isNaN(timeA) && !isNaN(timeB)) return timeB - timeA;
      return 0;
    });
  }, [allLogs]);

  // MATH SANITIZATION: Number() prevents the "0 minutes" string reading bug
  const totalMs = useMemo(() => logs.reduce((sum, log) => sum + (Number(log.durationMs) || 0), 0), [logs]);

  const now = new Date();
  const todayKey = toDateKey(now);
  const currentWeek = getWeekStart(now);
  const currentMonthKey = todayKey.slice(0, 7);
  const currentYearKey = todayKey.slice(0, 4);

  const timeScaleMs = useMemo(() => {
    return logs.filter((log) => {
      const logDate = log.attributedDate || '';
      if (timeScale === 'today') return logDate === todayKey;
      if (timeScale === 'week') return getWeekStart(logDate) === currentWeek;
      if (timeScale === 'month') return logDate.startsWith(currentMonthKey);
      if (timeScale === 'year') return logDate.startsWith(currentYearKey);
      return false;
    }).reduce((sum, log) => sum + (Number(log.durationMs) || 0), 0);
  }, [logs, timeScale, todayKey, currentWeek, currentMonthKey, currentYearKey]);

  const { currentStreak, currentStreakRange, maxStreak, maxStreakRange } = useMemo(() => {
    const activeDates = new Set<string>();
    logs.forEach(l => { if ((Number(l.durationMs) || 0) > 0 && l.attributedDate) activeDates.add(l.attributedDate); });
    const sortedDates = Array.from(activeDates).sort();
    if (sortedDates.length === 0) {
      return { currentStreak: 0, currentStreakRange: null, maxStreak: 0, maxStreakRange: null };
    }

    let max = 0;
    let maxStart = sortedDates[0];
    let maxEnd = sortedDates[0];
    let tempStreak = 0;
    let tempStart = sortedDates[0];
    let previousDate: Date | null = null;

    for (let i = 0; i < sortedDates.length; i++) {
      const d = new Date(`${sortedDates[i]}T12:00:00`);
      if (!previousDate) {
        tempStreak = 1;
        tempStart = sortedDates[i];
      } else {
        const diffDays = Math.round(Math.abs(d.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          tempStreak++;
        } else {
          tempStreak = 1;
          tempStart = sortedDates[i];
        }
      }
      if (tempStreak > max) {
        max = tempStreak;
        maxStart = tempStart;
        maxEnd = sortedDates[i];
      }
      previousDate = d;
    }

    let checkDate = new Date();
    let checkKey = checkDate.toISOString().slice(0, 10);
    let curr = 0;
    if (!activeDates.has(checkKey)) {
      checkDate.setDate(checkDate.getDate() - 1);
      checkKey = checkDate.toISOString().slice(0, 10);
    }
    const currEnd = activeDates.has(checkKey) ? checkKey : null;
    let currStart = currEnd;

    while (activeDates.has(checkKey)) {
      curr++;
      currStart = checkKey;
      checkDate.setDate(checkDate.getDate() - 1);
      checkKey = checkDate.toISOString().slice(0, 10);
    }

    return {
      currentStreak: curr,
      currentStreakRange: currStart && currEnd ? { start: currStart, end: currEnd } : null,
      maxStreak: max,
      maxStreakRange: maxStart && maxEnd ? { start: maxStart, end: maxEnd } : null,
    };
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
      const val = logs.filter((log) => log.attributedDate === key).reduce((sum, log) => sum + (Number(log.durationMs) || 0), 0);
      return { label: date.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1), value: val };
    });
  }, [logs]);

  const rollingTotalMs = rollingDayBars.reduce((sum, bar) => sum + bar.value, 0);
  const maxBar = Math.max(...rollingDayBars.map((bar) => bar.value), 1);

  const activeLanguages = [...new Set(allLogs.map((log) => log.languageCode || 'pt'))];
  const activeDaysSet = new Set(logs.filter(l => (Number(l.durationMs) || 0) > 0 && l.attributedDate).map((log) => log.attributedDate));
  const activeWeeksSet = new Set(logs.filter(l => (Number(l.durationMs) || 0) > 0 && l.attributedDate).map((log) => getWeekStart(log.attributedDate)));

  const milestoneTargetHoursMs = useMemo(
    () => allLogs.filter((log) => (log.languageCode || 'pt') === milestoneLang).reduce((sum, log) => sum + (Number(log.durationMs) || 0), 0) / 3600000,
    [allLogs, milestoneLang],
  );

  const milestone = getPortugueseMilestone(milestoneTargetHours);
  const milestoneProgress = Math.min(milestoneTargetHoursMs / (milestoneTargetHours || 1), 1);

  const handlePlay = (item: any) => {
    router.push({
      pathname: '/add-log',
      params: {
        duplicateLanguage: item.languageCode,
        duplicateName: item.activityName,
        duplicateNickname: item.nickname,
        duplicateNote: item.note,
        duplicateTypes: JSON.stringify(item.activityTypes),
        duplicateMode: item.activityMode,
        duplicateDurationMinutes: Math.round((Number(item.durationMs) || 0) / 60000),
      },
    });
  };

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
            </View>
            <View style={styles.streakStack}>
              <Pressable
                style={styles.streakStackRow}
                onPress={() => setStreakInfoVisible(streakInfoVisible === 'current' ? null : 'current')}
              >
                <Text style={[styles.streakStackValue, { color: colors.primary }]}>{currentStreak}</Text>
                <Text style={[styles.streakStackLabel, { color: colors.mutedForeground }]}>Day Streak</Text>
                <Feather name="info" size={12} color={colors.mutedForeground} style={{ marginLeft: 2 }} />
              </Pressable>
              <Pressable
                style={styles.streakStackRow}
                onPress={() => setStreakInfoVisible(streakInfoVisible === 'max' ? null : 'max')}
              >
                <Text style={[styles.streakStackValue, { color: colors.foreground }]}>{maxStreak}</Text>
                <Text style={[styles.streakStackLabel, { color: colors.mutedForeground }]}>All-Time Best</Text>
                <Feather name="info" size={12} color={colors.mutedForeground} style={{ marginLeft: 2 }} />
              </Pressable>
            </View>
          </View>
        </View>

        {streakInfoVisible ? (
          <View style={[styles.streakBanner, { backgroundColor: colors.card, borderColor: colors.primary }]}>
            <Feather name="calendar" size={15} color={colors.primary} />
            <Text style={[styles.streakBannerText, { color: colors.foreground }]}>
              {streakInfoVisible === 'current'
                ? currentStreakRange
                  ? `Current Streak (${currentStreak} ${currentStreak === 1 ? 'day' : 'days'}): ${formatLogDate(currentStreakRange.start)} – ${formatLogDate(currentStreakRange.end)}`
                  : 'No active streak right now.'
                : maxStreakRange
                  ? `All-Time Best Streak (${maxStreak} ${maxStreak === 1 ? 'day' : 'days'}): ${formatLogDate(maxStreakRange.start)} – ${formatLogDate(maxStreakRange.end)}`
                  : 'No streak recorded yet.'}
            </Text>
            <Pressable onPress={() => setStreakInfoVisible(null)} hitSlop={8}>
              <Feather name="x" size={16} color={colors.mutedForeground} />
            </Pressable>
          </View>
        ) : null}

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
              {activeLanguages.map((code) => {
                const isActive = languageFilter.length === 0 || languageFilter.includes(code);
                return (
                  <Pressable 
                    key={code} 
                    onPress={() => toggleLanguageFilter(code)}
                    style={[
                      styles.languageBubble, 
                      { 
                        backgroundColor: isActive ? colors.primary : colors.card, 
                        borderColor: isActive ? colors.card : colors.border,
                        opacity: isActive ? 1 : 0.5
                      }
                    ]}
                  >
                    <Text style={[styles.languageBubbleText, { color: isActive ? colors.primaryForeground : colors.mutedForeground }]}>
                      {code.toUpperCase()}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.metricRow}>
          <View style={[styles.metricCard, { backgroundColor: colors.card, borderColor: colors.border, zIndex: 20 }]}>
            <Pressable onPress={() => setTimeScaleOpen(!timeScaleOpen)} style={styles.dropdownHeader}>
              <Text style={[styles.metricLabel, { color: colors.mutedForeground }]}>
                {timeScale === 'today' ? 'TODAY' : timeScale === 'week' ? 'THIS WEEK' : timeScale === 'month' ? 'THIS MONTH' : 'THIS YEAR'}
              </Text>
              <Feather name={timeScaleOpen ? 'chevron-up' : 'chevron-down'} size={14} color={colors.primary} />
            </Pressable>

            {timeScaleOpen && (
              <View style={[styles.dropdownMenu, { backgroundColor: colors.card, borderColor: colors.border }]}>
                {[
                  { key: 'today', label: 'Today' },
                  { key: 'week', label: 'This week' },
                  { key: 'month', label: 'This month' },
                  { key: 'year', label: 'This year' },
                ].map((item) => (
                  <Pressable
                    key={item.key}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setTimeScale(item.key as TimeScale);
                      setTimeScaleOpen(false);
                    }}
                  >
                    <Text style={[styles.dropdownItemText, { color: colors.foreground }]}>{item.label}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={[styles.metricValue, { color: colors.foreground }]}>
              {formatDuration(timeScaleMs)}
            </Text>
            <Text style={[styles.metricCaption, { color: colors.mutedForeground }]}>
              {timeScaleMs ? 'Keep up the practice' : 'No time logged yet'}
            </Text>
          </View>

          <View style={[styles.metricCard, { backgroundColor: colors.card, borderColor: colors.border, zIndex: 20 }]}>
            <Pressable onPress={() => setActiveScaleOpen(!activeScaleOpen)} style={styles.dropdownHeader}>
              <Text style={[styles.metricLabel, { color: colors.mutedForeground }]}>
                {activeScale === 'days' ? 'ACTIVE DAYS' : 'ACTIVE WEEKS'}
              </Text>
              <Feather name={activeScaleOpen ? 'chevron-up' : 'chevron-down'} size={14} color={colors.primary} />
            </Pressable>

            {activeScaleOpen && (
              <View style={[styles.dropdownMenu, { backgroundColor: colors.card, borderColor: colors.border }]}>
                {[
                  { key: 'days', label: 'Active Days' },
                  { key: 'weeks', label: 'Active Weeks' },
                ].map((item) => (
                  <Pressable
                    key={item.key}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setActiveScale(item.key as ActiveScale);
                      setActiveScaleOpen(false);
                    }}
                  >
                    <Text style={[styles.dropdownItemText, { color: colors.foreground }]}>{item.label}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={[styles.metricValue, { color: colors.foreground }]}>
              {activeScale === 'days' ? activeDaysSet.size : activeWeeksSet.size}
            </Text>
            <Text style={[styles.metricCaption, { color: colors.mutedForeground }]}>In your practice history</Text>
          </View>
        </View>

        <View style={[styles.milestoneCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.milestoneHeader}>
            <View style={styles.milestoneCopy}>
              <View style={{ zIndex: 10 }}>
                <Pressable onPress={() => setMilestoneOpen(!milestoneOpen)} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Text style={[styles.milestoneEyebrow, { color: colors.primary }]}>
                    {getLanguageName(milestoneLang).toUpperCase()} MILESTONE
                  </Text>
                  <Feather name={milestoneOpen ? "chevron-up" : "chevron-down"} size={14} color={colors.primary} />
                </Pressable>
                {milestoneOpen && (
                  <View style={[styles.milestoneDropdown, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    {activeLanguages.map(code => (
                      <Pressable 
                        key={code} 
                        style={styles.milestoneOption}
                        onPress={() => { setMilestoneLang(code); setMilestoneOpen(false); }}
                      >
                        <Text style={[styles.milestoneOptionText, { color: colors.foreground }]}>{getLanguageName(code)}</Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>
              <Text style={[styles.milestoneTitle, { color: colors.foreground }]} numberOfLines={1}>
                {milestone ? `${milestone.level} · ${milestone.label}` : 'Personal milestone'}
              </Text>
              <Text style={[styles.milestoneSubtitle, { color: colors.mutedForeground }]}>
                {Math.max(milestoneTargetHours - milestoneTargetHoursMs, 0).toFixed(1)} hours to your next target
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
              {milestoneTargetHoursMs.toFixed(1)}h logged
            </Text>
            <Text style={[styles.milestoneMetaText, { color: colors.mutedForeground }]}>
              Goal: {milestoneTargetHours}h
            </Text>
          </View>
          <View style={styles.milestoneLadder}>
            {portugueseMilestones.map((item) => (
              <Pressable 
                key={item.level} 
                style={styles.milestoneStep}
                onPress={() => router.push({ pathname: '/cefr-info', params: { level: item.level } })}
              >
                <View style={[styles.milestoneDot, { backgroundColor: milestoneTargetHoursMs >= item.hours ? colors.primary : colors.border }]} />
                <Text style={[styles.milestoneLevel, { color: colors.foreground }]} numberOfLines={1}>
                  {item.level}
                </Text>
                <Text style={[styles.milestoneHours, { color: colors.mutedForeground }]} numberOfLines={1}>
                  {item.hours}h
                </Text>
              </Pressable>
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
          {sortedLogs.slice(0, 4).map((log) => (
            <LogRow
              key={log.id}
              log={log}
              compact
              onPlay={() => handlePlay(log)} 
            />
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
  streakStackRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  streakStackValue: { fontFamily: 'Inter_700Bold', fontSize: 15, lineHeight: 15 },
  streakStackLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 10, paddingBottom: 1 },
  streakBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
  },
  streakBannerText: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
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
  languageStack: { flexDirection: 'row', gap: 8 },
  languageBubble: { borderWidth: 2, borderRadius: 16, height: 32, minWidth: 32, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  languageBubbleText: { fontFamily: 'Inter_700Bold', fontSize: 9 },
  metricRow: { flexDirection: 'row', gap: 12, marginBottom: 22 },
  metricCard: { borderRadius: 18, borderWidth: 1, flex: 1, minHeight: 112, padding: 15, position: 'relative' },
  dropdownHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dropdownMenu: {
    position: 'absolute',
    top: 36,
    left: 8,
    right: 8,
    borderWidth: 1,
    borderRadius: 12,
    padding: 4,
    zIndex: 999,
    elevation: 5,
  },
  dropdownItem: { paddingVertical: 8, paddingHorizontal: 10 },
  dropdownItemText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  metricLabel: { fontFamily: 'Inter_700Bold', fontSize: 10, letterSpacing: 0.8 },
  metricValue: { fontFamily: 'Inter_700Bold', fontSize: 25, letterSpacing: -0.6, marginTop: 10 },
  metricCaption: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 6 },
  milestoneCard: { borderRadius: 20, borderWidth: 1, marginBottom: 22, padding: 16, zIndex: 10 },
  milestoneHeader: { alignItems: 'flex-start', flexDirection: 'row', gap: 12, justifyContent: 'space-between', width: '100%', zIndex: 10 },
  milestoneCopy: { flex: 1, flexShrink: 1, minWidth: 0, zIndex: 10 },
  milestoneEyebrow: { fontFamily: 'Inter_700Bold', fontSize: 9, letterSpacing: 1.1 },
  milestoneDropdown: { position: 'absolute', top: 22, left: -4, borderWidth: 1, borderRadius: 12, padding: 6, zIndex: 999, minWidth: 120, elevation: 4 },
  milestoneOption: { paddingVertical: 8, paddingHorizontal: 10 },
  milestoneOptionText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  milestoneTitle: { fontFamily: 'Inter_700Bold', fontSize: 18, marginTop: 6 },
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