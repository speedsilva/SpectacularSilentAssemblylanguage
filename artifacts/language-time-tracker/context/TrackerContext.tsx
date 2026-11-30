import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { importedLogs, ImportedLog } from '@/data/importedLogs';
import { activityColors } from '@/constants/colors';

export type { ImportedLog };

export type ActivityType = keyof typeof activityColors;
export type ActivityMode = 'Active' | 'Freeflow' | 'Passive' | 'Sentence Mining';

export interface NewLogInput {
  languageCode: string;
  activityTypes: ActivityType[];
  activityMode: ActivityMode;
  activityName: string;
  nickname: string;
  attributedDate: string;
  durationMinutes: number;
  note?: string;
}

interface TrackerContextValue {
  allLogs: ImportedLog[];
  logs: ImportedLog[];
  languageFilter: string[];
  toggleLanguageFilter: (code: string) => void;
  isLoading: boolean;
  addLog: (input: NewLogInput) => void;
  updateLog: (id: string, input: NewLogInput) => void;
  removeLog: (id: string) => void;
  importLogs: (csvString: string) => void;
  clearAllLogs: () => void;
}

const STORAGE_KEY = 'language-time-tracker-logs-v1';
const TrackerContext = createContext<TrackerContextValue | null>(null);

export const languageNames: Record<string, string> = {
  pt: 'Portuguese',
  es: 'Spanish',
  fr: 'French',
  yue: 'Cantonese',
  en: 'English',
  de: 'German',
  it: 'Italian',
  ja: 'Japanese',
  zh: 'Chinese',
  ko: 'Korean',
  nl: 'Dutch',
  other: 'Other',
};

export const languageColors: Record<string, string> = {
  pt: '#1C9A72',
  es: '#E2A62B',
  fr: '#8765D8',
  yue: '#E25B2B',
  en: '#4A8FE7',
  de: '#F56B5D',
  it: '#D46192',
  ja: '#2FA789',
  zh: '#DE765A',
  ko: '#6887D6',
  nl: '#C98742',
  other: '#788493',
};

export function getLanguageName(code: string) {
  return languageNames[code] ?? code.toUpperCase();
}

export function getLanguageColor(code: string) {
  return languageColors[code] ?? languageColors.other;
}

// Flag stripe colors for activity side bars
export function getFlagStripes(code: string): string[] {
  switch (code.toLowerCase()) {
    case 'pt': return ['#00662B', '#FF0000']; // Portuguese: Green / Red
    case 'es': return ['#AA151B', '#F1BF00', '#AA151B']; // Spanish: Red / Yellow / Red
    case 'fr': return ['#002395', '#FFFFFF', '#ED2939']; // French: Blue / White / Red
    case 'de': return ['#000000', '#DD0000', '#FFCE00']; // German: Black / Red / Yellow
    case 'it': return ['#009246', '#FFFFFF', '#CE2B37']; // Italian: Green / White / Red
    case 'nl': return ['#AE1C28', '#FFFFFF', '#21468B']; // Dutch: Red / White / Blue
    case 'yue':
    case 'zh': return ['#DE2910', '#FFDE00', '#DE2910']; // Chinese/Cantonese: Red / Yellow / Red
    case 'ja': return ['#FFFFFF', '#BC002D', '#FFFFFF']; // Japanese: White / Red / White
    case 'ko': return ['#FFFFFF', '#CD2E3A', '#0047A0', '#FFFFFF']; // Korean
    case 'en': return ['#00247D', '#FFFFFF', '#CF142B']; // English: Blue / White / Red
    default: return [getLanguageColor(code)];
  }
}

