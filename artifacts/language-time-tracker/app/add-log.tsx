import React from 'react';
import { LogForm } from '@/components/LogForm';
import { useTracker } from '@/context/TrackerContext';

export default function AddLogScreen() {
  const { addLog } = useTracker();
  return <LogForm onSave={addLog} />;
}