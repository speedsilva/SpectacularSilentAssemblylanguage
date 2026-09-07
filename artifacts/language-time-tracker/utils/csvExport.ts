import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';
import { ImportedLog, getActivityMetadata } from '@/context/TrackerContext';

const headers = [
  'activityId',
  'languageCode',
  'attributedDate',
  'duration',
  'startTime',
  'activityName',
  'nickname',
  'note',
];

function escapeCsv(value: string | number | undefined | null) {
  if (value === undefined || value === null) return '';
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function getExportActivityId(log: ImportedLog) {
  // If the log was created in the UI, grab the exact ID mapping
  if (log.activityTypes && log.activityMode) {
    return getActivityMetadata(log.activityTypes, log.activityMode).id;
  }
  // Fallback for older imported logs (pulls the "10102" out of "10102-2025-06-12")
  const parts = log.id.split('-');
  if (parts.length > 1 && /^\d+$/.test(parts[0])) return parts[0];

  return '70000';
}

export function logsToCsv(logs: ImportedLog[]) {
  const rows = logs.map((log) => [
    getExportActivityId(log),
    log.languageCode,
    log.attributedDate,
    log.durationMs,
    log.startTime,
    log.activityName,
    log.nickname,
    log.note,
  ]);

  return [headers, ...rows]
    .map((row) => row.map((value) => escapeCsv(value as string | number)).join(','))
    .join('\r\n');
}

export async function exportLogsAsSpreadsheet(logs: ImportedLog[]) {
  const csv = logsToCsv(logs);
  const filename = `language-time-tracker-${new Date().toISOString().slice(0, 10)}.csv`;

  if (Platform.OS === 'web') {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
    return;
  }

  if (!FileSystem.cacheDirectory) {
    Alert.alert('Export unavailable', 'This device does not have a temporary file location.');
    return;
  }

  if (!(await Sharing.isAvailableAsync())) {
    Alert.alert('Sharing unavailable', 'This device cannot share the spreadsheet file.');
    return;
  }

  const uri = `${FileSystem.cacheDirectory}${filename}`;
  await FileSystem.writeAsStringAsync(uri, csv, {
    encoding: FileSystem.EncodingType.UTF8,
  });
  await Sharing.shareAsync(uri, {
    dialogTitle: 'Export language time tracker',
    mimeType: 'text/csv',
    UTI: 'public.comma-separated-values-text',
  });
}