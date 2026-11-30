import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import your lists
import masterList from '@/assets/data/CLEANEDFINISHED_LEMMAS.json';
import nonWordsLogData from '@/assets/data/manual_non_word_log.json';
import knownWordsLogData from '@/assets/data/manual_saved_log.json';
import unknownWordsLogData from '@/assets/data/manual_unknown_log.json';
import translationsData from '@/assets/data/translated_lemmas.json';

const STORAGE_KEY = 'vocabSortingProgress';

interface HistoryItem {
  word: string;
  status: 'known' | 'unknown' | 'non_word';
}

interface VocabContextType {
  masterList: string[];
  nonWordsList: string[];
  knownWordsList: string[];
  unknownWordsList: string[];
  pendingWords: string[];
  favorites: string[];

  currentWord: string | null;
  knownCount: number;
  totalWords: number;
  reviewedCount: number;
  remainingCount: number;

  markWord: (word: string, status: 'known' | 'unknown' | 'non_word') => void;
  toggleFavorite: (word: string) => void;
  isFavorite: (word: string) => boolean;
  getTranslation: (word: string) => string;

  undoAction: () => void;
  canUndo: boolean;
}

const VocabContext = createContext<VocabContextType | undefined>(undefined);

export function VocabProvider({ children }: { children: ReactNode }) {
  const [nonWordsList, setNonWordsList] = useState<string[]>(nonWordsLogData);
  const [knownWordsList, setKnownWordsList] = useState<string[]>(knownWordsLogData);
  const [unknownWordsList, setUnknownWordsList] = useState<string[]>(unknownWordsLogData);
  const [pendingWords, setPendingWords] = useState<string[]>([]);

  const [currentWord, setCurrentWord] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [actionHistory, setActionHistory] = useState<HistoryItem[]>([]);

  // Refs keep the latest lists immediately available for synchronous AsyncStorage saves on click
  const nonWordsRef = useRef<string[]>(nonWordsLogData);
  const knownWordsRef = useRef<string[]>(knownWordsLogData);
  const unknownWordsRef = useRef<string[]>(unknownWordsLogData);
  const favoritesRef = useRef<string[]>([]);

  const knownCount = knownWordsList.length;
  const totalWords = masterList.length;
  const remainingCount = pendingWords.length;
  const reviewedCount = totalWords - remainingCount;

  // Typecast the imported JSON to a dictionary for safe lookups
  const translations = translationsData as Record<string, string>;

  const persistProgress = async (
    nextKnown: string[],
    nextUnknown: string[],
    nextNonWords: string[],
    nextFavorites: string[]
  ) => {
    try {
      const progressData = JSON.stringify({
        knownWordsList: nextKnown,
        unknownWordsList: nextUnknown,
        nonWordsList: nextNonWords,
        favorites: nextFavorites,
      });
      await AsyncStorage.setItem(STORAGE_KEY, progressData);
    } catch (error) {
      console.error('Failed to save vocab progress:', error);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadSavedProgress = async () => {
      let activeKnown = knownWordsLogData;
      let activeUnknown = unknownWordsLogData;
      let activeNonWords = nonWordsLogData;
      let activeFavorites: string[] = [];

      try {
        const savedRaw = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedRaw) {
          const parsed = JSON.parse(savedRaw);
          if (Array.isArray(parsed.knownWordsList)) activeKnown = parsed.knownWordsList;
          if (Array.isArray(parsed.unknownWordsList)) activeUnknown = parsed.unknownWordsList;
          if (Array.isArray(parsed.nonWordsList)) activeNonWords = parsed.nonWordsList;
          if (Array.isArray(parsed.favorites)) activeFavorites = parsed.favorites;
        }
      } catch (error) {
        console.error('Failed to load vocab progress:', error);
      }

      if (!isMounted) return;

      knownWordsRef.current = activeKnown;
      unknownWordsRef.current = activeUnknown;
      nonWordsRef.current = activeNonWords;
      favoritesRef.current = activeFavorites;

      setKnownWordsList(activeKnown);
      setUnknownWordsList(activeUnknown);
      setNonWordsList(activeNonWords);
      setFavorites(activeFavorites);

      const nonWordsSet = new Set(activeNonWords);
      const knownWordsSet = new Set(activeKnown);
      const unknownWordsSet = new Set(activeUnknown);

      const wordsLeftToReview = masterList.filter(
        (word) =>
          !nonWordsSet.has(word) &&
          !knownWordsSet.has(word) &&
          !unknownWordsSet.has(word)
      );

      setPendingWords(wordsLeftToReview);
      setCurrentWord(wordsLeftToReview.length > 0 ? wordsLeftToReview[0] : null);
    };

    loadSavedProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  const getTranslation = (word: string) => {
    return translations[word] || "Translation not available";
  };

  const markWord = (word: string, status: 'known' | 'unknown' | 'non_word') => {
    setActionHistory(prev => [...prev, { word, status }]);

    let nextKnown = knownWordsRef.current;
    let nextUnknown = unknownWordsRef.current;
    let nextNonWords = nonWordsRef.current;

    if (status === 'known') {
      nextKnown = nextKnown.includes(word) ? nextKnown : [...nextKnown, word];
      knownWordsRef.current = nextKnown;
      setKnownWordsList(nextKnown);
    } else if (status === 'unknown') {
      nextUnknown = nextUnknown.includes(word) ? nextUnknown : [...nextUnknown, word];
      unknownWordsRef.current = nextUnknown;
      setUnknownWordsList(nextUnknown);
    } else if (status === 'non_word') {
      nextNonWords = nextNonWords.includes(word) ? nextNonWords : [...nextNonWords, word];
      nonWordsRef.current = nextNonWords;
      setNonWordsList(nextNonWords);
    }

    // Immediately save progress when the word is clicked into its category
    persistProgress(nextKnown, nextUnknown, nextNonWords, favoritesRef.current);

    setPendingWords((prev) => {
      const nextPending = prev.filter(w => w !== word);
      setCurrentWord(nextPending.length > 0 ? nextPending[0] : null);
      return nextPending;
    });
  };

  const undoAction = () => {
    if (actionHistory.length === 0) return;

    const historyCopy = [...actionHistory];
    const lastAction = historyCopy.pop();

    if (!lastAction) return;

    let nextKnown = knownWordsRef.current;
    let nextUnknown = unknownWordsRef.current;
    let nextNonWords = nonWordsRef.current;

    if (lastAction.status === 'known') {
      nextKnown = nextKnown.filter(w => w !== lastAction.word);
      knownWordsRef.current = nextKnown;
      setKnownWordsList(nextKnown);
    } else if (lastAction.status === 'unknown') {
      nextUnknown = nextUnknown.filter(w => w !== lastAction.word);
      unknownWordsRef.current = nextUnknown;
      setUnknownWordsList(nextUnknown);
    } else if (lastAction.status === 'non_word') {
      nextNonWords = nextNonWords.filter(w => w !== lastAction.word);
      nonWordsRef.current = nextNonWords;
      setNonWordsList(nextNonWords);
    }

    persistProgress(nextKnown, nextUnknown, nextNonWords, favoritesRef.current);

    setPendingWords(prev => {
      const newPending = [lastAction.word, ...prev];
      setCurrentWord(newPending[0]);
      return newPending;
    });

    setActionHistory(historyCopy);
  };

  const toggleFavorite = (word: string) => {
    const nextFavorites = favoritesRef.current.includes(word)
      ? favoritesRef.current.filter(w => w !== word)
      : [...favoritesRef.current, word];

    favoritesRef.current = nextFavorites;
    setFavorites(nextFavorites);
    persistProgress(
      knownWordsRef.current,
      unknownWordsRef.current,
      nonWordsRef.current,
      nextFavorites
    );
  };

  const isFavorite = (word: string) => favorites.includes(word);

  return (
    <VocabContext.Provider value={{ 
      masterList, nonWordsList, knownWordsList, unknownWordsList, pendingWords, favorites,
      currentWord, knownCount, totalWords, reviewedCount, remainingCount,
      markWord, toggleFavorite, isFavorite, getTranslation,
      undoAction, canUndo: actionHistory.length > 0
    }}>
      {children}
    </VocabContext.Provider>
  );
}

export function useVocab() {
  const context = useContext(VocabContext);
  if (context === undefined) throw new Error('useVocab must be used within a VocabProvider');
  return context;
}