export function getActivityType(activityName: string): ActivityType {
  const name = activityName.toLowerCase();
  if (name.includes('read') || name.includes('film')) return 'Reading';
  if (name.includes('listen') || name.includes('audio') || name.includes('podcast') || name.includes('video')) return 'Listening';
  if (name.includes('speak') || name.includes('conversation') || name.includes('talk') || name.includes('chat')) return 'Speaking';
  if (name.includes('vocab') || name.includes('word') || name.includes('anki') || name.includes('flash')) return 'Vocabulary';
  if (name.includes('grammar')) return 'Grammar';
  if (name.includes('writ')) return 'Writing';
  return 'Practice';
}

export function getActivityMetadata(types: ActivityType[], mode: ActivityMode): { id: string; name: string } {
  const hasReading = types.includes('Reading');
  const hasListening = types.includes('Listening');
  const hasSpeaking = types.includes('Speaking');
  const hasWriting = types.includes('Writing');
  const hasVocab = types.includes('Vocabulary');
  const hasGrammar = types.includes('Grammar');
  const hasPractice = types.includes('Practice' as any);

  if (hasReading && hasListening) {
    if (mode === 'Active') return { id: '10101', name: 'Interactive Reading w/ Audio' };
    if (mode === 'Freeflow') return { id: '10102', name: 'Freeflow Reading w/ Audio' };
    if (mode === 'Sentence Mining') return { id: '10103', name: 'Sentence Mining (Read+Listen)' };
  } else if (hasReading && hasPractice) {
    return { id: '20105', name: 'Uncorrected Reading Aloud' };
  } else if (hasReading) {
    if (mode === 'Active') return { id: '20101', name: 'Interactive Reading' };
    if (mode === 'Freeflow') return { id: '20103', name: 'Freeflow Reading' };
    if (mode === 'Sentence Mining') return { id: '20104', name: 'Sentence Mining (While Reading)' };
  } else if (hasListening) {
    if (mode === 'Freeflow') return { id: '30104', name: 'Freeflow Listening' };
    if (mode === 'Passive') return { id: '30105', name: 'Low-Attention Listening' };
    if (mode === 'Active') return { id: '30106', name: 'Intensive Listening' };
  } else if (hasWriting) {
    if (mode === 'Freeflow') return { id: '40103', name: 'Unassisted writing' };
  } else if (hasSpeaking && hasPractice) {
    return { id: '50103', name: 'Speaking alone' };
  } else if (hasSpeaking) {
    if (mode === 'Freeflow') return { id: '50102', name: 'Speaking with partner' };
    if (mode === 'Active') return { id: '50202', name: 'Shadowing' };
  } else if (hasVocab) {
    if (mode === 'Freeflow') return { id: '60202', name: 'Vocab Study' };
  } else if (hasGrammar) {
    if (mode === 'Freeflow') return { id: '60203', name: 'Grammar Study' };
    if (mode === 'Active') return { id: '60207', name: 'Test Prep' };
  }

  return { id: '70000', name: 'Other' };
}

