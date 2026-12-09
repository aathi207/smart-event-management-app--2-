import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { Announcement, Submission, User } from '../shared/schema.js';
export type StoredUser = User & { passwordHash: string; salt: string };
export type Score = { id: string; judgeId: string; submissionId: string; innovation: number; execution: number; impact: number; strengths: string; improvements: string; comment: string; updatedAt: string };
export type Team = { id: string; name: string; members: string[]; skills: string[]; interests: string[] };
export type StoreData = { users: StoredUser[]; announcements: Announcement[]; submissions: Submission[]; scores: Score[]; teams: Team[]; judgingOpen: boolean; eventCode: string; audit: { id: string; action: string; at: string }[] };
const empty = (): StoreData => ({ users: [], announcements: [], submissions: [], scores: [], teams: [], judgingOpen: true, eventCode: 'GATHER26', audit: [] });
export class Repository {
  data: StoreData = empty();
  constructor(private readonly file = '.data/store.json') {}
  async load(): Promise<void> { try { this.data = JSON.parse(await readFile(this.file, 'utf8')) as StoreData; } catch { this.data = empty(); await this.save(); } }
  async save(): Promise<void> { await mkdir(dirname(this.file), { recursive: true }); const temp = `${this.file}.tmp`; await writeFile(temp, JSON.stringify(this.data, null, 2), { mode: 0o600 }); await rename(temp, this.file); }
  id(): string { return randomUUID(); }
}
