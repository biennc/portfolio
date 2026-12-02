export const personalInfo = {
  name: 'Nguyen Cong Bien',
  shortName: 'Bien',
  role: 'Software Engineer',
  tagline: 'Full-Stack Web & Mobile Engineer',
  email: 'biennguyen3428@gmail.com',
  location: 'Da Nang, Vietnam',
  coordinates: {
    lat: 16.0544,
    lng: 108.2022,
  },
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nguyencongbien',
      icon: '/assets/linkedin.svg',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/bien.nguyencong.9083',
      icon: '/assets/facebook.svg',
    },
    {
      name: 'Email',
      href: 'mailto:biennguyen3428@gmail.com',
      icon: '/assets/mail.svg',
    },
  ],
};

export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Work',
    href: '#work',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [];

export const myProjects = [
  {
    title: 'Pathomics Health — Healthcare E-Commerce & Portals',
    desc: 'A healthcare e-commerce and service ecosystem at HeySheep JSC enabling customers to order health products, purchase PathGene tests, and book appointments across web and mobile, while staff, consultants, and partners manage operations through dedicated portals.',
    subdesc:
      'Built end-to-end with React.js, Next.js, Tailwind CSS, MUI, Node.js, Express.js, Flutter, Firebase, Google Cloud Platform, and Stripe, with CI/CD storefront deployment and a team AI coding agent workflow.',
    href: null,
    linkLabel: 'Production System • HeySheep JSC',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/project-pathomics.svg',
    logoStyle: {
      backgroundColor: '#60f5a1',
      background:
        'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
      border: '0.2px solid rgba(208, 213, 221, 1)',
      boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'Next.js',
        path: '/assets/nextjs.svg',
      },
      {
        id: 2,
        name: 'Node.js',
        path: '/assets/nodejs.svg',
      },
      {
        id: 3,
        name: 'Flutter',
        path: '/assets/flutter.svg',
      },
      {
        id: 4,
        name: 'Firebase',
        path: '/assets/firebase.svg',
      },
    ],
  },
  {
    title: 'Story Video — AI Media Automation Pipeline',
    desc: 'An automated end-to-end pipeline built at Fancy Media that converts raw story text into narrated videos with synchronized characters, scenes, and voiceover using Gemini, Veo3, ElevenLabs TTS, FFmpeg, and Selenium automation.',
    subdesc:
      'Architected with Python, FastAPI, MongoDB, React, Tailwind CSS, and Socket.IO featuring retry logic, DOM fallback detection, priority queue scheduling, and a real-time job monitoring dashboard.',
    href: null,
    linkLabel: 'Internal Pipeline • Fancy Media',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-storyvideo.svg',
    logoStyle: {
      backgroundColor: '#1C1A43',
      border: '0.2px solid #252262',
      boxShadow: '0px 0px 60px 0px #635BFF4D',
    },
    spotlight: '/assets/spotlight5.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/python.svg',
      },
      {
        id: 2,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 3,
        name: 'TailwindCSS',
        path: '/assets/tailwindcss.png',
      },
    ],
  },
  {
    title: 'LearnHub — AI-Powered Learning Platform',
    desc: 'A modern online programming learning platform integrating a Retrieval-Augmented Generation (RAG) AI chatbot for semantic course search, personalized guidance, course purchasing, and dynamic content management.',
    subdesc:
      'Built with Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, Socket.IO, MongoDB, ChromaDB vector store, Redis caching, and Stripe payment integration.',
    href: 'https://github.com/trangiabao2003/LMS-B',
    linkLabel: 'View on GitHub',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/project-learnhub.svg',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'Next.js',
        path: '/assets/nextjs.svg',
      },
      {
        id: 2,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 3,
        name: 'Node.js',
        path: '/assets/nodejs.svg',
      },
      {
        id: 4,
        name: 'TailwindCSS',
        path: '/assets/tailwindcss.png',
      },
    ],
  },
  {
    title: 'Edumentum — Smart Learning & Roadmap Platform',
    desc: 'A comprehensive learning support system offering personalized study roadmaps, task and course management, interactive community features, and smart analytics for both teachers and students.',
    subdesc:
      'Built with Next.js 15, React, TypeScript, Tailwind CSS on the frontend and Spring Boot, PostgreSQL, and Redis on the backend with clean RESTful API architecture.',
    href: 'https://edumentum.vercel.app/vi',
    linkLabel: 'Check Live Site',
    texture: '/textures/project/project4.mp4',
    logo: '/assets/project-edumentum.svg',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'Next.js',
        path: '/assets/nextjs.svg',
      },
      {
        id: 2,
        name: 'TypeScript',
        path: '/assets/typescript.png',
      },
      {
        id: 3,
        name: 'Spring Boot',
        path: '/assets/spring.svg',
      },
      {
        id: 4,
        name: 'TailwindCSS',
        path: '/assets/tailwindcss.png',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'HeySheep JSC',
    pos: 'Software Engineer (Full-Stack)',
    duration: '04/2026 - Present',
    title:
      'Building and shipping Pathomics Health across web portals (React/Next.js), customer storefront (Stripe + CI/CD), Flutter mobile app, and Node.js/Express + Firebase/GCP backend. Also configured the team AI coding agent workflow (rules, skills, MCP).',
    icon: '/assets/work-heysheep.svg',
    animation: 'victory',
  },
  {
    id: 2,
    name: 'Fancy Media',
    pos: 'Intern Python Developer',
    duration: '03/2026 - 04/2026',
    title:
      'Built Story Video — an automated AI media production pipeline using Python, FastAPI, Selenium, Gemini, ElevenLabs TTS, FFmpeg, and MongoDB, paired with a real-time React + Socket.IO monitoring dashboard.',
    icon: '/assets/work-fancy.svg',
    animation: 'clapping',
  },
  {
    id: 3,
    name: 'K-Tech College 2025',
    pos: 'Intern Web Developer',
    duration: '06/2025 - 09/2025',
    title:
      'Developed full-stack web features during the K-Tech College 2025 internship program, collaborating in an Agile team on responsive UI components and RESTful backend APIs.',
    icon: '/assets/work-ktech.svg',
    animation: 'salute',
  },
];
