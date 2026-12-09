export type MatchProfile = { skills: string[]; interests: string[]; role?: string };
export function matchScore(a: MatchProfile, b: MatchProfile): number {
  const shared = a.interests.filter(x => b.interests.some(y => y.toLowerCase() === x.toLowerCase())).length;
  const complementary = a.skills.filter(x => !b.skills.some(y => y.toLowerCase() === x.toLowerCase())).length;
  const total = Math.max(1, a.interests.length + b.interests.length + a.skills.length);
  return Math.min(100, Math.round((shared * 18 + complementary * 5 + (a.role && b.role && a.role !== b.role ? 10 : 0)) / total * 10));
}
export function weightedAverage(scores: { value: number; weight: number }[]): number {
  const total = scores.reduce((sum, item) => sum + item.weight, 0);
  if (total !== 100) throw new Error('Rubric weights must total 100');
  return scores.reduce((sum, item) => sum + item.value * item.weight, 0) / 100;
}
export function rankSubmissions<T extends { score: number; project: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.score - a.score || a.project.localeCompare(b.project));
}
