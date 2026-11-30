import React, { useMemo, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { activityChartColors } from '@/constants/colors';
import { useTabBarVisibility } from '@/context/TabBarContext';
import {
  ActivityType,
  formatDuration,
  formatLogDate,
  formatWeekRange,
  getActivityType,
  getLanguageColor,
  getLanguageName,
  getWeekStart,
  useTracker,
  ImportedLog
} from '@/context/TrackerContext';
import { ActivityLegend, IconButton, LoadingState, ScreenHeader, SectionTitle, uiStyles } from '@/components/TrackerUI';

const pad = (n: number) => String(n).padStart(2, '0');
const toLocalKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

type BestScale = 'day' | 'week' | 'month' | 'year' | 'custom';
type CustomUnit = 'day' | 'week' | 'month' | 'year';

function PersonalBestsSection({ logs }: { logs: ImportedLog[] }) {
  const colors = useColors();
  const [scale, setScale] = useState<BestScale>('week');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Custom states
  const [customNum, setCustomNum] = useState('30');
  const [customUnit, setCustomUnit] = useState<CustomUnit>('day');

  const bestRecord = useMemo(() => {
    if (!logs.length) return null;

    if (scale !== 'custom') {
      const map = new Map<string, number>();
      logs.forEach((log) => {
        let key = log.attributedDate;
        if (scale === 'week') key = getWeekStart(log.attributedDate);
        else if (scale === 'month') key = log.attributedDate.slice(0, 7);
        else if (scale === 'year') key = log.attributedDate.slice(0, 4);

        map.set(key, (map.get(key) || 0) + log.durationMs);
      });

      let maxKey = '';
      let maxVal = 0;

      for (const [key, val] of map.entries()) {
        if (val > maxVal) {
          maxVal = val;
          maxKey = key;
        }
      }

      let formattedPeriod = maxKey;
      if (scale === 'day') {
        formattedPeriod = formatLogDate(maxKey);
      } else if (scale === 'week') {
        // Catch both the mangled artifact and actual en-dashes/em-dashes 
        // and replace them with a standard hyphen
        formattedPeriod = formatWeekRange(maxKey).replace(/â€“|–|—/g, '-');
      } else if (scale === 'month') {
        const [y, m] = maxKey.split('-');
        const d = new Date(Number(y), Number(m) - 1, 1);
        formattedPeriod = d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      }

      return { durationMs: maxVal, period: formattedPeriod };
    }

    // SLIDING WINDOW ALGORITHM FOR CUSTOM SCALE
    const num = parseInt(customNum) || 1;
    const windowDays = customUnit === 'day' ? num : customUnit === 'week' ? num * 7 : customUnit === 'month' ? num * 30 : num * 365;

    const dayMap = new Map<string, number>();
    logs.forEach(l => dayMap.set(l.attributedDate, (dayMap.get(l.attributedDate) || 0) + l.durationMs));

    if (dayMap.size === 0) return null;

    const sortedDates = Array.from(dayMap.keys()).sort();
    const startStr = sortedDates[0];
    const endStr = sortedDates[sortedDates.length - 1];

    const start = new Date(startStr);
    const end = new Date(endStr);
    const dayValues = [];
    const dateKeys = [];

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const key = toLocalKey(d);
      dayValues.push(dayMap.get(key) || 0);
      dateKeys.push(key);
    }

    let currentSum = 0;
    let maxSum = 0;
    let bestEndIdx = 0;

    for (let i = 0; i < Math.min(windowDays, dayValues.length); i++) {
      currentSum += dayValues[i];
    }
    maxSum = currentSum;
    bestEndIdx = Math.min(windowDays - 1, dayValues.length - 1);

    for (let i = windowDays; i < dayValues.length; i++) {
      currentSum = currentSum + dayValues[i] - dayValues[i - windowDays];
      if (currentSum > maxSum) {
        maxSum = currentSum;
        bestEndIdx = i;
      }
    }

    const bestStartIdx = Math.max(0, bestEndIdx - windowDays + 1);
    const formattedPeriod = `${formatLogDate(dateKeys[bestStartIdx])} - ${formatLogDate(dateKeys[bestEndIdx])}`;

    return { durationMs: maxSum, period: formattedPeriod };

  }, [logs, scale, customNum, customUnit]);

  return (
    <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border, zIndex: 9999, elevation: 9999 }]}>
      <View style={[styles.bestHeader, { zIndex: 9999 }]}>
        <SectionTitle title="Personal bests" />
        <View style={{ position: 'relative', zIndex: 9999 }}>
          <Pressable
            onPress={() => setDropdownOpen(!dropdownOpen)}
            style={[styles.bestDropdownTrigger, { backgroundColor: colors.muted }]}
          >
            <Text style={[styles.bestDropdownText, { color: colors.foreground }]}>
              {scale === 'day' ? 'Best Day' : scale === 'week' ? 'Best Week' : scale === 'month' ? 'Best Month' : scale === 'year' ? 'Best Year' : 'Best Custom'}
            </Text>
            <Feather name={dropdownOpen ? 'chevron-up' : 'chevron-down'} size={14} color={colors.primary} />
          </Pressable>

          {dropdownOpen && (
            <View style={[styles.bestDropdownMenu, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {[
                { key: 'day', label: 'Best Day' },
                { key: 'week', label: 'Best Week' },
                { key: 'month', label: 'Best Month' },
                { key: 'year', label: 'Best Year' },
                { key: 'custom', label: 'Best Custom' },
              ].map((item) => (
                <Pressable
                  key={item.key}
                  style={styles.dropdownOption}
                  onPress={() => {
                    setScale(item.key as BestScale);
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[styles.dropdownOptionText, { color: colors.foreground }, Platform.OS === 'web' && { userSelect: 'none' } as any]}>
                    {item.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </View>

      {/* Render the Custom Configuration UI */}
      {scale === 'custom' && (
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 4, marginBottom: 16, zIndex: 1 }}>
          <TextInput
            style={{ 
              color: colors.foreground, 
              borderWidth: 1, 
              borderColor: colors.border, 
              borderRadius: 8, 
              paddingHorizontal: 12, 
              paddingVertical: 8, 
              width: 60, 
              textAlign: 'center',
              fontFamily: 'Inter_600SemiBold'
            }}
            value={customNum}
            onChangeText={(val) => setCustomNum(val.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            maxLength={3}
          />
          <View style={{ flex: 1, flexDirection: 'row', borderWidth: 1, borderColor: colors.border, borderRadius: 8, overflow: 'hidden' }}>
            {(['day', 'week', 'month', 'year'] as CustomUnit[]).map((u) => (
              <Pressable
                key={u}
                onPress={() => setCustomUnit(u)}
                style={{ 
                  flex: 1, 
                  paddingVertical: 10, 
                  alignItems: 'center', 
                  backgroundColor: customUnit === u ? colors.primary : colors.card,
                  borderRightWidth: u !== 'year' ? 1 : 0,
                  borderColor: colors.border
                }}
              >
                <Text style={{ 
                  color: customUnit === u ? colors.primaryForeground : colors.mutedForeground, 
                  fontSize: 11, 
                  fontFamily: 'Inter_600SemiBold' 
                }}>
                  {u}s
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {bestRecord && bestRecord.durationMs > 0 ? (
        <View style={styles.bestRecordContent}>
          <Text style={[styles.bestDuration, { color: colors.primary }]}>
            {formatDuration(bestRecord.durationMs)}
          </Text>
          <Text style={[styles.bestPeriodLabel, { color: colors.foreground }]}>
            {bestRecord.period}
          </Text>
          <Text style={[styles.bestCaption, { color: colors.mutedForeground }]}>
            Your highest practice volume recorded for a single {scale === 'custom' ? `${customNum} ${customUnit} window` : scale}.
          </Text>
        </View>
      ) : (
        <Text style={[styles.noData, { color: colors.mutedForeground }]}>No records available yet.</Text>
      )}
    </View>
  );
}

function HeatmapSection({ logs }: { logs: ImportedLog[] }) {
  const colors = useColors();
  const [cursor, setCursor] = useState(new Date());
  const [viewMode, setViewMode] = useState<'year' | 'month'>('year');

  const shiftPeriod = (amount: number) => {
    setCursor(curr => {
      const next = new Date(curr);
      if (viewMode === 'year') next.setFullYear(curr.getFullYear() + amount);
      else next.setMonth(curr.getMonth() + amount);
      return next;
    });
  };

  const toggleMode = () => setViewMode(m => m === 'year' ? 'month' : 'year');

  const { weeks, periodMs, periodActiveDays, periodMax, dayMap, startKey, endKey, monthLabels } = useMemo(() => {
    const start = new Date(cursor.getFullYear(), viewMode === 'year' ? 0 : cursor.getMonth(), 1, 12);
    const end = new Date(cursor.getFullYear(), viewMode === 'year' ? 11 : cursor.getMonth() + 1, 0, 12);

    const gridStart = new Date(start);
    const startDay = gridStart.getDay();
    const diffStart = startDay === 0 ? -6 : 1 - startDay;
    gridStart.setDate(gridStart.getDate() + diffStart);

    const gridEnd = new Date(end);
    const endDay = gridEnd.getDay();
    const diffEnd = endDay === 0 ? 0 : 7 - endDay;
    gridEnd.setDate(gridEnd.getDate() + diffEnd);

    const weekArr: string[][] = [];
    let curr = new Date(gridStart);
    while (curr <= gridEnd) {
      const week: string[] = [];
      for (let i = 0; i < 7; i++) {
        week.push(toLocalKey(curr));
        curr.setDate(curr.getDate() + 1);
      }
      weekArr.push(week);
    }

    const mLabels: { label: string; index: number }[] = [];
    let currentMonth = -1;
    weekArr.forEach((week, index) => {
      const midWeek = new Date(`${week[3]}T12:00:00`);
      const m = midWeek.getMonth();
      if (m !== currentMonth) {
        mLabels.push({ label: midWeek.toLocaleDateString(undefined, { month: 'short' }), index });
        currentMonth = m;
      }
    });

    const dMap = new Map<string, number>();
    logs.forEach(l => {
      dMap.set(l.attributedDate, (dMap.get(l.attributedDate) || 0) + l.durationMs);
    });

    let ms = 0;
    let days = 0;
    let max = 1;
    const sKey = toLocalKey(start);
    const eKey = toLocalKey(end);

    for (const [key, val] of dMap.entries()) {
      if (key >= sKey && key <= eKey) {
        if (val > 0) days++;
        ms += val;
        if (val > max) max = val;
      }
    }

    return { weeks: weekArr, periodMs: ms, periodActiveDays: days, periodMax: max, dayMap: dMap, startKey: sKey, endKey: eKey, monthLabels: mLabels };
  }, [cursor, viewMode, logs]);

  return (
    <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.heatmapHeader}>
        <SectionTitle title="Heatmap" />
        <View style={styles.heatmapControls}>
          <IconButton icon="chevron-left" accessibilityLabel="Previous" onPress={() => shiftPeriod(-1)} />
          <Pressable onPress={toggleMode} hitSlop={8}>
            <Text style={[styles.heatmapToggleLabel, { color: colors.primary }]}>
              {viewMode === 'year' 
                ? cursor.getFullYear() 
                : cursor.toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
            </Text>
          </Pressable>
          <IconButton icon="chevron-right" accessibilityLabel="Next" onPress={() => shiftPeriod(1)} />
        </View>
      </View>

      <Text style={[styles.chartDescription, { color: colors.mutedForeground, marginTop: -8 }]}>
        {formatDuration(periodMs)} tracked across {periodActiveDays} active {periodActiveDays === 1 ? 'day' : 'days'}.
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{ paddingTop: viewMode === 'year' ? 18 : 0 }}>
          {viewMode === 'year' && (
            <View style={styles.heatmapMonthLabels}>
              {monthLabels.map((ml, i) => (
                <Text key={i} style={[styles.heatmapMonthLabel, { color: colors.mutedForeground, left: ml.index * 16 }]}>
                  {ml.label}
                </Text>
              ))}
            </View>
          )}
          <View style={styles.heatmapGrid}>
            {weeks.map((week, wIdx) => (
              <View key={wIdx} style={styles.heatmapColumn}>
                {week.map((dayKey) => {
                  const val = dayMap.get(dayKey) || 0;
                  const inPeriod = dayKey >= startKey && dayKey <= endKey;
                  const intensity = val > 0 ? Math.max(0.25, val / periodMax) : 0;

                  return (
                    <View 
                      key={dayKey} 
                      style={[
                        styles.heatmapCell,
                        {
                          backgroundColor: !inPeriod ? 'transparent' : (val > 0 ? colors.primary : colors.muted),
                          opacity: !inPeriod ? 0 : (val > 0 ? intensity : 0.4)
                        }
                      ]} 
                    />
                  );
                })}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default function StatsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logs, isLoading } = useTracker();
  const { setIsTabBarVisible } = useTabBarVisibility();
  const [view, setView] = useState<'weeks' | 'activities'>('weeks');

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
        onScroll={handleScroll}
        scrollEventThrottle={16}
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
            </View>
          }
        />

        <View style={[styles.totalCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.totalLabel}>TOTAL TIME TRACKED</Text>
          <Text style={styles.totalValue}>{formatDuration(total)}</Text>
          <Text style={styles.totalCaption}>Across {logs.length.toLocaleString()} sessions</Text>
        </View>

        {/* Personal Bests Dropdown Section */}
        <PersonalBestsSection logs={logs} />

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
            : activities.map(({ label, type, value }, index) => (
                <BarRow
                  key={label}
                  label={label}
                  value={value}
                  maxValue={maxValue}
                  trailing={formatDuration(value)}
                  color={activityChartColors[index % activityChartColors.length]}
                />
              ))}
          {!weekly.length && view === 'weeks' ? (
            <Text style={[styles.noData, { color: colors.mutedForeground }]}>Log a session to start your weekly trend.</Text>
          ) : null}
        </View>

        <HeatmapSection logs={logs} />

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
  bestHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  bestDropdownTrigger: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  bestDropdownText: { fontFamily: 'Inter_700Bold', fontSize: 12 },
  bestDropdownMenu: { position: 'absolute', top: 34, right: 0, borderWidth: 1, borderRadius: 12, padding: 4, minWidth: 120, zIndex: 999, elevation: 5 },
  dropdownOption: { paddingVertical: 8, paddingHorizontal: 10 },
  dropdownOptionText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  bestRecordContent: { marginTop: 4 },
  bestDuration: { fontFamily: 'Inter_700Bold', fontSize: 32, letterSpacing: -1 },
  bestPeriodLabel: { fontFamily: 'Inter_700Bold', fontSize: 14, marginTop: 2 },
  bestCaption: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 4 },
  segmented: { borderRadius: 14, flexDirection: 'row', padding: 4, marginBottom: 18 },
  segment: { borderRadius: 11, flex: 1, alignItems: 'center', paddingVertical: 10 },
  segmentText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  chartCard: { borderRadius: 20, borderWidth: 1, padding: 16, marginBottom: 18 },
  chartDescription: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 17, marginTop: -4, marginBottom: 14 },
  heatmapHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  heatmapControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  heatmapToggleLabel: { fontFamily: 'Inter_700Bold', fontSize: 14, minWidth: 60, textAlign: 'center' },
  heatmapGrid: { flexDirection: 'row', paddingTop: 6, paddingBottom: 2, paddingRight: 4 },
  heatmapColumn: { gap: 4, marginRight: 4 },
  heatmapCell: { width: 12, height: 12, borderRadius: 3 },
  heatmapMonthLabels: { position: 'absolute', top: 0, left: 0, right: 0, height: 16 },
  heatmapMonthLabel: { position: 'absolute', fontFamily: 'Inter_600SemiBold', fontSize: 10 },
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
