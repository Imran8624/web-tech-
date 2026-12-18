# SignShift Delivery (`web-tech-`)

SignShift Delivery is an inclusive, barrier-free last-mile delivery platform designed to eliminate communication friction between Deaf, Hard-of-Hearing, and non-verbal delivery partners, customers, and restaurant/merchant staff.

## Key Features

- **Human Sign Interpreter (`Alex`)**:
  - Photorealistic human ASL/visual sign interpreter that performs complete hand gestures when commands are clicked or messages are typed across the **Home**, **Customer**, **Rider**, and **Merchant** portals.
  - Supports `HELLO`, `LEAVE AT DOOR`, `GATE CODE`, `FOOD PICKED UP`, `I AM OUTSIDE`, `TRAFFIC DELAY`, and `THANK YOU`, with adjustable playback pace (`0.5x`, `1x`, `1.5x`), replay, and reduced-motion high-visibility card fallback.
- **Multi-Role Portals**:
  - **Rider Dashboard**: Live GPS tracker, human sign interpreter, 1-tap quick-sign replies, earnings & payout tools, and nearby rider order transfer.
  - **Customer Tracker**: Real-time delivery milestones, interactive sign mirror, voice/text messaging, and tip/rating controls.
  - **Merchant Portal**: Kitchen ticket management, instant visual handoff alerts, and a **Kitchen-to-Rider Sign Bridge**.
  - **Admin Hub**: Fleet telemetry, user management, and operational overview.
- **Accessibility & Display Studio**:
  - Continuous font scaling (`80%` – `200%`), reading-ease font families (`Standard`, `Lexend`, `Dyslexia Assist`), 7 specialized vision themes (including High-Contrast Neon, Solar Light, Tritanopia, Protanopia, OLED Midnight, and Amber Night), per-sector color customization, sensory flash/haptic/voice alerts, and multi-language translation.
- **Phone & Desktop Compatible (PWA Ready)**:
  - Full-width responsive desktop layout (`max-w-[1920px]`) paired with a native-style mobile bottom navigation bar and `manifest.json` support for installing on Android, iOS, and Desktop.

## Tech Stack

- **Frontend**: React 18, Vite 6
- **Styling & Icons**: Tailwind CSS, Lucide React, Canvas Confetti
- **State**: React Context API (`AppContext`)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Demo Portal Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Customer** | `user@example.com` | `user123` |
| **Rider** | `alex.rivera@signshift.io` | `rider123` |
| **Merchant** | `merchant@signshift.io` | `merchant123` |
| **Admin** | `admin@signshift.io` | `admin123` |
