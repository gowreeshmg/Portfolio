export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  demoUrl?: string;
  hfUrl?: string;
  featured?: boolean;
  simulationType?: 'retinascan' | 'crashvision' | 'neurosense';
  status?: string;
}

export interface SkillItem {
  name: string;
  category: string;
  level: number;
  experience: string;
  iconName: string;
  tags: string[];
  highlight: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  skillsApplied: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreType: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  highlight?: string;
}

export const PERSONAL_INFO = {
  name: 'Gowreesh M G',
  title: 'AI & Deep Learning Engineer / Systems Architect',
  shortBio: 'B.Tech AI & ML student at Vidya Academy (KTU) engineering computer vision pipelines, neural ensembles, and sub-millisecond distributed web systems.',
  summary: 'B.Tech Artificial Intelligence & Machine Learning student with deep practical experience building end-to-end web applications, computer vision pipelines, and deep learning ensembles. Proficient in frontend engineering with React, Next.js, and modern 3D UI, alongside backend machine learning using Python, PyTorch, and TensorFlow.',
  location: 'Kerala, India',
  email: 'gowreeshgowri50@gmail.com',
  phone: '+91 7736531898',
  phoneDisplay: '+91 77365 31898',
  linkedin: 'https://linkedin.com/in/gowreesh-m-g-72b417383',
  github: 'https://github.com/gowreeshmg',
  education: 'B.Tech in Artificial Intelligence & Machine Learning — Vidya Academy of Science and Technology (KTU), 2023–Present | CGPA: 7.0',
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'crashvision',
    title: 'CrashVision AI',
    subtitle: 'Real-Time Spatio-Temporal Traffic Surveillance & Collision Anomaly Engine',
    category: 'Computer Vision & Edge AI',
    tagline: 'YOLOv8 + 3D-CNN temporal verification + SVM for accident severity prediction',
    description: 'An automated computer vision surveillance system that ingests live municipal traffic feeds, tracks vehicle acceleration vectors with YOLOv8, and leverages 3D Convolutional Neural Networks (3D-CNN) with an SVM classifier to predict collision severity and alert emergency responders in sub-120ms.',
    highlights: [
      'Engineered continuous live-stream pipeline processing high-density traffic feeds at 45+ FPS on edge hardware.',
      'Employed YOLOv8 for spatial bounding-box velocity tracking coupled with 3D-CNN spatio-temporal tensor analysis.',
      'Integrated an SVM scoring module to classify accident severity (Minor, Moderate, Critical) with 92.6% mAP.',
      'Dispatches automated alert payloads to emergency response channels within sub-second thresholds.'
    ],
    techStack: ['Python', 'YOLOv8', '3D-CNN', 'PyTorch', 'OpenCV', 'SVM', 'FastAPI'],
    metrics: [
      { label: 'Alert Dispatch', value: '<120ms' },
      { label: 'Edge Inference', value: '45+ FPS' },
      { label: 'Tracking Precision', value: '92.6% mAP' },
      { label: 'Severity Verification', value: '3D-CNN' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/CrashVision-AI',
    simulationType: 'crashvision',
    status: 'Production',
    featured: true,
  },
  {
    id: 'retinascan',
    title: 'RetinaScan',
    subtitle: 'Ensemble Diabetic Retinopathy Diagnostic Pipeline & Optical Saliency',
    category: 'Medical Computer Vision',
    tagline: 'CLAHE optical preprocessing pipeline & DenseNet201 deep learning ensemble',
    description: 'A clinical-grade diagnostic web application evaluating retinal conditions from fundus optical photography. Preprocesses optical artifacts using Contrast-Limited Adaptive Histogram Equalization (CLAHE) and classifies diabetic retinopathy stages using a DenseNet201 + ResNet ensemble with Grad-CAM explainability.',
    highlights: [
      'Developed an automated CLAHE preprocessing pipeline normalizing non-uniform illumination and vascular contrast.',
      'Architected a multi-scale DenseNet201 and PyTorch deep neural network ensemble for clinical stage grading.',
      'Generated real-time Grad-CAM saliency heatmaps highlighting microaneurysms and hemorrhages for clinician verification.',
      'Deployed on Hugging Face Spaces with Flask API for instant zero-install clinical access.'
    ],
    techStack: ['DenseNet201', 'PyTorch', 'TensorFlow', 'CLAHE', 'OpenCV', 'Flask', 'Hugging Face Spaces'],
    metrics: [
      { label: 'Ensemble Accuracy', value: '94.8%' },
      { label: 'Inference Latency', value: '<250ms' },
      { label: 'Saliency Maps', value: 'Grad-CAM' },
      { label: 'Architecture', value: 'DenseNet201' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/RetinaScan-AI',
    hfUrl: 'https://huggingface.co/spaces/gowreeshmg/RetinaScan',
    simulationType: 'retinascan',
    status: 'Live Demo',
    featured: true,
  },
  {
    id: 'ondotnext',
    title: 'OnDotNext',
    subtitle: 'Ultra-Low Latency Campus Transit Tracker & Distributed PWA',
    category: 'Distributed Systems & Web Engineering',
    tagline: 'Sub-40ms PWA campus tracker with Next.js 14, WebSockets & Upstash Redis',
    description: 'A high-performance Progressive Web Application providing sub-40ms real-time vehicle positioning and campus transit scheduling. Built on Next.js 14 App Router, Upstash Redis distributed caching, and edge-computed spatial routing for thousands of concurrent active students.',
    highlights: [
      'Achieved sub-40ms data replication using Upstash Redis distributed memory store and WebSocket streaming.',
      'Engineered an offline-first PWA caching strategy ensuring seamless tracking under weak cellular connectivity.',
      'Built reactive map rendering and arrival estimation algorithms optimizing campus commuter flow.',
      'Production deployment on Vercel Edge with zero downtime and automated geographic telemetry aggregation.'
    ],
    techStack: ['Next.js 14', 'TypeScript', 'Upstash Redis', 'WebSockets', 'Tailwind CSS', 'PWA', 'Vercel Edge'],
    metrics: [
      { label: 'Data Latency', value: '<40ms' },
      { label: 'Cache Hit Rate', value: '99.4%' },
      { label: 'Framework', value: 'Next.js 14' },
      { label: 'State Sync', value: 'Upstash Redis' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/OnDotNext',
    featured: true,
  },
  {
    id: 'irdos',
    title: 'IRDOS',
    subtitle: 'Intelligent Railway Dispatch & Fleet Optimization System',
    category: 'Systems Architecture & Operations Research',
    tagline: 'Fleet dispatch & schedule optimization algorithm for Kochi Metro Rail network',
    description: 'A mathematical optimization and algorithmic fleet dispatch engine designed for the Kochi Metro Rail network. Solves multi-train turnaround constraints, minimizes deadhead mileage, and balances passenger volume spikes through graph search heuristics and dynamic timetable rescheduling.',
    highlights: [
      'Formulated constrained optimization heuristics reducing rail turnback latency and energy consumption by 14%.',
      'Engineered dynamic timetable adjustment responding in real time to platform sensor telemetry and delay cascades.',
      'Constructed interactive dispatch simulation topology visualizing block occupancy and headway margins.',
      'Benchmarked against synthetic Kochi Metro corridor demands with zero algorithmic deadlocks.'
    ],
    techStack: ['Python', 'Operations Research', 'Graph Algorithms', 'FastAPI', 'NumPy', 'Docker'],
    metrics: [
      { label: 'Energy Optimization', value: '-14%' },
      { label: 'Dispatch Latency', value: '<60ms' },
      { label: 'Network Integrity', value: '100%' },
      { label: 'Target Corridor', value: 'Kochi Metro' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/IRDOS-Dispatch',
    featured: true,
  }
];

export const PROJECTS = FEATURED_PROJECTS;

export const WORK_HISTORY: ExperienceItem[] = [
  {
    role: 'AI Intern',
    company: 'PACELAB',
    location: 'Kochi, Kerala',
    period: 'Internship Engagement',
    type: 'Internship',
    description: [
      'Developed active machine learning models, executed end-to-end data cleaning with Pandas/NumPy.',
      'Engineered predictive domain features and mastered ROC-AUC/F1 evaluation strategies.',
      'Generated relevant feature visualizations to communicate analytical findings.'
    ],
    skillsApplied: ['Machine Learning', 'Data Preprocessing', 'Pandas', 'NumPy', 'Model Evaluation']
  },
  {
    role: 'Data Science Intern',
    company: 'TechMagi',
    location: 'Kochi, Kerala',
    period: 'Internship Engagement',
    type: 'Internship',
    description: [
      'Completed targeted data science training, converting theoretical algorithms into production Python models.',
      'Benchmarked predictive validation metrics on structured enterprise datasets.'
    ],
    skillsApplied: ['Python', 'Predictive Modeling', 'Data Analytics', 'scikit-learn']
  },
  {
    role: 'Data Operator',
    company: 'Cherpu Block Panchayat',
    location: 'Kerala, India',
    period: 'Sep 2024',
    type: 'Project Engagement',
    description: [
      'Managed and processed critical administrative records for a governmental initiative, ensuring 100% structured data integrity.'
    ],
    skillsApplied: ['Data Operations', 'Quality Assurance', 'Administrative Systems']
  }
];

export const EXPERIENCES = WORK_HISTORY;

export const ACADEMICS: EducationItem[] = [
  {
    degree: 'B.Tech in Artificial Intelligence & Machine Learning',
    institution: 'Vidya Academy of Science and Technology (KTU)',
    period: '2023 – Present',
    score: '7.0 CGPA',
    scoreType: 'CGPA',
    details: 'Focus on Neural Architectures, Computer Vision, Pattern Recognition, and Distributed Software.'
  },
  {
    degree: 'Higher Secondary (CBSE - Computer Science)',
    institution: 'Nirmal Jyothi Central School',
    period: '2021 – 2023',
    score: '75.4%',
    scoreType: 'Percentage',
    details: 'Coursework in Physics, Mathematics, and Object-Oriented Programming.'
  },
  {
    degree: 'Secondary School Examination (CBSE)',
    institution: 'Nirmal Jyothi Central School',
    period: '2020 – 2021',
    score: '81.8%',
    scoreType: 'Percentage',
    details: 'Strong foundational performance in Mathematics and Physical Sciences.'
  }
];

export const EDUCATION = ACADEMICS;

export const SKILLS: SkillItem[] = [
  {
    name: 'PyTorch',
    category: 'AI & Deep Learning',
    level: 92,
    experience: 'Core Framework',
    iconName: 'Flame',
    tags: ['Ensembles', 'Tensors', 'Vision Backbones'],
    highlight: 'Built custom ensemble architectures and retinal diagnostic classifiers'
  },
  {
    name: 'TensorFlow / Keras',
    category: 'AI & Deep Learning',
    level: 86,
    experience: 'Deep Learning',
    iconName: 'Cpu',
    tags: ['CNNs', 'Transfer Learning', 'Model Export'],
    highlight: 'Implemented convolutional networks and multi-model feature integration'
  },
  {
    name: 'Computer Vision (OpenCV)',
    category: 'Computer Vision',
    level: 94,
    experience: 'Image & Video',
    iconName: 'Eye',
    tags: ['CLAHE', 'Morphological Transforms', 'Contours'],
    highlight: 'Advanced optical preprocessing pipelines and real-time camera stream handling'
  },
  {
    name: 'YOLOv8 & 3D-CNN',
    category: 'Computer Vision',
    level: 90,
    experience: 'Object Tracking',
    iconName: 'Crosshair',
    tags: ['Spatial Tracking', 'Spatio-Temporal', 'mAP Optimization'],
    highlight: 'High-speed vehicular tracking and temporal anomaly detection in CrashVision'
  },
  {
    name: 'React.js & Next.js 14',
    category: 'Frontend Engineering',
    level: 92,
    experience: 'Modern Web Apps',
    iconName: 'Layers',
    tags: ['App Router', 'Server Components', 'PWA'],
    highlight: 'Sub-40ms PWA campus tracker and interactive real-time interfaces'
  },
  {
    name: 'Three.js & WebGL',
    category: 'Frontend Engineering',
    level: 88,
    experience: '3D Graphics',
    iconName: 'Box',
    tags: ['R3F', 'Drei', 'Shaders', 'HDRI Environments'],
    highlight: 'Photorealistic 360 spatial lab fly-throughs and camera spline choreography'
  },
  {
    name: 'Python & FastAPI',
    category: 'Backend & Data',
    level: 94,
    experience: 'Backend Services',
    iconName: 'Code',
    tags: ['AsyncIO', 'RESTful APIs', 'Model Serving'],
    highlight: 'Serving low-latency ML inferences and multi-client streaming APIs'
  },
  {
    name: 'Upstash Redis & SQL',
    category: 'Backend & Data',
    level: 85,
    experience: 'Databases & Caching',
    iconName: 'Database',
    tags: ['Distributed Cache', 'Key-Value', 'Query Tuning'],
    highlight: 'High-throughput real-time state synchronization in OnDotNext'
  },
  {
    name: 'Docker & Vercel',
    category: 'DevOps & Deployment',
    level: 90,
    experience: 'Cloud & Containerization',
    iconName: 'Container',
    tags: ['Edge Functions', 'CUDA Containers', 'CI/CD'],
    highlight: 'Containerizing complex C++/Python vision pipelines and zero-downtime edge deploys'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Python 3.4.3 Training',
    issuer: 'Infosys Springboard',
    category: 'Programming',
    highlight: 'Advanced Python idioms, functional paradigms, and data structures'
  },
  {
    title: 'HTML Training',
    issuer: 'Infosys Springboard',
    category: 'Web',
    highlight: 'Semantic web standards, accessibility, and modern document layout'
  },
  {
    title: 'PHP and MySQL Training',
    issuer: 'Infosys Springboard',
    category: 'Web',
    highlight: 'Relational database querying, schema design, and server-side logic'
  },
  {
    title: 'Artificial Intelligence Specialization',
    issuer: 'Pacelab',
    category: 'AI/ML',
    highlight: 'Supervised & unsupervised model engineering, feature selection'
  },
  {
    title: 'Data Science with Python',
    issuer: 'TechMaggi',
    category: 'Data Science',
    highlight: 'Exploratory data analysis, predictive statistical models'
  },
  {
    title: 'Artificial Intelligence Masterclass',
    issuer: 'Persevex',
    category: 'AI/ML',
    highlight: 'Neural network architectures and real-world applied AI solutions'
  }
];

export const TERMINAL_COMMANDS: Record<string, string> = {
  help: `AVAILABLE COMMANDS:
  • whoami      - Executive summary & credentials
  • crashvision - YOLOv8 + 3D-CNN accident detection
  • retinascan  - DenseNet201 + CLAHE ophthalmology pipeline
  • ondotnext   - Sub-40ms PWA campus tracker with Next.js 14
  • irdos       - Kochi Metro Rail fleet dispatch optimization
  • contact     - Communication channels & coordinates
  • clear       - Wipe terminal output buffer`,
  whoami: `${PERSONAL_INFO.name}\n${PERSONAL_INFO.title}\n${PERSONAL_INFO.shortBio}\nLocation: ${PERSONAL_INFO.location}`,
  crashvision: `CrashVision AI: YOLOv8 spatial tracking + 3D-CNN temporal verification + SVM severity prediction (<120ms alert dispatch).`,
  retinascan: `RetinaScan: Diabetic retinopathy diagnosis with CLAHE image enhancement and DenseNet201 (94.8% accuracy).`,
  ondotnext: `OnDotNext: Sub-40ms campus transit tracker with Next.js 14 App Router and Upstash Redis.`,
  irdos: `IRDOS: Constrained graph optimization algorithm reducing rail turnback latency and energy consumption by 14%.`,
  contact: `Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phoneDisplay} | GitHub: ${PERSONAL_INFO.github}`,
};
