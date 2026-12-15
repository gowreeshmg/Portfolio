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
  role: 'AI/ML Student & Full-Stack Developer',
  location: 'Kerala, India',
  email: 'gowreeshgowri50@gmail.com',
  phone: '+917736531898',
  phoneDisplay: '+91 7736531898',
  linkedin: 'https://linkedin.com/in/gowreesh-m-g-72b417383',
  github: 'https://github.com/gowreeshmg',
  summary:
    'B.Tech Artificial Intelligence & Machine Learning student with practical experience building web applications and computer vision projects. Familiar with frontend development using Next.js, React, and Tailwind CSS, and backend machine learning work using Python, PyTorch, and TensorFlow. Comfortable taking projects from local development to deployment using Docker and Vercel.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'retinascan',
    number: '01',
    title: 'RetinaScan',
    subtitle: 'AI-Based Eye Image Analysis System',
    category: 'Medical Computer Vision',
    description:
      'An AI-based web application developed with Flask to analyze eye images and evaluate retinal conditions through optical image enhancement and an ensemble PyTorch + TensorFlow architecture.',
    highlights: [
      'Developed an AI-based web application using Flask to analyze eye images and evaluate retinal conditions.',
      'Built an image enhancement pipeline to preprocess raw optical data for accurate classifier evaluation.',
      'Implemented an ensemble machine learning architecture to classify retinal features using PyTorch and TensorFlow.',
      'Deployed the full application and models to Hugging Face Spaces to provide accessible real-time inference to users.',
    ],
    techStack: ['Flask', 'Python', 'PyTorch', 'TensorFlow', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/gowreeshmg',
    hfUrl: 'https://huggingface.co/spaces',
  },
  {
    id: 'crashvision',
    number: '02',
    title: 'CrashVision AI',
    subtitle: 'Traffic Video Analytics System',
    category: 'Real-Time Video Analytics',
    description:
      'An automated surveillance system monitoring live camera feeds to detect vehicular accidents and alert operators for faster emergency response using YOLOv8 spatial tracking and 3D-CNN temporal anomaly analysis.',
    highlights: [
      'Engineered an automated surveillance system that monitors live camera feeds to detect vehicular accidents and instantly alert operators for faster emergency response.',
      'Developed a web application for real-time traffic video analytics and accident detection.',
      'Implemented YOLOv8 for spatial vehicle tracking and 3D-CNNs for temporal anomaly analysis.',
      'Built data processing scripts and interactive dashboard components for live traffic monitoring.',
    ],
    techStack: ['Python', 'YOLOv8', '3D-CNN', 'OpenCV'],
    githubUrl: 'https://github.com/gowreeshmg',
  },
  {
    id: 'neurosense',
    number: '03',
    title: 'NeuroSense AI',
    subtitle: 'Dual-Modality Mental Health Detection System',
    category: 'Affective AI & Explainability',
    description:
      'A FastAPI and Tailwind CSS web application analyzing user text, voice recordings, or both simultaneously to screen psychological states—paired with LIME/SHAP explainability and an edge-AI CBT assistant.',
    highlights: [
      'Analyzes user text, voice recordings, or both simultaneously to assess psychological states and screen for stress, anxiety, depression, emotional distress, or baseline calm.',
      'Developed a FastAPI and Tailwind CSS web app for dual-modality voice and narrative stress analysis.',
      'Engineered a rank-based ML ensemble with LIME and SHAP for explainable feature attributions.',
      'Integrated an edge-AI CBT assistant for secure, real-time psychological reframing and clinical evaluations.',
    ],
    techStack: ['FastAPI', 'Tailwind CSS', 'scikit-learn', 'OpenAI Whisper', 'LIME', 'SHAP'],
    githubUrl: 'https://github.com/gowreeshmg',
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
    subtitle: 'Modern reactive web interfaces',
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