export function reverseActivityId(idString: string): { types: ActivityType[]; mode: ActivityMode; name: string } {
  const id = idString.split('-')[0];
  switch (id) {
    case '10101': return { types: ['Reading', 'Listening'], mode: 'Active', name: 'Interactive Reading w/ Audio' };
    case '10102': return { types: ['Reading', 'Listening'], mode: 'Freeflow', name: 'Freeflow Reading w/ Audio' };
    case '10103': return { types: ['Reading', 'Listening'], mode: 'Sentence Mining', name: 'Sentence Mining (Read+Listen)' };
    case '20101': return { types: ['Reading'], mode: 'Active', name: 'Interactive Reading' };
    case '20103': return { types: ['Reading'], mode: 'Freeflow', name: 'Freeflow Reading' };
    case '20104': return { types: ['Reading'], mode: 'Sentence Mining', name: 'Sentence Mining (While Reading)' };
    case '20105': return { types: ['Reading', 'Practice'], mode: 'Freeflow', name: 'Uncorrected Reading Aloud' };
    case '30104': return { types: ['Listening'], mode: 'Freeflow', name: 'Freeflow Listening' };
    case '30105': return { types: ['Listening'], mode: 'Passive', name: 'Low-Attention Listening' };
    case '30106': return { types: ['Listening'], mode: 'Active', name: 'Intensive Listening' };
    case '40103': return { types: ['Writing'], mode: 'Freeflow', name: 'Unassisted writing' };
    case '50102': return { types: ['Speaking'], mode: 'Freeflow', name: 'Speaking with partner' };
    case '50103': return { types: ['Speaking', 'Practice'], mode: 'Freeflow', name: 'Speaking alone' };
    case '50202': return { types: ['Speaking'], mode: 'Active', name: 'Shadowing' };
    case '60202': return { types: ['Vocabulary'], mode: 'Freeflow', name: 'Vocab Study' };
    case '60203': return { types: ['Grammar'], mode: 'Freeflow', name: 'Grammar Study' };
    case '60207': return { types: ['Grammar'], mode: 'Active', name: 'Test Prep' };
    case '70000': return { types: ['Practice'], mode: 'Freeflow', name: 'Other' };
    default: return { types: ['Practice'], mode: 'Freeflow', name: 'Imported Activity' };
  }
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getWeekStart(dateInput: Date | string) {
  const date = typeof dateInput === 'string' ? new Date(`${dateInput.slice(0, 10)}T12:00:00`) : new Date(dateInput);
  const day = date.getDay();
  const distanceFromMonday = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + distanceFromMonday);
  return toDateKey(date);
}

