import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { LogForm } from '@/components/LogForm';
import { useTracker } from '@/context/TrackerContext';

export default function AddLogScreen() {
  const { addLog } = useTracker();
  const params = useLocalSearchParams();

  // Reconstruct the duplicated log if params exist to use as a baseline template
  const initialLog = params.duplicateLanguage ? {
    languageCode: params.duplicateLanguage as string,
    activityName: params.duplicateName as string,
    nickname: params.duplicateNickname as string,
    note: params.duplicateNote as string,
    activityTypes: params.duplicateTypes ? JSON.parse(params.duplicateTypes as string) : [],
    activityMode: params.duplicateMode as any,
    durationMs: params.duplicateDurationMinutes ? Number(params.duplicateDurationMinutes) * 60000 : 0,
  } : undefined;

  return <LogForm onSave={addLog} initialLog={initialLog as any} />;
}