export type ProjectKind = 'grind' | 'git' | 'repo' | 'intern' | 'ghost';

export interface Project {
  id: ProjectKind;
  name: string;
  category: string;
  description: string;
  contribution: string;
  stack: string[];
  demo: string;
}

export const projects: Project[] = [
  {
    id: 'grind',
    name: 'Grind Arena',
    category: 'Coding dashboard',
    description: 'A shareable coding profile that brings practice across platforms into one view.',
    contribution: 'As co-founder, I helped verify solves against linked LeetCode and GeeksforGeeks accounts and improved the mobile layout.',
    stack: ['TypeScript', 'Playwright'],
    demo: 'https://grindarena.vercel.app/u/demo',
  },
  {
    id: 'git',
    name: 'GitQuest',
    category: 'Interactive learning',
    description: 'A hands-on Git learning game with a simulated terminal and a visual commit history.',
    contribution: 'I built the terminal practice flow and commit graph so beginners can experiment with Git commands safely.',
    stack: ['React', 'TypeScript', 'Vite'],
    demo: 'https://gitquest-three.vercel.app/',
  },
  {
    id: 'repo',
    name: 'RepoMind',
    category: 'Developer tools',
    description: 'A repository explorer for getting oriented in an unfamiliar codebase.',
    contribution: 'I built the file explorer and architecture view, with a backend connection for AI-assisted code explanations.',
    stack: ['TypeScript', 'Backend API'],
    demo: 'https://repomind-gamma.vercel.app/',
  },
  {
    id: 'intern',
    name: 'MicroIntern',
    category: 'Marketplace demo',
    description: 'A demo marketplace for students to explore short project briefs and application flows.',
    contribution: 'I implemented responsive layouts and fixed direct-link refresh behaviour. Listings and organisations use sample data.',
    stack: ['React', 'TypeScript', 'Vite', 'Firebase'],
    demo: 'https://microintern-azure.vercel.app/',
  },
  {
    id: 'ghost',
    name: 'GhostMode',
    category: 'Career exploration',
    description: 'Compare two career paths side by side, explore a roadmap for each and track the skills you want to build.',
    contribution: 'I built the comparison view and connected Google sign-in through Supabase so visitors can try the app as guests or return to a personal workspace.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    demo: 'https://ghostmode-nine.vercel.app/',
  },
];
