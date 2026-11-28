# PROJECT: BLACKOUT

A cooperative survival-horror game prototype. The first milestone is a browser-playable vertical slice: explore a derelict research facility, restore emergency power, avoid the entity, and reach extraction.

## Current milestone
- Web-first 3D prototype
- First-person exploration and flashlight
- Objective-based facility escape loop
- Mobile-friendly controls planned alongside keyboard/mouse
- Multiplayer architecture is a later milestone; this first slice validates the core game loop before networking is added

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack
- Next.js + React + TypeScript
- Three.js via React Three Fiber
- Drei for camera controls

## Roadmap
1. Playable single-player vertical slice
2. Audio, atmosphere, enemy behaviours and polish
3. Online co-op, sessions and authoritative server simulation
4. Android/iOS packaging after the web build is stable
