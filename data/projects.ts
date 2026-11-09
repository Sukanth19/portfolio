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
    id: 'adhd',
    title: 'A.D.H.D',
    tagline: 'Where do students actually go?',
    description: 'A student-built map of everything worth doing around campus, with trust scores and verified reviews.',
    technology: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'PostGIS',
      'Redis',
      'Mapbox',
      'Docker'
    ],
    features: [
      'Map of places around campus, organized by college community',
      'Structured student experiences instead of plain star ratings',
      'Trust scores, verification history and provenance for every piece of info',
      'Reputation-based contribution quality',
      'Geospatial search with PostGIS',
      'Privacy-respecting: no continuous tracking, aggregated analytics only'
    ],
    challenges: [
      'Designing a trust and verification system people can actually rely on',
      'Modelling structured experiences (cost, timing, vibe) rather than free text',
      'Geospatial queries and indexing with PostGIS',
      'Caching and rate limiting with Redis'
    ],
    learned: [
      'Geospatial data modelling',
      'Designing for trust and data provenance',
      'FastAPI service and repository layering',
      'Running a multi-service stack with Docker Compose'
    ],
    status: 'BUILDING',
    github: 'https://github.com/Sukanth19/A.D.H.D',
    visual: 'market'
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
    id: 'velto',
    title: 'Velto',
    tagline: 'The to-do app that decides for you',
    description: 'An Android to-do app that picks your next task for you, then starts a focus timer in one tap.',
    technology: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Room',
      'Hilt',
      'WorkManager',
      'Kotest'
    ],
    features: [
      'Decision engine that scores tasks by urgency, importance, effort and energy',
      '"Just Start" mode: picks the best task, starts a Pomodoro timer and enters focus mode in one tap',
      'Distraction-free focus screen',
      'Home screen widgets built with Glance',
      'Offline-first storage with Room and DataStore'
    ],
    challenges: [
      'Turning fuzzy task attributes into a single, sensible recommendation',
      'Keeping the flow down to one tap with zero decisions',
      'Structuring the app with MVVM and Clean Architecture',
      'Property-based testing for the recommendation logic'
    ],
    learned: [
      'Native Android development with Jetpack Compose',
      'Dependency injection with Hilt',
      'Kotlin Coroutines and Flow',
      'Property-based testing with Kotest'
    ],
    status: 'BUILDING',
    github: 'https://github.com/Sukanth19/velto',
    visual: 'terminal'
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
    id: 'evolution-arena',
    title: 'Evolution Arena',
    tagline: 'Natural selection in a petri dish',
    description: 'Design a species with 30 trait points, release it into a petri-dish ecosystem, and watch it mutate, adapt or go extinct. Runs in the browser, no build step.',
    technology: [
      'JavaScript',
      'Canvas',
      'HTML',
      'CSS',
      'GitHub Pages'
    ],
    features: [
      'Six heritable traits: speed, size, aggression, vision, armor, fertility',
      'Offspring inherit traits with small mutations, so lineages drift over generations',
      'Hunters, foragers and fleeing prey, all from simple per-creature behaviour',
      'Ecosystem mode with migrating wild species, and a two-minute duel mode',
      'Click any creature to compare its evolved traits against its founder'
    ],
    challenges: [
      'Balancing trait costs so no single build wins every time',
      'Density pressure so one species can\'t own the dish forever',
      'Keeping the simulation core DOM-free so it can be balance-tested headlessly in node'
    ],
    learned: [
      'Agent-based simulation and emergent behaviour',
      'Game balance through energy budgets and trade-offs',
      'Canvas rendering and a fixed-step main loop'
    ],
    status: 'LIVE',
    github: 'https://github.com/Sukanth19/evolution-arena',
    demo: 'https://sukanth19.github.io/evolution-arena/',
    visual: 'canvas'
  }
]
