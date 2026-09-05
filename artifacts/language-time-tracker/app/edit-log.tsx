import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { LogForm } from '@/components/LogForm';
import { LoadingState } from '@/components/TrackerUI';
import { useTracker } from '@/context/TrackerContext';

export default function EditLogScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { logs, isLoading, updateLog } = useTracker();
  const log = logs.find((item) => item.id === id);

  if (isLoading) return <LoadingState />;
  if (!log) return null;

  return <LogForm initialLog={log} onSave={(input) => updateLog(log.id, input)} editing />;
}