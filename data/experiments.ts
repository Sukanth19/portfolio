export interface Experiment {
  id: string
  title: string
  description: string
  focus: string[]
  status: 'ACTIVE' | 'EXPERIMENT' | 'BUILDING' | 'ARCHIVED' | 'IDEA'
  technologies: string[]
  learning: string[]
  /** Clicking the card opens a diagram of how it works */
  diagram?: 'homelab' | 'cyberlab'
  /** Repo link, shown as a button in the popup (or opens directly if there's nothing to pop up) */
  link?: string
  /** Where it runs in the browser, shown as the first button in the popup */
  demo?: string
  /** Clicking the card opens a gallery of these */
  screenshots?: { src: string; caption: string }[]
}

export const experiments: Experiment[] = [
  {
    id: 'kiln',
    title: 'Kiln',
    description: 'A small 3D game engine with its own editor, written in C++. Build a scene, script it in Lua, press play and it runs right in the viewport. Own physics, ECS, renderer and sound mixer, with three sample games. It also runs in the browser.',
    focus: [
      'Editor with viewport, inspector, undo and play mode',
      'Prefabs: build something once, place copies, change them all at once',
      'Lua scripting, sandboxed',
      'Entity component system with sparse sets',
      'Rigid body physics: rolling, tumbling, friction, stacking',
      'Shadow mapping, glow, particles and instanced rendering',
      'Sound mixer and synthesised effects',
      'Browser version with WebAssembly and WebGL 2'
    ],
    status: 'BUILDING',
    technologies: ['C++20', 'OpenGL', 'GLSL', 'Lua', 'SDL3', 'Dear ImGui'],
    link: 'https://github.com/Sukanth19/kiln',
    demo: 'https://sukanth19.github.io/kiln/',
    screenshots: [
      { src: '/lab/kiln/editor.webp', caption: 'the editor: scene tree, viewport, inspector and files' },
      { src: '/lab/kiln/script.webp', caption: 'writing game logic in lua, right inside the editor' },
      { src: '/lab/kiln/projects.webp', caption: 'the project list, with the sample games' },
      { src: '/lab/kiln/coins.webp', caption: 'coins: a sample game made only with lua scripts' },
      { src: '/lab/kiln/sandbox.webp', caption: 'sandbox: just physics, throw balls at the wall and watch it burst' },
      { src: '/lab/kiln/level2.webp', caption: 'marble: a small game with three levels' },
    ],
    learning: [
      'Engine architecture patterns',
      'Data-oriented design',
      'Mathematics for 3D graphics',
      'Building tools, not just games'
    ]
  },
  {
    id: 'evolution-arena',
    title: 'Evolution Arena',
    description: 'Design a species, release it into a petri dish and see if natural selection keeps it. Creatures pass on six traits with small mutations, so lineages drift and adapt. Plain JavaScript, no dependencies.',
    focus: [
      'Agent-based simulation',
      'Heritable traits and mutation',
      'Balancing an ecosystem so no species wins forever',
      'Canvas rendering',
      'Keeping the simulation separate from the UI'
    ],
    status: 'EXPERIMENT',
    technologies: ['JavaScript', 'Canvas', 'HTML/CSS'],
    link: 'https://github.com/Sukanth19/evolution-arena',
    demo: 'https://sukanth19.github.io/evolution-arena/',
    screenshots: [
      { src: '/lab/evolution/dish.webp', caption: 'ecosystem mode: wild species competing for food in the dish' },
    ],
    learning: [
      'Emergent behaviour from simple rules',
      'Simulation design and balancing'
    ]
  },
  {
    id: 'rag-local-ai',
    title: 'RAG / Local AI',
    description: 'Experimenting with local LLMs, embeddings, vector databases, and retrieval systems for document understanding.',
    focus: [
      'Local LLM deployment (Ollama)',
      'Text embeddings generation',
      'Vector database operations',
      'Retrieval strategies',
      'Document processing pipelines',
      'Context window optimization'
    ],
    status: 'ACTIVE',
    technologies: ['Python', 'Ollama', 'ChromaDB', 'LangChain', 'Transformers'],
    learning: [
      'Vector similarity search',
      'Prompt engineering',
      'LLM integration patterns',
      'Semantic search implementation'
    ]
  },
  {
    id: 'cybersec-lab',
    title: 'Cybersecurity Lab',
    description: 'A sealed-off hacking playground on my laptop. A Kali VM attacks deliberately vulnerable machines on an isolated virtual network, while Wazuh plays blue team and tries to catch it.',
    focus: [
      'Recon and enumeration with nmap',
      'Exploiting services with Metasploit',
      'Web vulns: SQL injection, XSS, broken auth',
      'Reading logs and alerts in Wazuh',
      'Packet capture and inspection with Wireshark',
      'Snapshot, break, roll back, repeat'
    ],
    status: 'ACTIVE',
    technologies: ['Kali Linux', 'QEMU/KVM', 'Metasploit', 'Burp Suite', 'Wazuh', 'Wireshark'],
    diagram: 'cyberlab',
    learning: [
      'Network security concepts',
      'Penetration testing basics',
      'System hardening',
      'Security tool usage'
    ]
  },
  {
    id: 'homelab',
    title: 'Home Lab',
    description: 'An old laptop brought back as a home server. Jellyfin streams my movies and shows to every screen in the house, and a NAS share keeps all the files in one place.',
    focus: [
      'Turning old hardware into an always-on Linux server',
      'Jellyfin media server in Docker',
      'NAS file share over Samba',
      'Home network setup',
      'Keeping it running headless over SSH'
    ],
    status: 'ACTIVE',
    technologies: ['Linux', 'Docker', 'Jellyfin', 'Samba', 'SSH'],
    diagram: 'homelab',
    learning: [
      'Infrastructure management',
      'Self-hosting practices',
      'Network administration',
      'Container orchestration'
    ]
  },
  {
    id: 'hyprland-dots',
    title: 'Hyprland Dots',
    description: 'My daily-driver desktop. A fork of end-4/dots-hyprland with my own Quickshell sidebar tabs for media, emoji and live system stats, plus new keybinds, window rules and a drop-down scratchpad terminal.',
    focus: [
      'Writing Quickshell widgets in QML',
      'Live system stats: CPU, GPU, memory, temps',
      'Hyprland keybinds and window rules',
      'Drop-down scratchpad terminal',
      'Matugen colors from the wallpaper'
    ],
    status: 'ACTIVE',
    technologies: ['Hyprland', 'Quickshell', 'QML', 'Bash', 'Arch Linux'],
    link: 'https://github.com/Sukanth19/hyprland-dots',
    screenshots: [
      { src: '/lab/hyprland/systemsidebar.webp', caption: 'system tab: cpu, memory, gpu, temps, history graph and top processes' },
      { src: '/lab/hyprland/sidebar.webp', caption: 'media tab (super + a): player switcher, album art, seek bar' },
      { src: '/lab/hyprland/emoji.webp', caption: 'emoji tab (super + .): searchable picker with recents' },
      { src: '/lab/hyprland/scratchpadterminal.webp', caption: 'drop-down scratchpad terminal (super + `)' },
      { src: '/lab/hyprland/terminal.webp', caption: 'kitty' },
      { src: '/lab/hyprland/obsidian.webp', caption: 'obsidian, pinned to workspace 4 at 0.96 opacity' },
    ],
    learning: [
      'Desktop shell internals',
      'Declarative UI with QML',
      'Building on someone else\'s codebase'
    ]
  },
  {
    id: 'dev-tooling',
    title: 'Developer Tooling',
    description: 'Building CLI tools, code analyzers, and automation scripts to improve developer productivity.',
    focus: [
      'CLI tool development',
      'Code analysis utilities',
      'GitHub API integration',
      'Developer workflow automation',
      'Productivity tooling',
      'Script development'
    ],
    status: 'EXPERIMENT',
    technologies: ['Python', 'Bash', 'Node.js', 'GitHub API'],
    learning: [
      'Tool design principles',
      'API integration',
      'Automation patterns',
      'CLI UX design'
    ]
  }
]
