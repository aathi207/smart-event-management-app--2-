import { randomBytes, scryptSync } from 'node:crypto';
import { Repository } from './store.js';
const repo = new Repository();
await repo.load();
if (!repo.data.users.length) {
  const users = [
    { name: 'Alex Morgan', email: 'organizer@gatherly.dev', role: 'organizer' as const, password: process.env.DEMO_ORGANIZER_PASSWORD ?? 'organizer-demo-2026' },
    { name: 'Jordan Lee', email: 'judge@gatherly.dev', role: 'judge' as const, password: process.env.DEMO_JUDGE_PASSWORD ?? 'judge-demo-2026' },
    { name: 'Taylor Kim', email: 'participant@gatherly.dev', role: 'participant' as const, password: process.env.DEMO_PARTICIPANT_PASSWORD ?? 'participant-demo-2026' }
  ];
  for (const u of users) {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(u.password, salt, 64).toString('hex');
    repo.data.users.push({ id: repo.id(), name: u.name, email: u.email, role: u.role, checkedIn: u.role === 'participant', qrToken: randomBytes(24).toString('hex'), passwordHash: hash, salt });
  }
  repo.data.announcements = [
    { id: repo.id(), title: 'Doors open at 9:00 AM', message: 'Welcome! Check-in is available at the main entrance.', category: 'general', createdAt: new Date().toISOString() },
    { id: repo.id(), title: 'Workshop room update', message: 'The AI workshop has moved to Studio B.', category: 'venue', createdAt: new Date(Date.now() - 3600000).toISOString() },
    { id: repo.id(), title: 'Submission deadline', message: 'Project submissions close at 5:30 PM sharp.', category: 'critical', createdAt: new Date(Date.now() - 7200000).toISOString() }
  ];
  repo.data.submissions = [
    { id: 'sub-01', team: 'Neural Nomads', project: 'CivicLens', track: 'AI for Good', status: 'Submitted' },
    { id: 'sub-02', team: 'Byte Builders', project: 'GreenRoute', track: 'Sustainability', status: 'Submitted' },
    { id: 'sub-03', team: 'Pixel Pioneers', project: 'CareConnect', track: 'HealthTech', status: 'In review' }
  ];
  repo.data.teams = [{ id: 'team-01', name: 'Neural Nomads', members: ['Taylor Kim'], skills: ['React', 'AI'], interests: ['AI for Good'] }];
  await repo.save();
}
console.log('Demo accounts: organizer@gatherly.dev / organizer-demo-2026 | judge@gatherly.dev / judge-demo-2026 | participant@gatherly.dev / participant-demo-2026');
