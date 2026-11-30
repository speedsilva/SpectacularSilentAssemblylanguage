// lib/activities.ts

export interface Activity {
  id: string;
  name: string;
  exercises: any[];
  dateCompleted?: string;
  duration?: number;
  [key: string]: any;
}

// Clones an existing activity into a new template without historical fields
export function createActivityTemplate(sourceActivity: Activity) {
  // Omit instance-specific fields
  const { id, dateCompleted, duration, ...templateData } = sourceActivity;

  return {
    ...JSON.parse(JSON.stringify(templateData)),
    isTemplate: true, // Marker for temporary session state
  };
}