# APP ANALYSIS: CivicGuide

## 1. APPLICATION OVERVIEW
- **What the app does:** CivicGuide is an interactive AI-powered election assistant designed to help voters navigate the democratic process in India with clarity. It provides step-by-step guidance on registration (enrolling as a voter), understanding polling places, election schedules, and official timelines. The app also features a civic quiz, an AI fact-checking tool to combat misinformation, and direct links to official state voting portals.
- **Target audience:** Indian citizens eligible to vote who need assistance understanding local & national election rules, dates, and processes.
- **Core purpose:** To empower voters by simplifying complex voting laws, offering tools to test civic intelligence, providing personalized checklists and reminders, verifying political claims impartially, and connecting them to necessary portals to ensure they successfully cast their ballot.

## 2. TECH STACK
- **Frameworks & Libraries:**
  - React (v19.0.1) - UI Library
  - React DOM (v19.0.1) - UI Rendering
  - Vite (v6.2.3) - Development server & Build tool
  - Tailwind CSS (v4.1.14) - Utility-first styling framework
  - Lucide React (v0.546.0) - SVG Icon toolkit
  - Motion / Framer Motion (v12.23.24) - React spring animations
  - React Markdown (v10.1.0) - Markdown rendering component
  - @google/genai (v1.29.0) - Gemini AI SDK
  - clsx (v2.1.1) & tailwind-merge (v3.5.0) - Tailwind CSS class utilities
- **Build Tools & Configuration:**
  - Vite + SWC/React Plugin - Configured for SPA bundling and React fast refresh
  - TypeScript (v5.8.2) - Strict typing configured via tsconfig
  - PostCSS / Autoprefixer - CSS Transformations
- **External APIs & Services:**
  - **Gemini AI API:** Powers the `ChatAssistant` and `FactChecker` components utilizing `gemini-3-flash-preview` for conversational context and claim verification.

## 3. PROJECT STRUCTURE
- `/package.json` - Defines NPM scripts, package versions, and build instructions.
- `/tsconfig.json` & `/tsconfig.node.json` - Custom Typescript configurations.
- `/vite.config.ts` - Configuration file for Vite.
- `/index.html` - Primary HTML entry point to the application.
- `/metadata.json` - AI Studio application manifest controlling title, description, and permissions.
- `/src/App.tsx` - Main root component controlling the dashboard layout and primary states.
- `/src/main.tsx` - Bootstraps the React application and binds it to the DOM.
- `/src/index.css` - Main entrypoint for Tailwind CSS configuration and markdown stylings.
- `/src/constants.ts` - Houses structural constants like ELECTION_STEPS, CIVIC_QUIZ questions, and SUGGESTED_QUERIES.
- `/src/types.ts` - Defines global TypeScript interfaces (`ElectionStep`, `QuizQuestion`, `Message`, `UserPreferences`).
- `/src/lib/utils.ts` - Contains the `cn()` utility function uniting `clsx` and `twMerge`.
- `/src/services/geminiService.ts` - API Service wrapper to configure prompts and communicate with the Gemini GenAI model.
- `/src/components/ChatAssistant.tsx` - Conversational AI widget answering general election questions.
- `/src/components/CivicQuiz.tsx` - Interactive multi-choice quiz module to test voter intelligence.
- `/src/components/FactChecker.tsx` - Analyzes user claims and flags them as true/false/misleading utilizing Gemini logic parsing.
- `/src/components/Header.tsx` - Global navigation header component.
- `/src/components/ReminderSetup.tsx` - Interactive reminder selection tool to allow users to turn on browser notifications for election dates.
- `/src/components/Resources.tsx` - Links to official ECI portals and external verification services.
- `/src/components/Timeline.tsx` - Renders the election steps and phases according to India's setup.
- `/src/components/UserProfile.tsx` - Preferences module where the user enters and stores location and notification choices.

## 4. COMPONENTS BREAKDOWN

### Header (`src/components/Header.tsx`)
- **Renders:** Sticky top navigation bar.
- **Props:** None
- **State:** None
- **API Calls:** None
- **Notable Logic:** Contains internal anchor links corresponding to sections on the homepage.

### Timeline (`src/components/Timeline.tsx`)
- **Renders:** A vertical roadmap/stepper highlighting the election cycle phases.
- **Props:** None
- **State:** None
- **API Calls:** None
- **Notable Logic:** Iterates over `ELECTION_STEPS`. Dynamically swaps out the icon based on whether a step is `completed`, `upcoming`, or `active`.

