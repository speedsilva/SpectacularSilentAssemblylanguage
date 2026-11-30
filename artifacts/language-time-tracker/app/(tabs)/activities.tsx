import React, { useMemo, useRef, useState } from 'react';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { formatDuration, formatLogDate, getLanguageName, useTracker } from '@/context/TrackerContext';
import { useTabBarVisibility } from '@/context/TabBarContext';
import { ActivityLegend, IconButton, LoadingState, LogRow, ScreenHeader, uiStyles } from '@/components/TrackerUI';

export default function ActivitiesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logs, isLoading, removeLog } = useTracker();
  const { setIsTabBarVisible } = useTabBarVisibility();
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [activityTypeFilter, setActivityTypeFilter] = useState<string | null>(null);

  // Track which dates are collapsed
  const [collapsedDates, setCollapsedDates] = useState<Set<string>>(new Set());

  const lastOffsetY = useRef(0);
  const handleScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    const diff = y - lastOffsetY.current;
    if (y <= 15) setIsTabBarVisible(true);
    else if (diff > 3) setIsTabBarVisible(false);
    else if (diff < -3) setIsTabBarVisible(true);
    lastOffsetY.current = y;
  };

  const ACTIVITY_COLORS: Record<string, string> = {
    Listening: '#3b82f6',
    Reading: '#10b981',
    Speaking: '#f59e0b',
    Writing: '#8b5cf6',
    Grammar: '#ef4444',
    Vocabulary: '#ec4899',
  };
  const getColorForType = (type: string, primary: string) => ACTIVITY_COLORS[type] || primary;

  // Mass Immersion Optimal Ratios & Weekly Quota (10 Hours Total)
  const WEEKLY_GOAL_MS = 10 * 60 * 60 * 1000;
  const OPTIMAL_RATIOS: Record<string, number> = {
    Listening: 0.50,
    Reading: 0.30,
    Speaking: 0.10,
    Writing: 0.10
  };

  const availableActivityTypes = useMemo(() => {
    const types = new Set<string>();
    logs.forEach(log => {
      if (Array.isArray(log.activityTypes)) {
        log.activityTypes.forEach(t => types.add(t));
      }
    });
    return Array.from(types).sort();
  }, [logs]);

  const currentWeekLogs = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    return logs.filter((log) => new Date(log.attributedDate) >= sevenDaysAgo);
  }, [logs]);

  const weeklyStats = useMemo(() => {
    const stats: Record<string, number> = {};
    currentWeekLogs.forEach((log) => {
      if (Array.isArray(log.activityTypes) && log.activityTypes.length > 0) {
        const duration = log.durationMs / log.activityTypes.length;
        log.activityTypes.forEach((type) => {
          stats[type] = (stats[type] || 0) + duration;
        });
      }
    });
    return stats;
  }, [currentWeekLogs]);

  const languages = useMemo(() => ['all', ...Array.from(new Set(logs.map((log) => log.languageCode))).sort()], [logs]);

  // 1. First run your existing filters
  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return logs
      .filter((log) => languageFilter === 'all' || log.languageCode === languageFilter)
      .filter((log) => !activityTypeFilter || (log.activityTypes && log.activityTypes.includes(activityTypeFilter)))
      .filter((log) => !query || log.activityName.toLowerCase().includes(query) || log.nickname.toLowerCase().includes(query) || log.note.toLowerCase().includes(query));
  }, [languageFilter, logs, search, activityTypeFilter]);

  // 2. Group the filtered logs by date
  // 2. Group the filtered logs by date
  const groupedLogs = useMemo(() => {
    const groups: Record<string, { date: string; totalMs: number; logs: typeof filteredLogs }> = {};

    filteredLogs.forEach(log => {
      // Fallback in case attributedDate is undefined/null
      const dateKey = log.attributedDate || 'Invalid date';

      if (!groups[dateKey]) {
        groups[dateKey] = { date: dateKey, totalMs: 0, logs: [] };
      }
      groups[dateKey].logs.push(log);
      groups[dateKey].totalMs += log.durationMs;
    });

    // Return sorted array of groups using actual time values
    return Object.values(groups).sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();

      const isValidA = !isNaN(timeA);
      const isValidB = !isNaN(timeB);

      // If both are valid, sort descending (newest first)
      if (isValidA && isValidB) return timeB - timeA;

      // Push invalid dates to the bottom
      if (!isValidA && isValidB) return 1;
      if (isValidA && !isValidB) return -1;
      return 0;
    });
  }, [filteredLogs]);

  const confirmDelete = (id: string, name: string) => {
    Alert.alert('Remove this log?', name, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeLog(id) },
    ]);
  };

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
        duplicateDurationMinutes: Math.round(item.durationMs / 60000),
      },
    });
  };

  if (isLoading) return <LoadingState />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <FlatList
        data={groupedLogs}
        keyExtractor={(item) => item.date}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.groupContainer}>
            {/* Collapsible Date Header */}
            <Pressable 
              onPress={() => toggleCollapse(item.date)} 
              style={[styles.dateHeader, { borderBottomColor: colors.border }]}
            >
              <Text style={[styles.dateTitle, { color: colors.foreground }]}>
                {formatLogDate(item.date)}
              </Text>
              <View style={styles.dateMeta}>
                <Text style={[styles.dateTotal, { color: colors.primary }]}>
                  {formatDuration(item.totalMs)}
                </Text>
                <Feather 
                  name={collapsedDates.has(item.date) ? 'chevron-down' : 'chevron-up'} 
                  size={16} 
                  color={colors.mutedForeground} 
                />
              </View>
            </Pressable>

            {/* Logs for this date */}
            {!collapsedDates.has(item.date) && (
              <View style={styles.groupLogs}>
                {item.logs.map(log => (
                  <LogRow
                    key={log.id}
                    log={log}
                    onEdit={() => router.push({ pathname: '/edit-log', params: { id: log.id } })}
                    onDelete={() => confirmDelete(log.id, log.activityName)}
                    onPlay={() => handlePlay(log)}
                  />
                ))}
              </View>
            )}
          </View>
        )}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          uiStyles.scrollContent,
          { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 118 },
          Platform.OS === 'web' && uiStyles.webTop,
        ]}
        ListHeaderComponent={
          <View>
            <ScreenHeader
              eyebrow="YOUR HISTORY"
              title="Activities"
              subtitle={`${logs.length.toLocaleString()} sessions imported and ready to explore.`}
              action={
                <View style={styles.headerActions}>
                  <IconButton
                    icon="settings"
                    accessibilityLabel="Open settings"
                    onPress={() => router.push('/settings')}
                  />
                </View>
              }
            />
            <View style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name="search" size={18} color={colors.mutedForeground} />
              <TextInput
                accessibilityLabel="Search activities"
                testID="Search activities"
                value={search}
                onChangeText={setSearch}
                placeholder="Search activity or note"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.searchInput, { color: colors.foreground }]}
                returnKeyType="search"
              />
              {search ? (
                <Pressable onPress={() => setSearch('')} hitSlop={8}>
                  <Feather name="x-circle" size={17} color={colors.mutedForeground} />
                </Pressable>
              ) : null}
            </View>
            <View style={styles.filterRow}>
              {languages.map((code) => {
                const selected = languageFilter === code;
                return (
                  <Pressable
                    key={code}
                    testID={`filter-${code}`}
                    onPress={() => setLanguageFilter(code)}
                    style={[
                      styles.filterChip,
                      { backgroundColor: selected ? colors.foreground : colors.card, borderColor: selected ? colors.foreground : colors.border },
                    ]}
                  >
                    <Text style={[styles.filterChipText, { color: selected ? colors.card : colors.mutedForeground }]}>
                      {code === 'all' ? 'All' : getLanguageName(code)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            
            {/* Interactive Activity Legend / Filters */}
            <View style={[styles.legendCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.legendHeaderRow}>
                <Text style={[styles.legendTitle, { color: colors.foreground }]}>Activity colours & filters</Text>
                {activityTypeFilter && (
                  <Pressable onPress={() => setActivityTypeFilter(null)} hitSlop={8}>
                    <Text style={{ color: colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 12 }}>Clear</Text>
                  </Pressable>
                )}
              </View>
              <View style={styles.legendTags}>
                {availableActivityTypes.map((type) => {
                  const isSelected = activityTypeFilter === type;
                  const isFaded = activityTypeFilter && !isSelected;
                  return (
                    <Pressable
                      key={type}
                      onPress={() => setActivityTypeFilter(isSelected ? null : type)}
                      style={[
                        styles.legendTag,
                        {
                          backgroundColor: getColorForType(type, colors.primary) + (isFaded ? '15' : '30'),
                          borderColor: getColorForType(type, colors.primary) + (isFaded ? '30' : '80'),
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.legendTagText,
                          {
                            color: getColorForType(type, colors.primary),
                            opacity: isFaded ? 0.5 : 1,
                          },
                        ]}
                      >
                        {type}
                      </Text>
                    </Pressable>
                  );
                })}
                {availableActivityTypes.length === 0 && (
                  <Text style={{ color: colors.mutedForeground, fontSize: 12 }}>No activities recorded yet.</Text>
                )}
              </View>
            </View>

            {/* Weekly Quotas Progress Block */}
            <View style={[styles.legendCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.legendTitle, { color: colors.foreground, marginBottom: 12 }]}>
                Weekly Quota (Optimal Ratios)
              </Text>
              {Object.entries(OPTIMAL_RATIOS).map(([type, ratio]) => {
                const targetMs = WEEKLY_GOAL_MS * ratio;
                const currentMs = weeklyStats[type] || 0;
                const progress = Math.min(currentMs / targetMs, 1);
                const isComplete = currentMs >= targetMs;
                const color = getColorForType(type, colors.primary);

                return (
                  <View key={type} style={styles.quotaRow}>
                    <View style={styles.quotaHeader}>
                      <Text style={[styles.quotaType, { color: colors.foreground }]}>
                        {type} ({Math.round(ratio * 100)}%)
                      </Text>
                      <Text style={[styles.quotaText, { color: colors.mutedForeground }]}>
                        {formatDuration(currentMs)} / {formatDuration(targetMs)}
                      </Text>
                    </View>
                    <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
                      <View
                        style={[
                          styles.progressBarFill,
                          { backgroundColor: isComplete ? colors.primary : color, width: `${progress * 100}%` },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
            </View>

            <Text style={[styles.resultCount, { color: colors.mutedForeground }]}>
              {filteredLogs.length.toLocaleString()} {filteredLogs.length === 1 ? 'result' : 'results'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="inbox" size={24} color={colors.primary} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No matching logs</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Try another search or log a new practice session.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  headerActions: { flexDirection: 'row', gap: 8 },
  searchBox: { alignItems: 'center', borderRadius: 15, borderWidth: 1, flexDirection: 'row', gap: 10, minHeight: 50, paddingHorizontal: 14, marginBottom: 13 },
  searchInput: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 14, minHeight: 48 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 17 },
  filterChip: { borderRadius: 13, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  filterChipText: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
  legendCard: { borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 20 },
  legendTitle: { fontFamily: 'Inter_700Bold', fontSize: 12 },
  legendHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  legendTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  legendTag: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1 },
  legendTagText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  quotaRow: { marginBottom: 14 },
  quotaHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  quotaType: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  quotaText: { fontFamily: 'Inter_500Medium', fontSize: 11 },
  progressBarBg: { height: 8, borderRadius: 4, width: '100%', overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  resultCount: { fontFamily: 'Inter_600SemiBold', fontSize: 11, letterSpacing: 0.4, marginBottom: 10, textTransform: 'uppercase' },
  emptyState: { alignItems: 'center', borderRadius: 18, borderWidth: 1, padding: 28, marginTop: 2 },
  emptyTitle: { fontFamily: 'Inter_700Bold', fontSize: 16, marginTop: 10 },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 19, marginTop: 7, textAlign: 'center' },
  groupContainer: { marginBottom: 20 },
  dateHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, marginBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  dateTitle: { fontFamily: 'Inter_700Bold', fontSize: 13, letterSpacing: 0.5 },
  dateMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateTotal: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  groupLogs: { gap: 0 },
});
