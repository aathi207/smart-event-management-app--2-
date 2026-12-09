# Architecture and UX flows

## System architecture

```mermaid
flowchart LR
  Browser[React + Vite client] -->|JSON / cookie| API[Express API]
  Browser <-->|Server-Sent Events| API
  API --> Zod[Zod validation + role guards]
  API --> Domain[Event domain services]
  Domain --> Repo[Repository interface]
  Repo --> Store[In-memory store]
  Repo --> JSON[Atomic JSON snapshot]
```

## Participant flow

```mermaid
flowchart TD
  A[Create participant account] --> B[Profile and interests]
  B --> C[Discover teams]
  C --> D[Join or create team]
  D --> E[Submit project]
  E --> F[View QR pass and check-in]
  F --> G[Announcements and leaderboard]
```

Wireframe:

```text
┌ Gatherly ─ Participant ─────────────────────────────┐
│ Overview | My pass | Find a team | Updates | Ranks  │
│ Good morning, Taylor                                 │
│ [My QR pass] [Team suggestions] [Event updates]     │
│ [Live leaderboard]                                   │
└──────────────────────────────────────────────────────┘
```

## Judge flow

```mermaid
flowchart TD
  A[Sign in as judge] --> B[Assigned submissions]
  B --> C[Open project]
  C --> D[Score rubric criteria]
  D --> E[Structured feedback]
  E --> F[Submit or edit score while open]
```

Wireframe:

```text
┌ Gatherly ─ Judge ────────────────────────────────────┐
│ Overview | Judging | Leaderboard | Announcements    │
│ Project queue           │ Rubric and feedback        │
│ • CivicLens             │ Innovation   [0────8──10]  │
│ • GreenRoute            │ Execution    [0────7──10]  │
│ • CareConnect           │ Impact       [0────9──10]  │
│                         │ Strengths / Improvements  │
│                         │ [Submit score]             │
└──────────────────────────────────────────────────────┘
```

## Organizer flow

```mermaid
flowchart TD
  A[Organizer sign in] --> B[Monitor overview analytics]
  B --> C[Scan or enter attendee code]
  B --> D[Publish live announcement]
  B --> E[Manage rubric and judges]
  E --> F[Open or close judging]
  F --> G[Monitor leaderboard]
```

Wireframe:

```text
┌ Gatherly ─ Organizer ────────────────────────────────┐
│ Overview | Check-in | Announcements | Teams | Judging│
│ [Registered] [Checked in] [Teams] [Submissions]      │
│ [Attendance pulse]       [Live leaderboard]         │
│ [Check-in console]       [Broadcast center]          │
└──────────────────────────────────────────────────────┘
```

## Persistence and live updates

The repository loads a JSON snapshot into memory and writes updates to a temporary file before rename. Authenticated clients open one EventSource connection; the server sends named, small event payloads and heartbeats, then removes disconnected responses.