### ChatAssistant (`src/components/ChatAssistant.tsx`)
- **Renders:** A floating / embedded conversational chatbot interface.
- **Props:** None
- **State:** 
  - `messages`: An array of chat history (user & model).
  - `input`: The current draft message.
  - `isLoading`: Boolean to show fetching status.
- **API Calls:** Makes calls to `askCivicAssistant()` to retrieve prompt replies utilizing the Gemini backend.
- **Notable Logic:** Renders a list of `SUGGESTED_QUERIES` shortcuts. Utilizes `react-markdown` to format the server response. Automatically scrolls to the bottom of the chat container as messages come in.

### Resources (`src/components/Resources.tsx`)
- **Renders:** Grid layout displaying cards that link out to official voting resources.
- **Props:** None
- **State:** None
- **API Calls:** None
- **Notable Logic:** Statically loops through the local `resourceCards` object and outputs standard anchor mappings (targeting ECI URLs like `voters.eci.gov.in`).

### CivicQuiz (`src/components/CivicQuiz.tsx`)
- **Renders:** Interactive interactive multiple-choice quiz testing user knowledge.
- **Props:** None
- **State:** 
  - `currentQuestion`: Index marking progress in the quiz.
  - `selectedOption`: Index of the option user clicked.
  - `showExplanation`: Checks and shows whether the correct choice was selected.
  - `score`: The user's accumulated correct integer score.
  - `quizComplete`: Boolean asserting if the end frame is active.
- **API Calls:** None
- **Notable Logic:** Manages the visual progression between iterations over `CIVIC_QUIZ`. Tracks standard scoring system and prevents the user from skipping questions until properly answered.

### ReminderSetup (`src/components/ReminderSetup.tsx`)
- **Renders:** A checklist of dates giving users the ability to toggle reminders.
- **Props:** None
- **State:** 
  - `savedReminders`: String array of the `id` values denoting toggled notifications.
  - `notificationPermission`: Standard browser `NotificationPermission` type holding API state.
- **API Calls:** Hooks directly into `window.Notification` interface to request permissions and schedule basic popups.
- **Notable Logic:** If users grant web notification permissions, a simulated local notification pops up indicating that the system will remind them of the upcoming event later.

### UserProfile (`src/components/UserProfile.tsx`)
- **Renders:** Settings form letting the user attach parameters to their session.
- **Props:** None
- **State:**
  - `preferences`: Stores zipCode(PIN Code), state, emailNotifications, and smsNotifications.
  - `isSaved`: Controls visibility of the success toast/icon logic.
- **API Calls:** Uses `localStorage` API only (no backend persistence).
- **Notable Logic:** Attempts to scrape and hydrate user state on `useEffect` page load. On submission, manually sets properties in the local browser database avoiding hard database integration.

### FactChecker (`src/components/FactChecker.tsx`)
- **Renders:** High-fidelity widget requesting an independent claim or article headline.
- **Props:** None
- **State:**
  - `claim`: The user inputted string containing a question or claim.
  - `isLoading`: Boolean tracking request sequence.
  - `result`: Expecting JSON structure defining `status` and `analysis` breakdown.
- **API Calls:** Mutates standard `askCivicAssistant()` to pass in an explicit fact-checking directive overriding standard Chat logic.
- **Notable Logic:** Extracts string responses using internal JS Regex to scrape native JSON out of the markdown blocks returned by the model (`/\{[\s\S]*\}/`).

## 5. SERVICES & UTILITIES

- **`geminiService.ts`:**
  - Connects to the generic `@google/genai` library utilizing Gemini 3.1 Flash.
  - Exposes `askCivicAssistant(question, history)` which bundles custom system instructions focused on keeping responses empathetic, secure, and purely non-partisan focused strictly on Indian elections and ECI guidelines. Returns standard strings.
- **`utils.ts`:**
  - Exposes a `cn(...inputs)` generic function utilized across the board combining custom dynamic tailwind outputs resolving overlapping styles safely via `tailwind-merge` and `clsx`.
- **`constants.ts`:**
  - Defines the global baseline structure used inside the UI (avoiding messy TSX variables): `ELECTION_STEPS`, `CIVIC_QUIZ`, `SUGGESTED_QUERIES`.
