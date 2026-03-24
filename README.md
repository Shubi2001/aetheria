# Chronicles of Aetheria

An immersive, cinematic storytelling platform built with **React**, **Express**, **Prisma**, and **GSAP**.

## Features

- **Narrative Scroll Experience**: A seamless journey through the world of Aetheria.
- **Cinematic Hero**: Animated title reveal with typewriter effect and parallax background.
- **Horizontal Chapter Scroll**: Explore story chapters with smooth horizontal navigation.
- **Interactive Character Gallery**: Flip cards to reveal character bios and lore.
- **Dynamic Timeline**: A vertical scroll-driven history with SVG path drawing animations.
- **Quote Wall**: Scroll-triggered reveals of pull-quotes from the chronicles.
- **Immersive Scene**: Multi-layered parallax section for deep atmospheric storytelling.
- **Full-Stack Architecture**: Express API backend with Prisma ORM and SQLite database.
- **Responsive Design**: Mobile-first layout with Tailwind CSS v4.

## Tech Stack

- **Frontend**: React 19, Tailwind CSS v4, GSAP (GreenSock), Lucide React, Motion.
- **Backend**: Node.js, Express, Prisma ORM.
- **Database**: SQLite (dev.db).
- **Animations**: GSAP ScrollTrigger, TextPlugin, and custom CSS animations.

## Setup and Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Initialize Database**:
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Admin Credentials

- **Email**: `admin@chronicles.com`
- **Password**: `admin123`

## License

SPDX-License-Identifier: Apache-2.0
