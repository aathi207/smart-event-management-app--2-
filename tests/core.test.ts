import { describe, expect, it } from 'vitest';
import { AnnouncementSchema, RegisterSchema, ScoreSchema } from '../shared/schema';
import { matchScore, rankSubmissions, weightedAverage } from '../shared/matching';
describe('shared validation', () => {
  it('accepts a valid participant registration', () => { expect(RegisterSchema.safeParse({ name: 'Avery Lane', email: 'avery@example.com', password: 'long-password' }).success).toBe(true); });
  it('rejects a weak password', () => { expect(RegisterSchema.safeParse({ name: 'Avery Lane', email: 'avery@example.com', password: '123' }).success).toBe(false); });
  it('rejects an invalid announcement category', () => { expect(AnnouncementSchema.safeParse({ title: 'Update', message: 'Room changed', category: 'secret' }).success).toBe(false); });
  it('rejects scores outside the rubric range', () => { expect(ScoreSchema.safeParse({ submissionId: 's1', innovation: 11, execution: 5, impact: 5, strengths: '', improvements: '', comment: '' }).success).toBe(false); });
});
describe('matching and ranking', () => {
  it('scores shared interests and complementary skills', () => { expect(matchScore({ skills: ['React'], interests: ['Climate'] }, { skills: ['Python'], interests: ['Climate'] })).toBeGreaterThan(0); });
  it('computes a weighted average with weights totaling 100', () => { expect(weightedAverage([{ value: 8, weight: 50 }, { value: 10, weight: 50 }])).toBe(9); });
  it('rejects rubric weights that do not total 100', () => { expect(() => weightedAverage([{ value: 8, weight: 20 }])).toThrow(); });
  it('uses project name as a deterministic tie-break', () => { expect(rankSubmissions([{ project: 'Zeta', score: 9 }, { project: 'Alpha', score: 9 }])[0]?.project).toBe('Alpha'); });
});