export function formatDuration(durationMs: number) {
  const minutes = Math.max(0, Math.round(durationMs / 60000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function formatCompactDuration(durationMs: number) {
  const minutes = Math.max(0, Math.round(durationMs / 60000));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function formatLogDate(dateKey: string) {
  const date = new Date(`${dateKey.slice(0, 10)}T12:00:00`);
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatWeekRange(weekStart: string) {
  const start = new Date(`${weekStart}T12:00:00`);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const formatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
  return `${formatter.format(start)} â€“ ${formatter.format(end)}`;
}

export function formatClock(time: string) {
  if (!time) return '';
  const date = time.includes('T') ? new Date(time) : null;
  if (date && !Number.isNaN(date.getTime())) {
    return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }
  return time.slice(0, 5);
}

export function TrackerProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<ImportedLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [languageFilter, setLanguageFilter] = useState<string[]>(['pt']);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!mounted) return;
        if (stored) {
          try {
            const parsed = JSON.parse(stored) as ImportedLog[];
            setLogs(Array.isArray(parsed) ? parsed : importedLogs);
          } catch {
            setLogs(importedLogs);
          }
        } else {
          setLogs(importedLogs);
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (mounted) {
          setLogs(importedLogs);
          setIsLoading(false);
        }
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(logs)).catch(() => undefined);
    }
  }, [isLoading, logs]);

  const toggleLanguageFilter = useCallback((code: string) => {
    setLanguageFilter((current) => 
      current.includes(code) ? current.filter(c => c !== code) : [...current, code]
    );
  }, []);

  const addLog = useCallback((input: NewLogInput) => {
    const now = new Date();
    const todayKey = toDateKey(now);
    let start: Date;
    if (input.attributedDate === todayKey) {
      start = new Date(now.getTime() - input.durationMinutes * 60000);
    } else {
      start = new Date(`${input.attributedDate}T00:00:00`);
      if (isNaN(start.getTime())) start = new Date(now.getTime() - input.durationMinutes * 60000);
    }

    const meta = getActivityMetadata(input.activityTypes, input.activityMode);

    const newLog: ImportedLog = {
      id: `${meta.id}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      languageCode: input.languageCode,
      attributedDate: input.attributedDate || todayKey,
      durationMs: Math.round(input.durationMinutes * 60000),
      startTime: start.toISOString(),
      activityName: meta.name,
      nickname: input.nickname?.trim() || '',
      note: input.note?.trim() ?? '',
      activityTypes: input.activityTypes,
      activityMode: input.activityMode,
    };
    setLogs((current) => [newLog, ...current]);
  }, []);

  const updateLog = useCallback((id: string, input: NewLogInput) => {
    setLogs((current) =>
      current.map((log) => {
        if (log.id !== id) return log;
        let newStartTime = log.startTime;
        if (input.attributedDate !== log.attributedDate) {
          const start = new Date(`${input.attributedDate}T00:00:00`);
          if (!isNaN(start.getTime())) newStartTime = start.toISOString();
        }

        const meta = getActivityMetadata(input.activityTypes, input.activityMode);

        return {
          ...log,
          id: `${meta.id}-${id.split('-').slice(1).join('-')}`,
          languageCode: input.languageCode,
          attributedDate: input.attributedDate,
          durationMs: Math.round(input.durationMinutes * 60000),
          startTime: newStartTime,
          activityName: meta.name,
          nickname: input.nickname?.trim() || '',
          note: input.note?.trim() ?? '',
          activityTypes: input.activityTypes,
          activityMode: input.activityMode,
        };
      }),
    );
  }, []);

  const removeLog = useCallback((id: string) => {
    setLogs((current) => current.filter((log) => log.id !== id));
  }, []);

  const importLogs = useCallback((csvString: string) => {
    const parseCSV = (str: string) => {
      const arr: string[][] = [];
      let quote = false;
      let col, c;
      for (let row = col = c = 0; c < str.length; c++) {
        let cc = str[c], nc = str[c+1];
        arr[row] = arr[row] || [];
        arr[row][col] = arr[row][col] || '';
        if (cc == '"' && quote && nc == '"') { arr[row][col] += cc; ++c; continue; }
        if (cc == '"') { quote = !quote; continue; }
        if (cc == ',' && !quote) { ++col; continue; }
        if (cc == '\r' && nc == '\n' && !quote) { ++row; col = 0; ++c; continue; }
        if (cc == '\n' && !quote) { ++row; col = 0; continue; }
        if (cc == '\r' && !quote) { ++row; col = 0; continue; }
        arr[row][col] += cc;
      }
      return arr;
    };

    const rows = parseCSV(csvString.trim());
    if (rows.length <= 1) return;

    const newLogs: ImportedLog[] = [];
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i];
      if (cols.length >= 8) {
        const durationMs = Number(cols[3]);
        const reverseMeta = reverseActivityId(cols[0] || '');

        newLogs.push({
          id: `${cols[0] || 'imported'}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}-${i}`,
          languageCode: cols[1] || 'pt',
          attributedDate: cols[2] || toDateKey(new Date()),
          durationMs: isNaN(durationMs) ? 0 : durationMs,
          startTime: cols[4] || new Date().toISOString(),
          activityName: cols[5] || reverseMeta.name,
          nickname: cols[6] || '',
          note: cols[7] || '',
          activityTypes: reverseMeta.types,
          activityMode: reverseMeta.mode,
        });
      }
    }

    if (newLogs.length > 0) {
      setLogs((current) => [...newLogs, ...current]);
    }
  }, []);

  const clearAllLogs = useCallback(() => {
    setLogs([]);
  }, []);

  const filteredLogs = useMemo(() => {
    if (languageFilter.length === 0) return logs;
    return logs.filter((log) => languageFilter.includes(log.languageCode));
  }, [logs, languageFilter]);

  const value = useMemo(
    () => ({ 
      allLogs: logs,
      logs: filteredLogs,
      languageFilter,
      toggleLanguageFilter,
      isLoading, 
      addLog, 
      updateLog, 
      removeLog, 
      importLogs, 
      clearAllLogs 
    }),
    [logs, filteredLogs, languageFilter, toggleLanguageFilter, isLoading, addLog, updateLog, removeLog, importLogs, clearAllLogs],
  );

  return <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>;
}

export function useTracker() {
  const context = useContext(TrackerContext);
  if (!context) throw new Error('useTracker must be used within TrackerProvider');
  return context;
}