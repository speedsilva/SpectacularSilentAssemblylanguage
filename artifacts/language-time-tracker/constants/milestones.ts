export const portugueseMilestones = [
  { hours: 100, level: 'A1', label: 'Breakthrough' },
  { hours: 200, level: 'A2', label: 'Waystage' },
  { hours: 400, level: 'B1', label: 'Threshold' },
  { hours: 600, level: 'B2', label: 'Vantage' },
  { hours: 800, level: 'C1', label: 'Advanced' },
  { hours: 1000, level: 'C2', label: 'Mastery' },
] as const;

export function getPortugueseMilestone(hours: number) {
  return portugueseMilestones.find((milestone) => milestone.hours === hours);
}