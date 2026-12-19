export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  technology: string[]
  features: string[]
  challenges: string[]
  learned: string[]
  status: 'ACTIVE' | 'BUILDING' | 'LIVE' | 'ARCHIVED'
  github?: string
  demo?: string
  visual: 'audio' | 'market' | 'archive' | 'canvas' | 'terminal'
}

export const projects: Project[] = [
  {
    id: 'shoplifting-detection',
    title: 'Shoplifting Detection',
    tagline: 'Catches sticky fingers on CCTV',
    description: 'Flags suspicious moments in retail CCTV footage using a Transformer over Video Swin features. Upload a video and it shows when something looks off. 87.6% AUC on shoplifting.',
    technology: [
      'PyTorch',
      'Video Swin',
      'Transformers',
      'OpenCV',
      'Flask',
      'Python'
    ],
    features: [
      'Weakly supervised video anomaly detection (Multi-Sequence Learning, AAAI 2022)',
      'Video Swin-B features per 16-frame snippet, scored by a Transformer encoder',
      'Upload footage and get an annotated video, score chart and list of suspicious intervals',
      'Dataset explorer comparing predictions with ground truth on UCF-Crime and ShanghaiTech',
      'Alarm threshold set from held-out normal footage (~1% false alarms), not hand-picked',
      '87.6% AUC on shoplifting, 80.4% frame AUC on UCF-Crime, 92.6% on ShanghaiTech'
    ],
    challenges: [
      'The original web app was never connected to the model (it returned random scores)',
      'Previous training scripts trained on the test set; rebuilt training on the real train split',
      'NaN scores in 40% of videos from fully padded attention windows',
      'Matching new-video features to the authors\' feature statistics so the model generalizes',
      'Picking checkpoints with only video-level labels (+4.7 AUC from selecting within the last stage)'
    ],
    learned: [
      'Weakly supervised learning and self-training',
      'Video feature extraction with Video Swin',
      'Proper evaluation protocols and avoiding data leakage',
      'Debugging attention masks and padding in Transformers',
      'Being honest about limits: detection is stronger than localization'
    ],
    status: 'ACTIVE',
    github: 'https://github.com/Sukanth19/intelligent-shoplifitng-detection',
    visual: 'canvas'
  },
  {
    id: 'kiln',
    title: 'Kiln',
    tagline: 'A 3D game engine, from scratch',
    description: 'A small 3D game engine with its own editor, written in C++20. Build a scene, script it in Lua, press play and it runs right in the viewport. The physics, ECS, renderer and sound mixer are my own. Try it in the browser.',
    technology: ['C++20', 'OpenGL', 'Lua', 'SDL3', 'WebAssembly', 'GLSL', 'Dear ImGui'],
    features: [
      'Editor with a 3D viewport, inspector, undo, console and play mode',
      'Prefabs and groups: build something once, place copies and change them all at once',
      'Lua scripting for game logic, written inside the editor',
      'Entity component system with sparse sets and generational handles',
      'Physics with rolling, friction, bouncing, stacking and triggers',
      'Renderer with sun shadows, point lights, instancing and fog',
      'Three sample projects and a browser version'
    ],
    challenges: [
      'Writing the maths, physics, renderer and sound mixer without an engine underneath',
      'Behaving the same at any frame rate: fixed 120 Hz simulation with interpolated rendering',
      'Running the same engine on desktop OpenGL and in the browser on WebGL 2'
    ],
    learned: [
      'Engine architecture and data-oriented design',
      'Mathematics for 3D graphics',
      'Building tools, not just games'
    ],
    status: 'BUILDING',
    github: 'https://github.com/Sukanth19/kiln',
    demo: 'https://sukanth19.github.io/kiln/',
    visual: 'canvas'
  },
  {
    id: 'velto',
    title: 'Velto',
    tagline: 'The to-do app that decides for you',
    description: 'An Android productivity app that picks your next task and starts a focus timer in one tap. It learns how long your tasks really take, locks the apps that eat your day until you focus, and keeps habits, a journal and a weekly review in one place.',
    technology: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3 Expressive',
      'Room',
      'Hilt',
      'WorkManager',
      'Glance',
      'Kotest'
    ],
    features: [
      '"Just Start": ranks tasks by urgency, importance, effort and energy, then starts a focus session on the best one',
      'Learns your estimates ("you usually take 1.6x your estimate") and shrinks tasks you keep dodging into a two-minute first step',
      'App limits with weekend limits and quiet hours: apps lock when their time runs out, a countdown floats over them in the last five minutes, and each unlock gets smaller through the day',
      'Type "gym tomorrow 7am" and it reads the date and time out of the title; alarms ring until the task is done, and reminders fire when you arrive at a saved place',
      'Live focus timer on the lock screen and as an Android 16 Live Update chip, with generated brown noise, rain or cafe sounds',
      'Habits, journal, week in review, XP and a plant that grows as you level up',
      'Google Calendar sync for due dates and alarms, redesigned home screen widgets, and habit sync with pupdr'
    ],
    challenges: [
      'Turning fuzzy task attributes into a single, sensible recommendation',
      'Tracking app usage reliably enough to lock an app mid-session without losing track of it',
      'Keeping calendar events in step with tasks as they move or get deleted, with no Google sign-in',
      'Letting only pupdr and Midas talk to Velto, checked by package name and signing certificate'
    ],
    learned: [
      'Native Android development with Jetpack Compose and Material 3 Expressive',
      'Usage stats, overlays and Live Updates on modern Android',
      'Dependency injection with Hilt and Clean Architecture use cases',
      'Property-based testing with Kotest and Robolectric screenshot tests in CI'
    ],
    status: 'LIVE',
    github: 'https://github.com/Sukanth19/velto',
    demo: 'https://suks.vercel.app/#velto',
    visual: 'terminal'
  },
  {
    id: 'gamgam',
    title: 'gamgam',
    tagline: 'Game recs and lore, no spoilers',
    description: 'A game recommender and lore Q&A built on RAG and Gemini. Like a few games and it explains what to play next. Ask about the lore and it answers from the wikis, with citations, and only up to where you\'ve played.',
    technology: [
      'Python',
      'Gemini API',
      'ChromaDB',
      'SQLite FTS5',
      'Streamlit',
      'IGDB API'
    ],
    features: [
      'Taste-vector recommendations from your liked and disliked games, with Gemini explaining each pick',
      'Lore Q&A over ~5k wiki chunks from Hollow Knight, Outer Wilds, Witcher 3 and Portal 2',
      'Hybrid retrieval: BM25 and vector search fused with reciprocal rank fusion',
      'Grounded answers with checked citations, and an honest "I don\'t know" when the wiki doesn\'t cover it',
      'Spoiler control: lore filtered by how far you\'ve played, flagging what gets revealed later',
      'Intent router that works out which game you mean before answering'
    ],
    challenges: [
      'Calibrating a similarity threshold so it refuses instead of making things up',
      'Wikis that don\'t mark spoilers, so progress had to come from other signals',
      'Title look-alikes polluting recommendations (Outer Wilds vs The Outer Worlds)',
      'Staying inside free-tier API limits by embedding locally'
    ],
    learned: [
      'Retrieval-augmented generation end to end',
      'Hybrid search and rank fusion',
      'Embeddings and vector databases',
      'Evaluating LLM answers instead of eyeballing them'
    ],
    status: 'BUILDING',
    github: 'https://github.com/Sukanth19/gamgam',
    visual: 'archive'
  },
  {
    id: 'jamr',
    title: 'jamr.io',
    tagline: 'Find your people by what they play',
    description: 'Music chat rooms for people with similar taste. Pick your genres, get rooms ranked by how well they match you, chat in real time and listen together through a shared Spotify Jam. Self-hosted on an Azure VM.',
    technology: [
      'FastAPI',
      'Socket.IO',
      'PostgreSQL',
      'SQLAlchemy',
      'Spotify API',
      'JavaScript',
      'Caddy',
      'Azure'
    ],
    features: [
      'Username/password accounts (scrypt-hashed) or Spotify login, sessions in HTTP-only cookies',
      'Rooms ranked by genre match, with close genres (hip-hop and R&B) counting partially',
      'Shows which of your Spotify top artists the people in each room also love',
      'Real-time chat over Socket.IO with presence and join/leave notices',
      'Share a Spotify Jam link so the whole room listens together',
      'Roles and moderation: mods, admins and one overseer, with a control panel for suspensions'
    ],
    challenges: [
      'Spotify dev-mode apps cap at 5 users and dropped genre data, so accounts and genre picking had to stand on their own',
      'Keeping chat, presence and Jam links in sync across everyone in a room',
      'A role hierarchy where nobody can moderate someone who outranks them',
      'Encrypting Spotify tokens at rest and rate limiting chat',
      'Deploying the app, PostgreSQL and Caddy (auto HTTPS) on a single B1s VM with daily backups'
    ],
    learned: [
      'Real-time apps with python-socketio on FastAPI',
      'Designing around third-party API limits',
      'Database migrations with Alembic',
      'Property-based testing with Hypothesis',
      'Linux server deployment: systemd, reverse proxy, TLS, backups'
    ],
    status: 'LIVE',
    github: 'https://github.com/Sukanth19/jamr.io',
    demo: 'https://jamr.indiasouthcentral.cloudapp.azure.com',
    visual: 'audio'
  },
  {
    id: 'midas',
    title: 'Midas',
    tagline: 'Your money, all in one place',
    description: 'An Android app for tracking spending, splitting costs with roommates, planning purchases, keeping on top of rent and bills, and seeing where your money is heading. Everything stays on your phone: no accounts, no cloud, no tracking.',
    technology: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Room',
      'Glance',
      'WorkManager'
    ],
    features: [
      'Dashboard with budget progress, safe-to-spend per day, upcoming bills and a 30-day cash-flow forecast',
      'Imports SBI bank statements, sorts them into categories and spots repeating payments',
      'Shared workspaces for roommates or trips: who paid, even splits, settle-up and a WhatsApp summary',
      'Buy list and weekly grocery list that log real spending when you tick things off',
      'Recurring bills with reminders, per-category budgets, insights and animated Canvas charts',
      'Home screen widgets, automatic daily backups to a folder, and a link with pupdr for gym spending'
    ],
    challenges: [
      'Recurring bills that stay on the 31st after short months and handle leap years',
      'Storing all money as whole minor units so totals never pick up floating-point errors',
      'Settle-up maths that keeps balances exact across many people and partial payments',
      'Widget previews that work across Android 8 to 15+, rendered from layouts by a Robolectric test'
    ],
    learned: [
      'Jetpack Compose and Material You theming',
      'Room, DataStore and MVVM with a hand-written dependency container',
      'Glance widgets and WorkManager background reminders',
      'Signed release builds and APK publishing through GitHub Actions'
    ],
    status: 'LIVE',
    github: 'https://github.com/Sukanth19/midas',
    demo: 'https://suks.vercel.app/#midas',
    visual: 'market'
  },
  {
    id: 'eidothea',
    title: 'Eidothea',
    tagline: 'It knows you\'re reading',
    description: 'A dark archive of creepypastas, SCP entries, cryptids and game lore. Canon pages stay clean, and theories go in discussion threads. Self-hosted on an Azure VM.',
    technology: [
      'Next.js',
      'React',
      'TypeScript',
      'Motion',
      'Python',
      'FastAPI',
      'SQLite',
      'pandas',
      'Caddy',
      'Azure'
    ],
    features: [
      'Archive of ~3,500 stories imported from the DavidGetter1/creepypastas dataset',
      'Browse by rating or across ~30 fear categories',
      'Random story mode for quick reads',
      'User registration, login and session-based auth',
      'Members can write and publish their own stories',
      'Discussion threads under each entry, so theories never touch the canon page',
      'Role hierarchy (owner / admin / user) for moderation',
      'Toggleable "transmission" visual effects layer'
    ],
    challenges: [
      'Cleaning and importing a large text dataset with a pandas pipeline',
      'Auto-tagging thousands of stories into consistent categories',
      'Designing an unsettling, terminal-style reading experience that stays readable',
      'Splitting the app into a FastAPI backend and a Next.js frontend',
      'Deploying both services on a single Azure VM with systemd and Caddy (auto HTTPS)'
    ],
    learned: [
      'Data ingestion and normalization with pandas',
      'Building REST APIs and session auth with FastAPI',
      'Next.js App Router with React 19 and Motion',
      'Linux server deployment: systemd units, reverse proxy, TLS, backups',
      'Designing themed UI without sacrificing long-form readability'
    ],
    status: 'LIVE',
    github: 'https://github.com/Sukanth19/eidothea',
    demo: 'https://eidothea.indiasouthcentral.cloudapp.azure.com',
    visual: 'archive'
  },
  {
    id: 'pupdr',
    title: 'pupdr',
    tagline: 'Gym log that talks to the rest of my apps',
    description: 'An Android gym tracker with an 870+ exercise library that works offline. Build routines, log every set, track water, creatine and protein, and see your volume and estimated 1RM over time. It syncs habits with Velto and gym spending with Midas.',
    technology: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Room',
      'DataStore'
    ],
    features: [
      'Offline library of 870+ exercises with muscle and equipment filters and step-by-step instructions',
      'Routines, per-set weight and reps pre-filled from last time, streaks and sessions per week',
      'Daily habits for water, creatine and protein, plus a food log with macro bars and a calorie donut',
      'Reports by day, week, month or year: volume, sets per muscle, best weight and estimated 1RM, exported as CSV',
      'Talks to Velto (habits tick off in both apps) and Midas (low on whey goes straight to the buy list)'
    ],
    challenges: [
      'Letting three separate apps share data with no account or cloud',
      'Locking that link down to my own apps by package name and pinned signing certificate, both ways',
      'Keeping the build inside a memory cap on a laptop (capped Gradle heap, in-process Kotlin compiler)'
    ],
    learned: [
      'Cross-app communication and signature checks on Android',
      'Bundling and searching a large offline dataset with Room',
      'Shared design language across apps: pill navigation, expressive motion, themed icons'
    ],
    status: 'LIVE',
    github: 'https://github.com/Sukanth19/pupdr',
    demo: 'https://suks.vercel.app/#pupdr',
    visual: 'terminal'
  },
  {
    id: 'adhd',
    title: 'A.D.H.D',
    tagline: 'Where do students actually go?',
    description: 'A student-built map of everything worth doing around campus. Reviews capture what you ordered, what it cost, how crowded it was and how long you waited, not just a star rating. Website and mobile app.',
    technology: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'PostGIS',
      'MapLibre',
      'Expo',
      'Docker'
    ],
    features: [
      'Map of places around campus, organized by college community',
      'Structured student experiences instead of plain star ratings',
      'Places imported from OpenStreetMap and Overture Maps, plus ones students add themselves',
      'Outings feed for sharing plans and trips',
      'Geospatial search with PostGIS',
      'Privacy-respecting: no continuous tracking, aggregated analytics only'
    ],
    challenges: [
      'Turning raw map imports into a curated list of places worth visiting',
      'Modelling structured experiences (cost, timing, vibe) rather than free text',
      'Geospatial queries and indexing with PostGIS'
    ],
    learned: [
      'Geospatial data modelling',
      'Sharing API types and a client between web and mobile',
      'FastAPI service and repository layering',
      'Running a multi-service stack with Docker Compose'
    ],
    status: 'BUILDING',
    visual: 'market'
  }
]
