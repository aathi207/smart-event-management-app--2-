import { z } from 'zod';
export const RoleSchema = z.enum(['participant', 'judge', 'organizer']);
export const RegisterSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.email().max(160), password: z.string().min(8).max(100) });
export const LoginSchema = z.object({ email: z.email(), password: z.string().min(8).max(100) });
export const CheckinSchema = z.object({ code: z.string().trim().min(4).max(120) });
export const AnnouncementSchema = z.object({ title: z.string().trim().min(3).max(100), message: z.string().trim().min(3).max(500), category: z.enum(['general', 'schedule', 'venue', 'critical']) });
export const ScoreSchema = z.object({ submissionId: z.string(), innovation: z.number().min(0).max(10), execution: z.number().min(0).max(10), impact: z.number().min(0).max(10), strengths: z.string().max(500), improvements: z.string().max(500), comment: z.string().max(500) });
export type Role = z.infer<typeof RoleSchema>;
export type User = { id: string; name: string; email: string; role: Role; checkedIn: boolean; qrToken: string };
export type Announcement = { id: string; title: string; message: string; category: 'general' | 'schedule' | 'venue' | 'critical'; createdAt: string };
export type Submission = { id: string; team: string; project: string; track: string; status: string };

export const TeamSchema = z.object({ name: z.string().trim().min(2).max(60), skills: z.array(z.string().trim().min(1).max(40)).max(12), interests: z.array(z.string().trim().min(1).max(40)).max(12) });
export const RoleGrantSchema = z.object({ userId: z.string().uuid(), role: z.enum(['judge', 'organizer', 'participant']) });
