import {
  ProjectItem,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  CertificationItem,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Gowreesh M G',
  initials: 'GM',
  role: 'Web, UI/UX Designer & AI/ML Developer',
  focusLabel: 'Web & UI/UX Design',
  location: 'Kerala, India',
  email: 'gowreeshgowri50@gmail.com',
  phone: '+917736531898',
  phoneDisplay: '+91 7736531898',
  linkedin: 'https://linkedin.com/in/gowreesh-m-g-72b417383',
  github: 'https://github.com/gowreeshmg',
  summary:
    'B.Tech Artificial Intelligence & Machine Learning student with practical experience building web applications, interactive UI/UX experiences, and computer vision projects. Familiar with frontend development using Next.js, React, and Tailwind CSS, and backend machine learning work using Python, PyTorch, and TensorFlow. Comfortable taking projects from local development to deployment using Docker and Vercel.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'coca-cola',
    number: '01',
    title: 'Coca-Cola 3D Experience',
    subtitle: 'Interactive 3D Brand Showcase & Scroll Storytelling',
    category: 'Web & UI/UX',
    description:
      'A 700vh interactive 3D web experience built with Next.js, React Three Fiber, GSAP, and Lenis—featuring a custom GLTF Coca-Cola can with splashing bubble physics, smooth camera choreography, and editorial BentoGrid storytelling.',
    highlights: [
      'Built a 700vh scroll-driven 3D canvas using React Three Fiber, Three.js, and GSAP ScrollTrigger.',
      'Integrated a custom 3D GLTF Coca-Cola can model with dynamic lighting and floating ice/bubble particle effects.',
      'Combined Lenis smooth scroll with responsive BentoGrid, VideoSection, and OverlayUI components.',
      'Deployed live on Vercel with Next.js App Router and Tailwind CSS v4.',
    ],
    techStack: ['Next.js', 'Three.js', 'React Three Fiber', 'GSAP', 'Lenis', 'Tailwind CSS'],
    githubUrl: 'https://github.com/gowreeshmg/Coca-Cola',
    liveUrl: 'https://coca-cola-sigma-one.vercel.app',
    image: '/projects/coca-cola.png',
    featured: true,
  },
  {
    id: 'retinascan',
    number: '02',
    title: 'RetinaScan',
    subtitle: 'AI-Based Eye Image Analysis System',
    category: 'AI & Vision',
    description:
      'An AI-based web application developed using Flask to analyze eye images and evaluate retinal conditions, featuring an optical enhancement pipeline, PyTorch + TensorFlow ensemble, and Hugging Face Spaces deployment.',
    highlights: [
      'Developed an AI-based web application using Flask to analyze eye images and evaluate retinal conditions.',
      'Built an image enhancement pipeline to preprocess raw optical data for accurate classifier evaluation.',
      'Implemented an ensemble machine learning architecture to classify retinal features using PyTorch and TensorFlow.',
      'Deployed the full application and models to Hugging Face Spaces to provide accessible real-time inference to users.',
    ],
    techStack: ['Flask', 'Python', 'PyTorch', 'TensorFlow', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/gowreeshmg/RetinaScan',
    liveUrl: 'https://webapp1-retinascan.hf.space/',
    image: '/projects/retinascan.png',
    featured: true,
  },
  {
    id: 'neurosense',
    number: '03',
    title: 'NeuroSense AI',
    subtitle: 'Dual-Modality Mental Health Detection System',
    category: 'AI & Vision',
    description:
      'Analyzes user text, voice recordings, or both simultaneously to assess psychological states and screen for stress, anxiety, depression, emotional distress, or baseline calm—combining a Vercel glassmorphism frontend with Hugging Face inference, LIME/SHAP explainability, and an edge-AI CBT assistant.',
    highlights: [
      'Analyzes user text, voice recordings, or both simultaneously to assess psychological states and screen for stress, anxiety, depression, emotional distress, or baseline calm.',
      'Developed a FastAPI and Tailwind CSS web app for dual-modality voice and narrative stress analysis.',
      'Engineered a rank-based ML ensemble with LIME and SHAP for explainable feature attributions.',
      'Integrated an edge-AI CBT assistant for secure, real-time psychological reframing and clinical evaluations.',
    ],
    techStack: ['FastAPI', 'Tailwind CSS', 'scikit-learn', 'OpenAI Whisper', 'LIME', 'SHAP'],
    githubUrl: 'https://github.com/gowreeshmg/Neurosense-AI',
    liveUrl: 'https://neurosense-ai.vercel.app',
    image: '/projects/neurosense.png',
    featured: true,
  },
  {
    id: 'kalyan-jewellers',
    number: '04',
    title: 'Kalyan Jewellers',
    subtitle: 'Luxury Editorial E-Commerce UI & 3D Tilt Showcase',
    category: 'Web & UI/UX',
    description:
      'A responsive luxury jewelry storefront recreates the premium Kalyan Jewellers digital experience—built from scratch with interactive 3D tilt product cards, velocity marquee loading, and curated jewelry & bridal photography.',
    highlights: [
      'Designed and built interactive 3D tilt product cards reacting smoothly to pointer movement.',
      'Engineered a velocity-driven scrolling marquee loading experience with custom editorial layouts.',
      'Built custom responsive components in React, Tailwind CSS, Framer Motion, and Lucide Icons.',
      'Deployed live on Vercel with fast asset delivery across desktop and mobile viewports.',
    ],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Vercel'],
    githubUrl: 'https://github.com/gowreeshmg/Kalyan-Jewellers',
    liveUrl: 'https://kalyan-jewellers-nine.vercel.app',
    image: '/projects/kalyan-jewellers.png',
    featured: true,
  },
  {
    id: 'crashvision',
    number: '05',
    title: 'CrashVision AI',
    subtitle: 'Traffic Video Analytics System',
    category: 'AI & Vision',
    description:
      'An automated computer vision surveillance system monitoring live camera feeds to detect vehicular accidents and alert operators for faster emergency response using YOLOv8 spatial tracking and 3D-CNN temporal anomaly analysis.',
    highlights: [
      'Engineered an automated surveillance system that monitors live camera feeds to detect vehicular accidents and instantly alert operators for faster emergency response.',
      'Developed a web application for real-time traffic video analytics and accident detection.',
      'Implemented YOLOv8 for spatial vehicle tracking and 3D-CNNs for temporal anomaly analysis.',
      'Built data processing scripts and interactive dashboard components for live traffic monitoring.',
    ],
    techStack: ['Python', 'YOLOv8', '3D-CNN', 'OpenCV'],
    githubUrl: 'https://github.com/gowreeshmg',
    featured: true,
  },
  {
    id: 'carnage',
    number: '06',
    title: 'CARNAGE',
    subtitle: 'AI-Powered Automotive Showcase PWA',
    category: 'Web & UI/UX',
    description:
      'An editorial automotive showcase PWA featuring seven AI-powered electric and luxury machines (BYD Seal, BMW X7, MG Cyberster, Range Rover Velar, Tesla Model Y, BYD Sealion, BYD eMAX 7) with responsive fleet exploration.',
    highlights: [
      'Crafted a bold automotive dark-editorial UI with responsive fleet cards and installable PWA manifest.',
      'Integrated high-resolution vehicle imagery and smooth navigation across vehicle intelligence specs.',
      'Deployed to Vercel with custom app icons and offline-capable web manifest.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'PWA', 'Vercel'],
    githubUrl: 'https://github.com/gowreeshmg/CARNAGE',
    liveUrl: 'https://carnage-gamma.vercel.app',
    image: '/projects/carnage.png',
    featured: false,
  },
  {
    id: 'pen-fight',
    number: '07',
    title: 'Pen Fight',
    subtitle: 'Physics-Powered Multiplayer Tabletop Game',
    category: 'Interactive & Games',
    description:
      'A nostalgic school-edition tabletop Pen Fight game built in Next.js and Matter.js rigid-body physics—supporting 2 to 4 players, custom pen specs (Parker, Reynolds, Butterflow, Gripper), and multiple desk arenas.',
    highlights: [
      'Built 2D rigid-body collision physics and flick mechanics using Matter.js and Zustand state management.',
      'Created multi-player setup (2–4 players), custom pen selection, and textured arenas (Desk, Exam Hall, Glass Table).',
      'Deployed as a responsive Next.js TypeScript PWA on Vercel.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Matter.js', 'Zustand', 'Tailwind CSS'],
    githubUrl: 'https://github.com/gowreeshmg/Pen-Fight',
    liveUrl: 'https://pen-wars.vercel.app',
    image: '/projects/pen-fight.png',
    featured: false,
  },
  {
    id: 'cinematch',
    number: '08',
    title: 'CineMatch',
    subtitle: 'Intelligent Movie Recommendation App',
    category: 'Web & UI/UX',
    description:
      'A sleek movie discovery and recommendation web application combining a Python backend with a crisp streaming-inspired frontend to match users with curated classics and personalized film picks.',
    highlights: [
      'Built an interactive recommendation UI showcasing featured films, match scores, and trending classics.',
      'Integrated Python recommendation logic (`app.py`) with responsive HTML/CSS/JS frontend deployed on Vercel.',
    ],
    techStack: ['Python', 'HTML', 'CSS', 'JavaScript', 'Vercel'],
    githubUrl: 'https://github.com/gowreeshmg/CineMatch',
    liveUrl: 'https://cine-match-smoky.vercel.app',
    image: '/projects/cinematch.png',
    featured: false,
  },
  {
    id: 'aaraanu-imposter',
    number: '09',
    title: 'Aaraanu Imposter?',
    subtitle: 'Malayalam Edition Social Party Deduction Game',
    category: 'Interactive & Games',
    description:
      'A fast-paced mobile-first social deduction party game ("Find the fake!") featuring custom character artwork, role-swipe reveal cards, and curated local & international word packs.',
    highlights: [
      'Designed an engaging mobile-first card-swipe reveal interface and playful visual identity.',
      'Built custom game logic, category word packs, and installable PWA assets deployed on Vercel.',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'PWA', 'Vercel'],
    githubUrl: 'https://github.com/gowreeshmg/Aaraanu-Imposter',
    liveUrl: 'https://aaraanu-imposter.vercel.app',
    image: '/projects/aaraanu-imposter.png',
    featured: false,
  },
  {
    id: 'retail-forecasting',
    number: '10',
    title: 'Retail Sales Forecasting',
    subtitle: 'Time-Series Analytics & XGBoost Dashboard',
    category: 'Data & ML',
    description:
      'An interactive retail demand forecasting application built with Python, Streamlit, XGBoost, Statsmodels seasonal decomposition, and Plotly visualizations for data-driven inventory insights.',
    highlights: [
      'Implemented seasonal time-series decomposition using Statsmodels and predictive forecasting via XGBoost.',
      'Built interactive Plotly trend charts and multi-parameter controls in a responsive Streamlit dashboard.',
    ],
    techStack: ['Python', 'Streamlit', 'XGBoost', 'Plotly', 'Statsmodels', 'Pandas'],
    githubUrl: 'https://github.com/gowreeshmg/Retail_Sales_Forecasting',
    featured: false,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core scripting, querying & markup',
    items: ['Python', 'SQL', 'HTML/CSS'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Modern reactive UI & UX interfaces',
    items: ['Next.js', 'React', 'Tailwind CSS'],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Neural architectures & modeling',
    items: ['PyTorch', 'TensorFlow'],
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    subtitle: 'Spatial tracking & image pipelines',
    items: ['OpenCV', 'YOLOv8'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'APIs & low-latency state storage',
    items: ['Flask', 'Upstash Redis'],
  },
  {
    id: 'devops',
    title: 'Deployment, DevOps & Tools',
    subtitle: 'Containers, hosting & version control',
    items: ['Docker', 'Vercel', 'Hugging Face Spaces', 'Git', 'GitHub'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'AI Intern',
    company: 'PACELAB',
    location: 'Kochi, Kerala',
    period: 'Internship',
    type: 'Internship',
    bullets: [
      'Completed foundational training in AI and machine learning principles, applying core concepts to build active models.',
      'Executed data cleaning and exploratory data analysis on structured datasets utilizing Pandas and NumPy.',
      'Trained and validated baseline machine learning algorithms to assess predictive accuracy and master evaluation metrics.',
      'Engineered relevant features and generated data visualizations to uncover underlying patterns and communicate analytical findings.',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'EDA', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    role: 'Data Science Intern',
    company: 'TechMagi',
    location: 'Kochi, Kerala',
    period: 'Internship',
    type: 'Internship',
    bullets: [
      'Completed targeted training in data science and machine learning, translating core concepts into functional Python models.',
      'Conducted exploratory data analysis and foundational data preprocessing on structured datasets using Pandas and NumPy.',
      'Developed and evaluated baseline predictive models to benchmark algorithmic accuracy and validation strategies.',
    ],
    tags: ['Python', 'Data Preprocessing', 'Pandas', 'NumPy', 'Predictive Modeling'],
  },
  {
    role: 'Data Operator',
    company: 'Cherpu Block Panchayat',
    location: 'Kerala, India',
    period: 'Sep 2024',
    type: 'Experience',
    bullets: [
      'Managed and processed data for a government project, ensuring accuracy and organization of records.',
    ],
    tags: ['Data Management', 'Record Organization', 'Quality Assurance'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Artificial Intelligence and Machine Learning',
    institution: 'Vidya Academy of Science and Technology (KTU)',
    period: '2023 – Present',
    score: 'CGPA: 7',
  },
  {
    degree: 'Higher Secondary (CBSE – Computer Science)',
    institution: 'Nirmal Jyothi Central School',
    period: '2021 – 2023',
    score: '75.4%',
  },
  {
    degree: 'Secondary (CBSE)',
    institution: 'Nirmal Jyothi Central School',
    period: '2020 – 2021',
    score: '81.8%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Python 3.4.3 Training',
    issuer: 'Infosys Springboard',
    category: 'Programming',
  },
  {
    title: 'HTML Training',
    issuer: 'Infosys Springboard',
    category: 'Web Development',
  },
  {
    title: 'PHP and MySQL Training',
    issuer: 'Infosys Springboard',
    category: 'Backend & SQL',
  },
  {
    title: 'Artificial Intelligence',
    issuer: 'Pacelab',
    category: 'AI / ML',
  },
  {
    title: 'Data Science with Python',
    issuer: 'TechMaggi',
    category: 'Data Science',
  },
  {
    title: 'Artificial Intelligence',
    issuer: 'Persevex',
    category: 'AI / ML',
  },
];
