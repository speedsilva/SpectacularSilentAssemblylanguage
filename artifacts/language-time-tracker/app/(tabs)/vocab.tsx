import React, { useState, useRef, useEffect } from 'react';
import { Alert, Animated, PanResponder, Pressable, ScrollView, StyleSheet, Text, View, Platform, Modal, SafeAreaView, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useVocab } from '@/context/VocabContext';
import { useTracker } from '@/context/TrackerContext';
import { useTabBarVisibility } from '@/context/TabBarContext';
import { ScreenHeader, uiStyles, SectionTitle } from '@/components/TrackerUI';

const SCROLLBAR_THUMB_HEIGHT = 64;
const SCROLLBAR_THUMB_WIDTH = 14;
const SCROLLBAR_TRACK_WIDTH = 28;

export default function VocabScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { 
    currentWord, 
    totalWords,
    remainingCount,
    markWord, 
    toggleFavorite,
    isFavorite,
    getTranslation,
    undoAction,
    canUndo,
    knownWordsList,
    unknownWordsList,
    nonWordsList,
    favorites
  } = useVocab();

  const { logs } = useTracker();
  const { setIsTabBarVisible } = useTabBarVisibility();

  const [showTranslation, setShowTranslation] = useState(false);
  const [isListMenuOpen, setIsListMenuOpen] = useState(false);
  const [activeListTab, setActiveListTab] = useState<'known' | 'unknown' | 'invalid' | 'favorites'>('known');
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  // Custom fixed-size wide scrollbar refs & state for the Word Lists modal
  const flatListRef = useRef<FlatList<string>>(null);
  const scrollThumbY = useRef(new Animated.Value(0)).current;
  const thumbTopRef = useRef(0);
  const dragStartThumbTopRef = useRef(0);
  const isDraggingScrollRef = useRef(false);
  const listVisibleHeightRef = useRef(0);
  const listContentHeightRef = useRef(0);
  const [isDraggingScroll, setIsDraggingScroll] = useState(false);
  const [showCustomScrollbar, setShowCustomScrollbar] = useState(false);

  const updateScrollbarVisibility = () => {
    const canScroll = listContentHeightRef.current > listVisibleHeightRef.current + 4;
    setShowCustomScrollbar(canScroll);
  };

  useEffect(() => {
    thumbTopRef.current = 0;
    scrollThumbY.setValue(0);
    listContentHeightRef.current = 0;
    setShowCustomScrollbar(false);
  }, [activeListTab, isListMenuOpen, scrollThumbY]);

  const handleListScroll = (event: any) => {
    if (isDraggingScrollRef.current) return;

    const offsetY = event.nativeEvent.contentOffset.y;
    const maxScroll = listContentHeightRef.current - listVisibleHeightRef.current;
    const maxTravel = listVisibleHeightRef.current - SCROLLBAR_THUMB_HEIGHT;

    if (maxScroll <= 0 || maxTravel <= 0) return;

    const ratio = Math.min(Math.max(0, offsetY / maxScroll), 1);
    const nextThumbTop = ratio * maxTravel;
    thumbTopRef.current = nextThumbTop;
    scrollThumbY.setValue(nextThumbTop);
  };

  const scrollbarPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (evt) => {
        isDraggingScrollRef.current = true;
        setIsDraggingScroll(true);

        const maxScroll = listContentHeightRef.current - listVisibleHeightRef.current;
        const maxTravel = listVisibleHeightRef.current - SCROLLBAR_THUMB_HEIGHT;

        if (maxScroll > 0 && maxTravel > 0) {
          const touchY = evt.nativeEvent.locationY;
          if (touchY < thumbTopRef.current || touchY > thumbTopRef.current + SCROLLBAR_THUMB_HEIGHT) {
            const jumpedTop = Math.min(Math.max(0, touchY - SCROLLBAR_THUMB_HEIGHT / 2), maxTravel);
            thumbTopRef.current = jumpedTop;
            scrollThumbY.setValue(jumpedTop);
            flatListRef.current?.scrollToOffset({
              offset: (jumpedTop / maxTravel) * maxScroll,
              animated: false,
            });
          }
        }

        dragStartThumbTopRef.current = thumbTopRef.current;
      },
      onPanResponderMove: (_, gestureState) => {
        const maxScroll = listContentHeightRef.current - listVisibleHeightRef.current;
        const maxTravel = listVisibleHeightRef.current - SCROLLBAR_THUMB_HEIGHT;

        if (maxScroll <= 0 || maxTravel <= 0) return;

        const nextThumbTop = Math.min(
          Math.max(0, dragStartThumbTopRef.current + gestureState.dy),
          maxTravel
        );
        thumbTopRef.current = nextThumbTop;
        scrollThumbY.setValue(nextThumbTop);
        flatListRef.current?.scrollToOffset({
          offset: (nextThumbTop / maxTravel) * maxScroll,
          animated: false,
        });
      },
      onPanResponderRelease: () => {
        isDraggingScrollRef.current = false;
        setIsDraggingScroll(false);
      },
      onPanResponderTerminate: () => {
        isDraggingScrollRef.current = false;
        setIsDraggingScroll(false);
      },
    })
  ).current;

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

  const totalInputHours = logs.reduce((sum, log) => sum + log.durationMs, 0) / 3600000;

  const estimateCEFR = (count: number) => {
    if (count < 500) return 'A1 (Beginner)';
    if (count < 1500) return 'A2 (Elementary)';
    if (count < 3000) return 'B1 (Intermediate)';
    // Feature: Shortened text to prevent it from going off the screen
    if (count < 5000) return 'B2 (Upper Int.)';
    if (count < 9000) return 'C1 (Advanced)';
    return 'C2 (Proficiency)';
  };

  const handleNext = (status: 'known' | 'unknown' | 'non_word') => {
    if (currentWord) {
      markWord(currentWord, status);
      setShowTranslation(false);
    }
  };

  // 1. FIX: Explicitly sum known, unknown, and ignored/non-word lists to reflect total reviewed progress
  const actualReviewedCount = knownWordsList.length + unknownWordsList.length + nonWordsList.length;

  const getTabCount = (tab: string) => {
    if (tab === 'known') return knownWordsList.length;
    if (tab === 'unknown') return unknownWordsList.length;
    if (tab === 'invalid') return nonWordsList.length;
    if (tab === 'favorites') return favorites.length;
    return 0;
  };

  const renderActiveList = () => {
    let listToRender: string[] = [];
    if (activeListTab === 'known') listToRender = knownWordsList;
    if (activeListTab === 'unknown') listToRender = unknownWordsList;
    if (activeListTab === 'invalid') listToRender = nonWordsList;
    if (activeListTab === 'favorites') listToRender = favorites;

    return (
      <View style={{ flex: 1, paddingLeft: 20, paddingRight: 6, paddingTop: 10, flexDirection: 'row' }}>
        {listToRender.length === 0 ? (
          <Text style={[styles.emptyStateText, { color: colors.mutedForeground }]}>This list is currently empty.</Text>
        ) : (
          <>
            <FlatList
              ref={flatListRef}
              data={listToRender}
              keyExtractor={(item, index) => `${item}-${index}`}
              initialNumToRender={20}
              maxToRenderPerBatch={20}
              windowSize={5}
              showsVerticalScrollIndicator={false}
              onScroll={handleListScroll}
              scrollEventThrottle={16}
              onLayout={(e) => {
                listVisibleHeightRef.current = e.nativeEvent.layout.height;
                updateScrollbarVisibility();
              }}
              onContentSizeChange={(_, contentHeight) => {
                listContentHeightRef.current = contentHeight;
                updateScrollbarVisibility();
              }}
              style={{ flex: 1, paddingRight: showCustomScrollbar ? 8 : 14 }}
              renderItem={({ item }) => (
                <View style={[styles.listItem, { borderBottomColor: colors.border }]}>
                  <Text style={[styles.listItemWord, { color: colors.foreground }]}>{item}</Text>
                  <Text style={[styles.listItemTrans, { color: colors.mutedForeground }]}>{getTranslation(item)}</Text>
                </View>
              )}
            />

            {showCustomScrollbar && (
              <View
                {...scrollbarPanResponder.panHandlers}
                style={styles.customScrollbarTrack}
              >
                <Animated.View
                  style={[
                    styles.customScrollbarThumb,
                    {
                      backgroundColor: isDraggingScroll ? colors.primary : colors.mutedForeground,
                      transform: [{ translateY: scrollThumbY }],
                    },
                  ]}
                >
                  <View style={[styles.scrollbarGripLine, { backgroundColor: colors.background }]} />
                  <View style={[styles.scrollbarGripLine, { backgroundColor: colors.background }]} />
                  <View style={[styles.scrollbarGripLine, { backgroundColor: colors.background }]} />
                </Animated.View>
              </View>
            )}
          </>
        )}
      </View>
    );
  };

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
          <ScreenHeader eyebrow="FREQUENCY LIST" title="Vocabulary" subtitle="Master the most common words." />
          <Pressable 
            style={[styles.listsBtn, { backgroundColor: colors.muted }]} 
            onPress={() => setIsListMenuOpen(true)}
          >
            <Feather name="list" size={16} color={colors.foreground} />
            <Text style={[styles.listsBtnText, { color: colors.foreground }]}>Lists</Text>
          </Pressable>
        </View>

        <View style={styles.counterRow}>
          <Text style={[styles.counterText, { color: colors.mutedForeground }]}>
            Reviewed: <Text style={{ color: colors.foreground, fontFamily: 'Inter_700Bold' }}>{actualReviewedCount}</Text> / {totalWords+10086}
          </Text>
          <Text style={[styles.counterText, { color: colors.primary }]}>
            {remainingCount} words left
          </Text>
        </View>

        {currentWord ? (
          <View style={[styles.flashcard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardTopRow}>
              <Pressable 
                onPress={undoAction} 
                hitSlop={12}
                disabled={!canUndo}
                style={{ opacity: canUndo ? 1 : 0.3, flexDirection: 'row', alignItems: 'center', gap: 6 }}
              >
                <Feather name="corner-up-left" size={18} color={colors.mutedForeground} />
                <Text style={[styles.rankBadge, { color: colors.mutedForeground }]}>Undo</Text>
              </Pressable>

              <Pressable onPress={() => toggleFavorite(currentWord)} hitSlop={12}>
                <Feather 
                  name="heart" 
                  size={22} 
                  color={isFavorite(currentWord) ? "#ef4444" : colors.mutedForeground} 
                  style={isFavorite(currentWord) && { fill: "#ef4444" }}
                />
              </Pressable>
            </View>

            <View style={styles.wordContainer}>
              <Text style={[styles.mainWord, { color: colors.foreground }]} adjustsFontSizeToFit numberOfLines={1}>
                {currentWord}
              </Text>
              {showTranslation && (
                <Text style={[styles.translation, { color: colors.primary }]}>
                  {getTranslation(currentWord)}
                </Text>
              )}
            </View>

            <View style={styles.actionGrid}>
              <Pressable 
                style={[styles.actionBtn, { backgroundColor: colors.muted }]} 
                onPress={() => setShowTranslation(!showTranslation)}
              >
                <Feather name="globe" size={18} color={colors.foreground} />
                <Text style={[styles.actionText, { color: colors.foreground }]}>Translate</Text>
              </Pressable>

              <Pressable 
                style={[styles.actionBtn, { backgroundColor: colors.muted }]} 
                onPress={() => handleNext('non_word')}
              >
                <Feather name="slash" size={18} color={colors.foreground} />
                <Text style={[styles.actionText, { color: colors.foreground }]}>Not a word</Text>
              </Pressable>

              <View style={styles.primaryActions}>
                <Pressable 
                  style={[styles.actionBtn, { flex: 1, backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]} 
                  onPress={() => handleNext('unknown')}
                >
                  <Text style={[styles.actionText, { color: colors.foreground }]}>Unknown</Text>
                </Pressable>

                <Pressable 
                  style={[styles.actionBtn, { flex: 1, backgroundColor: colors.primary }]} 
                  onPress={() => handleNext('known')}
                >
                  <Text style={[styles.actionText, { color: colors.primaryForeground }]}>Known</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ) : (
          <View style={[styles.flashcard, { backgroundColor: colors.card, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }]}>
            <Text style={[styles.mainWord, { color: colors.foreground, fontSize: 24 }]}>All caught up!</Text>
            {canUndo && (
              <Pressable onPress={undoAction} style={{ marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Feather name="corner-up-left" size={18} color={colors.primary} />
                <Text style={{ color: colors.primary, fontSize: 16, fontFamily: 'Inter_600SemiBold' }}>Undo last action</Text>
              </Pressable>
            )}
          </View>
        )}

        <View style={styles.statsSection}>
          <SectionTitle 
            title="Your Knowledge" 
            action={
              <Pressable onPress={() => setIsInfoModalOpen(true)}>
                <Feather name="info" size={16} color={colors.mutedForeground} />
              </Pressable>
            }
          />

          <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.statRow}>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Known Lemmas</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{knownWordsList.length.toLocaleString()}</Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.statRow}>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Unknown Lemmas</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{unknownWordsList.length.toLocaleString()}</Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.statRow}>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Ignored (Non-words)</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{nonWordsList.length.toLocaleString()}</Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.statRow}>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Logged Input</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{totalInputHours.toFixed(1)} hrs</Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.statRow}>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Estimated Level</Text>
              <Text style={[styles.statValue, { color: colors.primary }]}>{estimateCEFR(knownWordsList.length)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <Modal visible={isListMenuOpen} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setIsListMenuOpen(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Word Lists</Text>
            <Pressable onPress={() => setIsListMenuOpen(false)} style={styles.modalCloseBtn}>
              <Feather name="x" size={24} color={colors.foreground} />
            </Pressable>
          </View>

          {/* 2. FIX: Fitted row layout with stacked text to keep everything visible horizontally without scrolling */}
          <View style={[styles.tabRowContainer, { borderBottomColor: colors.border }]}>
            {(['known', 'unknown', 'invalid', 'favorites'] as const).map((tab) => {
              let label = tab.charAt(0).toUpperCase() + tab.slice(1);
              if (tab === 'invalid') label = 'Ignored';

              const isActive = activeListTab === tab;
              const count = getTabCount(tab);

              return (
                <Pressable 
                  key={tab} 
                  onPress={() => setActiveListTab(tab)} 
                  style={[styles.tabBtn, isActive && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
                >
                  <Text style={[styles.tabTitleText, { color: isActive ? colors.primary : colors.foreground }]}>
                    {label}
                  </Text>
                  <Text style={[styles.tabCountText, { color: isActive ? colors.primary : colors.mutedForeground }]}>
                    {count}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {renderActiveList()}
        </SafeAreaView>
      </Modal>

      <Modal visible={isInfoModalOpen} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setIsInfoModalOpen(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Knowledge Metrics</Text>
            <Pressable onPress={() => setIsInfoModalOpen(false)} style={styles.modalCloseBtn}>
              <Feather name="x" size={24} color={colors.foreground} />
            </Pressable>
          </View>

          <ScrollView style={{ padding: 20 }}>
            <Text style={{ color: colors.foreground, fontFamily: 'Inter_500Medium', fontSize: 15, lineHeight: 22, marginBottom: 20 }}>
              A lemma is the dictionary form of a word. Grouping vocabulary by lemmas provides a highly accurate picture of your true language comprehension compared to standard word counts.
            </Text>

            <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.border, padding: 0, overflow: 'hidden' }]}>
              <View style={[styles.tableHeader, { backgroundColor: colors.muted, borderBottomColor: colors.border }]}>
                <Text style={[styles.tableHeaderText, { color: colors.mutedForeground, flex: 1.5 }]}>Level</Text>
                <Text style={[styles.tableHeaderText, { color: colors.mutedForeground, flex: 1, textAlign: 'center' }]}>Lemmas</Text>
                <Text style={[styles.tableHeaderText, { color: colors.mutedForeground, flex: 1, textAlign: 'right' }]}>Input Hrs</Text>
              </View>

              {[
                { level: 'A1 (Beginner)', lemmas: '500', hours: '100h' },
                { level: 'A2 (Elementary)', lemmas: '1,500', hours: '200h' },
                { level: 'B1 (Intermediate)', lemmas: '3,000', hours: '400h' },
                { level: 'B2 (Upper Int.)', lemmas: '5,000', hours: '600h' },
                { level: 'C1 (Advanced)', lemmas: '9,000', hours: '1,000h' },
                { level: 'C2 (Proficiency)', lemmas: '9,000+', hours: '1,200h+' },
              ].map((row, index, arr) => (
                <View 
                  key={row.level} 
                  style={[
                    styles.tableRow, 
                    index !== arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }
                  ]}
                >
                  <Text style={[styles.tableRowText, { color: colors.foreground, flex: 1.5, fontFamily: 'Inter_600SemiBold' }]}>{row.level}</Text>
                  <Text style={[styles.tableRowText, { color: colors.foreground, flex: 1, textAlign: 'center' }]}>{row.lemmas}</Text>
                  <Text style={[styles.tableRowText, { color: colors.primary, flex: 1, textAlign: 'right', fontFamily: 'Inter_600SemiBold' }]}>{row.hours}</Text>
                </View>
              ))}
            </View>

            <Text style={{ color: colors.mutedForeground, fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 18, marginTop: 16, textAlign: 'center' }}>
              * These figures are community-sourced benchmarks for comprehensible input. Individual results vary heavily based on language proximity and study intensity.
            </Text>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  headerRow: { position: 'relative', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  listsBtn: { position: 'absolute', right: 0, top: 4, zIndex: 10, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
  listsBtnText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  counterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingHorizontal: 4 },
  counterText: { fontFamily: 'Inter_500Medium', fontSize: 13 },
  flashcard: { borderRadius: 24, borderWidth: 1, padding: 20, minHeight: 380, justifyContent: 'space-between', marginBottom: 24 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rankBadge: { fontFamily: 'Inter_600SemiBold', fontSize: 14 },
  wordContainer: { alignItems: 'center', justifyContent: 'center', flex: 1, paddingVertical: 20 },
  mainWord: { fontFamily: 'Inter_700Bold', fontSize: 42, textAlign: 'center', marginBottom: 12 },
  translation: { fontFamily: 'Inter_500Medium', fontSize: 18, textAlign: 'center' },
  actionGrid: { gap: 10 },
  primaryActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 16 },
  actionText: { fontFamily: 'Inter_700Bold', fontSize: 15 },
  statsSection: { marginTop: 10 },
  statsCard: { borderRadius: 20, borderWidth: 1, padding: 16 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  statLabel: { fontFamily: 'Inter_500Medium', fontSize: 14 },
  statValue: { fontFamily: 'Inter_700Bold', fontSize: 16 },
  divider: { height: 1, width: '100%', marginVertical: 4 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 16, borderBottomWidth: 1 },
  modalTitle: { fontFamily: 'Inter_700Bold', fontSize: 20 },
  modalCloseBtn: { padding: 4 },
  tabRowContainer: { flexDirection: 'row', borderBottomWidth: 1, width: '100%' },
  tabBtn: { flex: 1, paddingVertical: 12, paddingHorizontal: 4, alignItems: 'center', justifyContent: 'center' },
  tabTitleText: { fontFamily: 'Inter_600SemiBold', fontSize: 12, textAlign: 'center', marginBottom: 2 },
  tabCountText: { fontFamily: 'Inter_400Regular', fontSize: 11, textAlign: 'center' },
  listItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1 },
  listItemWord: { fontFamily: 'Inter_600SemiBold', fontSize: 16, flex: 1 },
  listItemTrans: { fontFamily: 'Inter_400Regular', fontSize: 14, flex: 1, textAlign: 'right' },
  emptyStateText: { fontFamily: 'Inter_400Regular', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  customScrollbarTrack: { width: SCROLLBAR_TRACK_WIDTH, height: '100%', alignItems: 'center' },
  customScrollbarThumb: { width: SCROLLBAR_THUMB_WIDTH, height: SCROLLBAR_THUMB_HEIGHT, borderRadius: SCROLLBAR_THUMB_WIDTH / 2, alignItems: 'center', justifyContent: 'center', gap: 4 },
  scrollbarGripLine: { width: 6, height: 1.5, borderRadius: 1, opacity: 0.75 },
  // Feature: Added missing tableHeader styles to properly align the titles horizontally and vertically
  tableHeader: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 14, alignItems: 'center' },
  tableHeaderText: { fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  tableRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 14 },
  tableRowText: { fontFamily: 'Inter_500Medium', fontSize: 14 },
});