- **`types.ts`:**
  - Outlines the basic TS interfaces validating the components state dependencies such as `ElectionStep`, `QuizQuestion`, `Message`, and `UserPreferences`.

## 6. CURRENT FEATURES LIST
1. **Interactive Checklist:** Live updating front-page checklist providing completion ratios dynamically tracking session progress.
2. **Election Roadmap Timeline:** Multi-step timeline demonstrating India's standard election cycle breakdown.
3. **User Profile Persistence:** A settings panel modifying and persistently storing ZIP and Notification settings locally in the browser utilizing `localStorage`.
4. **Fact-Checking Engine:** Native AI-backed module analyzing claims through a neutral lens evaluating headlines against public election rules.
5. **Conversational Assistant:** Direct interaction gateway with the CivicGuide AI allowing real-time QA regarding Model Code of Conduct or ECI portals.
6. **Civic Quiz:** Short interactive mini-game assessing democratic intelligence and giving users insight into terminology.
7. **Official Links Hub:** Clean link tree bridging the user from application-side into authentic `.gov.in` sites avoiding intermediary traps.
8. **Browser Reminders:** Functional hook directly into native JS UI Notification bindings. 

## 7. ROUTING & NAVIGATION
- The application operates strictly as a **Single-Page Application (SPA)** with no integrated routers (e.g. `react-router-dom`).
- Navigation operates heavily through **Smooth Scrolling Anchor Tags**. The `Header.tsx` element points down natively tracking specific DOM ID IDs in `App.tsx` (e.g. `<a href="#fact-checker">Fact Check</a>` correlating directly with `<section id="fact-checker">`).

## 8. STYLING APPROACH
- **Framework:** Custom utility styling provided via **Tailwind CSS**.
- **Theming:** No explicit custom `.css` stylesheets or UI frameworks (like MUI or Shadcn) are used. 
- **Methodology:** Embraces a modern minimal "bento-grid" and high-contrast approach utilizing specific `#F0F4FF` backgrounds and `slate-900`/`blue-600` primary colors.
- Layouts are responsive supporting heavy `md:` modifiers focusing heavily on grid and flex setups. Component animations are explicitly delegated using `motion` allowing items to swoop into visibility utilizing opacity parameters. 

## 9. CURRENT WEAKNESSES & MISSING THINGS
- **Missing Application Architecture Patterns:**
  - Does not implement structured Routing. As applications grow this causes massive bloat internally via `App.tsx` doing heavy lifting holding every primary component node.
- **Missing Loading States & Error Handling:** 
  - Several core integrations lack true offline-fallback checks. `UserProfile.tsx` blindly assumes JSON validity during localStorage pulls.
- **Missing Accessibility Features:**
  - While anchor tag routing works, focusing properties across timeline steps bypasses screen readers slightly. Needs deeper ARIA labels specifically on custom pseudo-buttons generated inside forms.
- **Missing Tests:** There are NO test integrations present inside the framework (`jest` or `vitest`). Test execution is impossible against current `ELECTION_STEPS` invariants.
- **Hardcoded Values:** Explicit strings for generic location parameters ("Zip Code", "California", etc.) could potentially be configured globally.
- **TypeScript Issues:** Zero compilation errors thrown during `npx tsc --noEmit`. No strict formatting issues found.
- **Console Warnings / Errors:** Build step highlights a Vite chunk warning (over 500kb limit) due to the bundled Gemini & Framer Motion SDKs being pushed into a singular output chunk (`index-EHyt4F_y.js`).
- **Security Concerns:** The `geminiService.ts` blindly connects out using the explicitly injected environment variable. 

## 10. BUILD & DEPLOYMENT
- **How the build works:** Executed via `vite build`, leveraging `esbuild` for ultra-fast transforming of TSX templates dropping all type declarations and collapsing everything into optimized static `dist/` JS and CSS artifacts. The overall static build checks out near ~1-1.3 Megabytes total (Well under the maximum 8MB constraint).
- **Environment variables used:** `GEMINI_API_KEY` mapping directly into the AI module allowing requests to validate securely against GCP constraints.
- **Build Warnings:** 
  - *Warning:* `(!) Some chunks are larger than 500 kB after minification. Consider: - Using dynamic import() to code-split the application` (Relates strictly to the generic vendor bundling).
