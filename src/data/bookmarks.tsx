import { 
  Code2, 
  Database, 
  Palette, 
  BookOpen, 
  Zap, 
  Github, 
  Globe,
  Terminal,
  Cpu,
  Shield,
  Play,
  GraduationCap,
  Languages,
  Users,
  Video,
  Mail,
  MessageCircle
} from 'lucide-react';

export const bookmarksData = {
  development: [
    {
      title: "GitHub",
      url: "https://github.com",
      description: "Code repositories, collaboration and version control",
      icon: <Github size={20} />
    },
    {
      title: "Stack Overflow",
      url: "https://stackoverflow.com",
      description: "The world's largest programming community",
      icon: <Code2 size={20} />
    },
    {
      title: "MDN Web Docs",
      url: "https://developer.mozilla.org",
      description: "Complete documentation for web technologies",
      icon: <BookOpen size={20} />
    },
    {
      title: "Can I Use",
      url: "https://caniuse.com",
      description: "Web feature compatibility across browsers",
      icon: <Globe size={20} />
    },
    {
      title: "Roadmap.sh",
      url: "https://roadmap.sh",
      description: "Step-by-step guides and paths to learn technologies",
      icon: <GraduationCap size={20} />
    },
    {
      title: "Dev.to",
      url: "https://dev.to",
      description: "Social network and community for software developers",
      icon: <Users size={20} />
    },
    {
      title: "Regex101",
      url: "https://regex101.com",
      description: "Regular expression tester and explanation tool",
      icon: <Terminal size={20} />
    },
    {
      title: "CodePen",
      url: "https://codepen.io",
      description: "Online code editor and front-end environment",
      icon: <Zap size={20} />
    }
  ],
  tools: [
    {
      title: "Vercel",
      url: "https://vercel.com",
      description: "Deploy and hosting for modern web applications",
      icon: <Zap size={20} />
    },
    {
      title: "Figma",
      url: "https://figma.com",
      description: "Collaborative cloud-based design tool",
      icon: <Palette size={20} />
    },
    {
      title: "Railway",
      url: "https://railway.app",
      description: "Deploy applications and databases",
      icon: <Database size={20} />
    },
    {
      title: "Repl.it",
      url: "https://replit.com",
      description: "Online IDE for multiple programming languages",
      icon: <Terminal size={20} />
    }
  ],
  resources: [
    {
      title: "Tailwind CSS",
      url: "https://tailwindcss.com",
      description: "Utility-first CSS framework for rapid development",
      icon: <Palette size={20} />
    },
    {
      title: "React Docs",
      url: "https://react.dev",
      description: "Official React documentation",
      icon: <Code2 size={20} />
    },
    {
      title: "TypeScript",
      url: "https://www.typescriptlang.org",
      description: "JavaScript with static typing",
      icon: <Cpu size={20} />
    },
    {
      title: "Next.js",
      url: "https://nextjs.org",
      description: "React framework for production",
      icon: <Zap size={20} />
    }
  ],
  security: [
    {
      title: "OWASP",
      url: "https://owasp.org",
      description: "Web application security project",
      icon: <Shield size={20} />
    },
    {
      title: "HackerOne",
      url: "https://hackerone.com",
      description: "Bug bounty and security platform",
      icon: <Shield size={20} />
    }
  ],
  learning: [
    {
      title: "YouTube",
      url: "https://youtube.com",
      description: "Video tutorials, courses and educational content",
      icon: <Play size={20} />
    },
    {
      title: "Duolingo",
      url: "https://duolingo.com",
      description: "Learn languages with interactive lessons",
      icon: <Languages size={20} />
    }
  ],
  entertainment: [
    {
      title: "Facebook",
      url: "https://facebook.com",
      description: "Social networking and community",
      icon: <Users size={20} />
    },
    {
      title: "TikTok",
      url: "https://tiktok.com",
      description: "Short-form video entertainment",
      icon: <Video size={20} />
    }
  ],
  productivity: [
    {
      title: "Gmail",
      url: "https://gmail.com",
      description: "Google email service",
      icon: <Mail size={20} />
    },
    {
      title: "Outlook",
      url: "https://outlook.com",
      description: "Microsoft email and calendar",
      icon: <Mail size={20} />
    }
  ],
  communication: [
    {
      title: "Discord",
      url: "https://discord.com",
      description: "Voice, video and text communication",
      icon: <MessageCircle size={20} />
    }
  ]
};