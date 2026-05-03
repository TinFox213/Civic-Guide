# CivicGuide: The Intelligent Election Assistant 🗳️

## Vertical Chosen
**Smart Dynamic Assistant for Civic Engagement** (Focus on Indian Elections)

## Approach and Logic
CivicGuide is designed to act as an all-in-one democratic companion for voters. Navigating the electoral process often involves dealing with complicated government websites, a barrage of political information, and widespread misinformation. The approach takes a user-centric, persona-aware (First-Time Voter, NRI, General) design methodology.

We utilize a modular React architecture (Vite + TypeScript) focusing heavily on:
- **Clean and maintainable code:** Structured components and centralized state management.
- **Security:** Safe API key handling via environment variables and local-only persistence for user data, ensuring maximum privacy.
- **Efficiency:** Lean bundles, code splitting, and browser-native APIs (like SpeechSynthesis and LocalStorage) instead of heavy backends.
- **Accessibility:** High-contrast elements, ARIA labels, semantic HTML, and Voice-First navigation for visually impaired voters or diverse literacy levels.
- **Testing:** Comprehensive Vitest unit tests covering logic and UI functionality.

## Effective Use of Google Services
To make the application robust and real-world-ready, we integrated the following Google ecosystem services:
1. **Google Gemini API (via `@google/genai`):** Powers the core AI features including the Persona-aware Chat Assistant, Fact Checker, Image Misinformation Analyzer, and Manifesto Policy Extractor.
2. **Google Search Grounding:** Connected natively to the Gemini API (`tools: [{ googleSearch: {} }]`) to ensure the Assistant and Fact Checker provide real-time, accurate election information and web evidence, eliminating model hallucinations.
3. **Google Workspace (Gmail & Calendar):** Implemented targeted "Share via Gmail" intent links for sharing AI analyses securely, and "Add to Google Calendar" links for polling day and voter registration reminders.
4. **Google Maps Integration:** Powers the Polling Booth Locator by formulating precise coordinate and address queries to quickly navigate voters to their exact voting station.
5. **YouTube Integration:** Provides contextual, embedded First-Time Voter tutorials to boost democratic readiness securely via Google's video infrastructure.

## How the Solution Works
1. users interact directly with the **Gemini-powered Chatbot** to ask specialized questions about Form 6, EVM functionality, or ECI rules. The responses adapt based on their selected persona.
2. Any questionable news headlines or WhatsApp forwarded images can be pasted into the **AI Fact Checker tool**, which queries the `gemini-3.0-flash` model with Google Search Grounding to output `true`, `false`, `misleading`, or `unverifiable` analyses securely.
3. The **Manifesto & Speech Analyzer** uses strict JSON `responseSchema` validation to extract key promises and demographics from complex political texts.
4. An **Election Readiness Score** and **Vote Impact Visualizer** help users understand the mathematical importance of their vote and track their preparedness.
5. The application operates entirely locally via `localStorage` for profile persistence, meaning no backend overhead is forced on the end user, keeping the application lightning fast and privacy-first.

## Assumptions Made
- We assume the user has access to modern browser features (LocalStorage API, Web Speech APIs) to engage fully with reminders and text-to-speech.
- It is assumed that direct links to ECI (`voters.eci.gov.in`) will remain the authoritative portals for legal registration.
- The `GEMINI_API_KEY` is assumed to be provided via the environment executing the server/frontend.
- The platform assumes a default focus on Indian Parliamentary or Assembly elections.

## Execution & Test Commands
- **Run dev server:** `npm run dev`
- **Build production:** `npm run build` (Total distribution bundle size is strictly < 10MB)
- **Run unit tests:** `npm run test` (Vitest powered coverage)
