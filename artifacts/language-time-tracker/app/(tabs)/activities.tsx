import React, { useMemo, useRef, useState } from 'react';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { getLanguageName, useTracker } from '@/context/TrackerContext';
import { useTabBarVisibility } from '@/context/TabBarContext';
import { ActivityLegend, IconButton, LoadingState, LogRow, ScreenHeader, uiStyles } from '@/components/TrackerUI';

export default function ActivitiesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logs, isLoading, removeLog } = useTracker();
  const { setIsTabBarVisible } = useTabBarVisibility();
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('all');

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

  const languages = useMemo(
    () => ['all', ...Array.from(new Set(logs.map((log) => log.languageCode))).sort()],
    [logs],
  );

  const filteredLogs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...logs]
      .filter((log) => languageFilter === 'all' || log.languageCode === languageFilter)
      .filter(
        (log) =>
          !query ||
          log.activityName.toLowerCase().includes(query) ||
          log.nickname.toLowerCase().includes(query) ||
          log.note.toLowerCase().includes(query),
      )
      .sort((a, b) => b.attributedDate.localeCompare(a.attributedDate));
  }, [languageFilter, logs, search]);

  const confirmDelete = (id: string, name: string) => {
    Alert.alert('Remove this log?', name, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeLog(id) },
    ]);
  };

  if (isLoading) return <LoadingState />;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <FlatList
        data={filteredLogs}
        keyExtractor={(item) => item.id}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <LogRow
            log={item}
            onEdit={() => router.push({ pathname: '/edit-log', params: { id: item.id } })}
            onDelete={() => confirmDelete(item.id, item.activityName)}
          />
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
                  <IconButton
                    icon="plus"
                    accessibilityLabel="Add a language log"
                    onPress={() => router.push('/add-log')}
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
            <View style={[styles.legendCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.legendTitle, { color: colors.foreground }]}>Activity colours</Text>
              <ActivityLegend />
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
  resultCount: { fontFamily: 'Inter_600SemiBold', fontSize: 11, letterSpacing: 0.4, marginBottom: 10, textTransform: 'uppercase' },
  emptyState: { alignItems: 'center', borderRadius: 18, borderWidth: 1, padding: 28, marginTop: 2 },
  emptyTitle: { fontFamily: 'Inter_700Bold', fontSize: 16, marginTop: 10 },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 19, marginTop: 7, textAlign: 'center' },
});