<div align="center">

<img src="./assets/hero.svg" width="100%" alt="Overview"/>

<a href="https://github.com/chilkotikartik/isro"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&duration=2600&pause=800&color=00FF9C&center=true&vCenter=true&width=780&height=42&lines=Overview%20%E2%80%94%20Next.js%20%C2%B7%20TypeScript%20%C2%B7%20Tailwind%20CSS%3BMission%20Decrypt%3A%20ISRO%20Codebreakers%20is%20an%20interactive%20cryptography%20and%20problem-solving%20compet...%3BClean%20Architecture%20%C2%B7%20Automated%20Setup%20%C2%B7%20Production%20Ready" alt="Overview animated summary"/></a>

<img src="https://img.shields.io/badge/Next.js-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="Next.js"/> <img src="https://img.shields.io/badge/TypeScript-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="TypeScript"/> <img src="https://img.shields.io/badge/Tailwind%20CSS-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="Tailwind CSS"/>

</div>

<img src="./assets/divider.svg" width="100%" alt=""/>

## Overview

**Mission Decrypt: ISRO Codebreakers** is an interactive cryptography and problem-solving competition platform. Participants go through an animated terminal initialization sequence, tackle timed mission rounds, crack the final password, and compete on real-time leaderboards — backed by a dedicated admin portal for monitoring participants, questions, and security events.

## Key Features

- **Mission Flow (`/mission/start`, `/mission/round/[id]`, `/mission/final-password`, `/mission/success`):** Multi-stage decryption rounds with countdown timer (`MissionCountdown`) and terminal audio cues.
- **Leaderboards & Inbox (`/leaderboard`, `/public-leaderboard`, `/inbox`):** Live participant standings and mission communications.
- **Admin Command Portal (`/admin/*`):** Manage questions, participants, analytics, activity logs, security alerts, notifications, and live leaderboard.
- **Mock Participants API (`server.js`):** Lightweight Express server exposing `/api/registered-participants`.

## Getting Started

### Frontend (Next.js)

```bash
pnpm install        # or npm install
pnpm dev            # http://localhost:3000
```

### Optional Mock API (`server.js`)

```bash
node server.js      # http://localhost:3000/api/registered-participants
```

## Project Structure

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

<div align="center">

<img src="./assets/divider.svg" width="100%" alt=""/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0A0E14,50:00B4FF,100:00FF9C&height=115&section=footer&text=OVERVIEW%20%C2%B7%20KARTIK%20CHILKOTI&fontSize=16&fontColor=E2E8F0&fontAlignY=70&animation=fadeIn" width="100%" alt="Footer"/>

</div>
