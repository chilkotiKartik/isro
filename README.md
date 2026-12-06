<div align="center">

# 🚀 Mission Decrypt | ISRO Codebreakers

**Space-themed cryptography & multi-round coding challenge platform with live leaderboards, mission timer, and an admin control center.**

[![Next.js](https://img.shields.io/badge/Next.js-15.2-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-Mock_API-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=flat-square)](LICENSE)

</div>

---

## 📌 Overview

**Mission Decrypt: ISRO Codebreakers** is an interactive cryptography and problem-solving competition platform. Participants go through an animated terminal initialization sequence, tackle timed mission rounds, crack the final password, and compete on real-time leaderboards — backed by a dedicated admin portal for monitoring participants, questions, and security events.

## ✨ Key Features

- **Mission Flow (`/mission/start`, `/mission/round/[id]`, `/mission/final-password`, `/mission/success`):** Multi-stage decryption rounds with countdown timer (`MissionCountdown`) and terminal audio cues.
- **Leaderboards & Inbox (`/leaderboard`, `/public-leaderboard`, `/inbox`):** Live participant standings and mission communications.
- **Admin Command Portal (`/admin/*`):** Manage questions, participants, analytics, activity logs, security alerts, notifications, and live leaderboard.
- **Mock Participants API (`server.js`):** Lightweight Express server exposing `/api/registered-participants`.

## 🚀 Getting Started

### Frontend (Next.js)

```bash
pnpm install        # or npm install
pnpm dev            # http://localhost:3000
```

### Optional Mock API (`server.js`)

```bash
node server.js      # http://localhost:3000/api/registered-participants
```

## 📂 Project Structure

```text
.
├── app/            # Next.js pages (mission rounds, auth, leaderboard, admin console)
├── components/     # InitializingAnimation, MissionCountdown, SpaceBackground, ThemeSelector
├── data/           # Challenge and mission data
├── hooks/          # Custom React hooks
├── lib/            # Shared utilities
├── public/         # Sounds and static assets
└── server.js       # Express API for registered participants
```
