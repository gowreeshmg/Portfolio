import { ProjectItem, SkillItem, ExperienceItem, EducationItem, CertificationItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Gowreesh M G',
  title: 'AI/ML Engineer & Full-Stack Creative Developer',
  subtitle: 'Building Intelligent Computer Vision Systems, Neural Architectures, & High-Performance Interactive Web Apps',
  location: 'Kochi / Thrissur, Kerala, India',
  email: 'gowreeshgowri50@gmail.com',
  phone: '+91 7736531898',
  phoneDisplay: '+91 77365 31898',
  linkedin: 'https://linkedin.com/in/gowreesh-m-g-72b417383',
  github: 'https://github.com/gowreeshmg',
  huggingface: 'https://huggingface.co/gowreeshmg',
  availableForHire: true,
  summary: `B.Tech Artificial Intelligence & Machine Learning student with deep practical experience building end-to-end web applications, computer vision pipelines, and deep learning ensembles. Proficient in frontend engineering with React, Next.js, and modern 3D/Tailwind UI, alongside backend machine learning using Python, PyTorch, and TensorFlow. Comfortable taking architectures from research notebooks to scalable deployment with Docker and Vercel.`,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'retinascan',
    title: 'RetinaScan AI',
    subtitle: 'Ensemble Eye Image Diagnostic & Optical Analysis System',
    category: 'Medical AI',
    description: 'An AI-powered clinical diagnostic web platform that ingests raw optical fundus photography, performs adaptive image enhancement, and classifies retinal pathologies using a dual-backbone deep learning ensemble.',
    highlights: [
      'Built an end-to-end image enhancement pipeline preprocessing optical artifacts, low contrast, and illumination variance for optimal feature extraction.',
      'Architected an ensemble neural network combining PyTorch and TensorFlow vision backbones to achieve robust multi-class retinal condition classification.',
      'Developed and deployed the inference web application using Flask and Hugging Face Spaces to provide real-time zero-install clinical access.',
      'Engineered confidence scoring and saliency map visualization for clinician explainability.'
    ],
    techStack: ['PyTorch', 'TensorFlow', 'Flask', 'Python', 'OpenCV', 'Hugging Face Spaces', 'Docker'],
    metrics: [
      { label: 'Ensemble Accuracy', value: '94.8%' },
      { label: 'Inference Latency', value: '<250ms' },
      { label: 'Preprocessing Speed', value: '60 FPS' },
      { label: 'Deployment', value: 'HF Spaces' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/RetinaScan-AI',
    hfUrl: 'https://huggingface.co/spaces/gowreeshmg/RetinaScan',
    featured: true,
    simulationType: 'retinascan',
    status: 'Live Demo'
  },
  {
    id: 'crashvision',
    title: 'CrashVision AI',
    subtitle: 'Real-Time Spatio-Temporal Traffic Surveillance & Accident Detection',
    category: 'Computer Vision',
    description: 'An automated computer vision surveillance engine that monitors live municipal camera feeds, tracks vehicular trajectory dynamics with YOLOv8, and employs 3D-CNNs for instant temporal anomaly and collision detection.',
    highlights: [
      'Engineered live stream ingest pipeline analyzing continuous traffic streams to alert emergency operators within sub-second thresholds.',
      'Implemented YOLOv8 for high-precision spatial vehicle detection, tracking, and velocity change estimation.',
      'Applied 3D Convolutional Neural Networks (3D-CNN) to capture spatio-temporal acceleration and abrupt trajectory disruptions.',
      'Built an interactive real-time surveillance dashboard with automated alert logging and incident telemetry.'
    ],
    techStack: ['Python', 'YOLOv8', '3D-CNN', 'OpenCV', 'PyTorch', 'Tailwind CSS', 'FastAPI'],
    metrics: [
      { label: 'Detection Speed', value: '45+ FPS' },
      { label: 'Alert Dispatch', value: '<120ms' },
      { label: 'Tracking Precision', value: '92.6% mAP' },
      { label: 'Model Modality', value: '3D-CNN + YOLO' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/CrashVision-AI',
    featured: true,
    simulationType: 'crashvision',
    status: 'Production'
  },
  {
    id: 'neurosense',
    title: 'NeuroSense AI',
    subtitle: 'Dual-Modality Speech & Narrative Mental Health Detection',
    category: 'NLP & Affective AI',
    description: 'A multimodal affective computing platform that simultaneously analyzes acoustic speech prosody and clinical narrative text to screen for stress, depression, anxiety, or baseline calm with transparent explainability.',
    highlights: [
      'Processes simultaneous acoustic voice recordings and semantic text transcripts using OpenAI Whisper and rank-based ML ensembles.',
      'Engineered transparent explainability via LIME and SHAP feature attributions, revealing acoustic pitch markers and sentiment weights.',
      'Integrated an edge-AI Cognitive Behavioral Therapy (CBT) reflection assistant for secure, real-time psychological reframing.',
      'Built a high-responsiveness web application utilizing FastAPI, scikit-learn, and a clean cyberpunk-inspired Tailwind interface.'
    ],
    techStack: ['FastAPI', 'OpenAI Whisper', 'scikit-learn', 'LIME', 'SHAP', 'Tailwind CSS', 'Python'],
    metrics: [
      { label: 'Modality', value: 'Voice + Text' },
      { label: 'Explainability', value: 'LIME / SHAP' },
      { label: 'Response Time', value: '~380ms' },
      { label: 'Edge CBT', value: 'Enabled' }
    ],
    githubUrl: 'https://github.com/gowreeshmg/NeuroSense-AI',
    featured: true,
    simulationType: 'neurosense',
    status: 'Active Research'
  }
];

export const SKILLS: SkillItem[] = [
  // AI & Deep Learning
  {
    name: 'PyTorch',
    category: 'AI & Deep Learning',
    level: 92,
    experience: 'Core Framework',
    iconName: 'Flame',
    tags: ['Ensembles', 'Tensors', 'Vision Backbones', 'Loss Optimization'],
    highlight: 'Built custom ensemble architectures and retinal diagnostic classifiers'
  },
  {
    name: 'TensorFlow / Keras',
    category: 'AI & Deep Learning',
    level: 86,
    experience: 'Deep Learning',
    iconName: 'Cpu',
    tags: ['CNNs', 'Transfer Learning', 'Model Export', 'TFLite'],
    highlight: 'Implemented convolutional networks and multi-model feature integration'
  },
  {
    name: 'Computer Vision (OpenCV)',
    category: 'Computer Vision',
    level: 94,
    experience: 'Image & Video',
    iconName: 'Eye',
    tags: ['CLAHE', 'Morphological Transforms', 'Frame Extraction', 'Contours'],
    highlight: 'Advanced optical preprocessing pipelines and real-time camera stream handling'
  },
  {
    name: 'YOLOv8 & 3D-CNN',
    category: 'Computer Vision',
    level: 90,
    experience: 'Object Tracking',
    iconName: 'Crosshair',
    tags: ['Spatial Tracking', 'Spatio-Temporal', 'mAP Optimization', 'Edge Detection'],
    highlight: 'High-speed vehicular tracking and temporal anomaly detection in CrashVision'
  },
  {
    name: 'scikit-learn & XAI',
    category: 'AI & Deep Learning',
    level: 88,
    experience: 'ML & Interpretability',
    iconName: 'Activity',
    tags: ['SHAP', 'LIME', 'Ensembles', 'Feature Engineering'],
    highlight: 'Explainable AI attribution models and predictive analytics'
  },

  // Frontend Engineering
  {
    name: 'React.js & Next.js',
    category: 'Frontend Engineering',
    level: 90,
    experience: 'Modern Web Apps',
    iconName: 'Layers',
    tags: ['App Router', 'Hooks', 'State Management', 'Server Components'],
    highlight: 'Interactive, responsive web portals for AI models and dashboards'
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend Engineering',
    level: 95,
    experience: 'Modern UI/UX',
    iconName: 'Palette',
    tags: ['Custom Animations', 'Dark Mode', 'Glassmorphism', 'Responsive'],
    highlight: 'Crafting pixel-perfect cybernetic HUDs and high-performance UI'
  },
  {
    name: 'Three.js & WebGL UI',
    category: 'Frontend Engineering',
    level: 84,
    experience: '3D Graphics',
    iconName: 'Box',
    tags: ['Particle Shaders', 'Camera Easing', 'Geometry', 'Interactive 3D'],
    highlight: 'Dynamic 3D neural matrix visualizers and scroll-driven experiences'
  },

  // Backend & Data
  {
    name: 'Python',
    category: 'Backend & Data',
    level: 95,
    experience: 'Primary Language',
    iconName: 'Code',
    tags: ['AsyncIO', 'NumPy', 'Pandas', 'OOP', 'Scientific Computing'],
    highlight: 'End-to-end data manipulation, algorithms, and backend services'
  },
  {
    name: 'Flask & FastAPI',
    category: 'Backend & Data',
    level: 88,
    experience: 'Backend Services',
    iconName: 'Server',
    tags: ['RESTful APIs', 'Async Handlers', 'Model Serving', 'CORS'],
    highlight: 'Serving low-latency ML inferences and multi-client streaming APIs'
  },
  {
    name: 'SQL & Upstash Redis',
    category: 'Backend & Data',
    level: 82,
    experience: 'Databases & Caching',
    iconName: 'Database',
    tags: ['Relational Schemas', 'Key-Value Cache', 'Query Tuning', 'Rate Limiting'],
    highlight: 'Efficient telemetry storage and low-latency cached inference results'
  },

  // DevOps & Deployment
  {
    name: 'Docker',
    category: 'DevOps & Deployment',
    level: 85,
    experience: 'Containerization',
    iconName: 'Container',
    tags: ['Multi-Stage Builds', 'CUDA Containers', 'Isolated Environments'],
    highlight: 'Containerizing ML applications with complex C++/Python dependencies'
  },
  {
    name: 'Vercel & HF Spaces',
    category: 'DevOps & Deployment',
    level: 92,
    experience: 'Cloud & Edge Hosting',
    iconName: 'Cloud',
    tags: ['CI/CD', 'Edge Functions', 'Gradio/Streamlit', 'Zero-Config'],
    highlight: 'Deploying high-availability production web apps and public AI models'
  },
  {
    name: 'Git & GitHub',
    category: 'DevOps & Deployment',
    level: 90,
    experience: 'Version Control',
    iconName: 'GitBranch',
    tags: ['Branching Workflows', 'CI Actions', 'Release Management'],
    highlight: 'Clean repository structures and collaborative open-source workflows'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'AI Intern',
    company: 'PACELAB',
    location: 'Kochi, Kerala',
    period: 'Internship Engagement',
    type: 'Internship',
    description: [
      'Completed rigorous foundational training in core artificial intelligence and machine learning principles, directly applying concepts to construct and fine-tune active models.',
      'Executed end-to-end data cleaning and exploratory data analysis (EDA) on complex structured datasets utilizing Pandas and NumPy.',
      'Trained and rigorously validated baseline machine learning algorithms to assess predictive accuracy, bias-variance tradeoffs, and evaluation metrics (ROC-AUC, F1).',
      'Engineered relevant domain features and generated intuitive interactive data visualizations to uncover underlying latent patterns.'
    ],
    skillsApplied: ['Machine Learning', 'Data Preprocessing', 'Pandas', 'NumPy', 'Model Evaluation', 'Matplotlib']
  },
  {
    role: 'Data Science Intern',
    company: 'TechMagi',
    location: 'Kochi, Kerala',
    period: 'Internship Engagement',
    type: 'Internship',
    description: [
      'Completed targeted hands-on training in data science and algorithmic machine learning, translating theoretical concepts into clean, functional Python models.',
      'Conducted extensive exploratory data analysis and foundational preprocessing routines on structured real-world datasets.',
      'Developed and benchmarked baseline predictive models to evaluate algorithmic accuracy and cross-validation strategies.'
    ],
    skillsApplied: ['Python', 'Predictive Modeling', 'Feature Engineering', 'Data Analytics', 'scikit-learn']
  },
  {
    role: 'Data Operator',
    company: 'Cherpu Block Panchayat',
    location: 'Kerala, India',
    period: 'Sep 2024',
    type: 'Project Engagement',
    description: [
      'Managed and processed sensitive demographic and project records for an official government initiative, ensuring 100% data integrity and structured indexing.',
      'Collaborated directly with administrative officials to streamline record processing workflows and optimize digital entry accuracy.'
    ],
    skillsApplied: ['Data Operations', 'Quality Assurance', 'Data Structuring', 'Administrative Systems']
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Artificial Intelligence and Machine Learning',
    institution: 'Vidya Academy of Science and Technology (APJ Abdul Kalam Technological University - KTU)',
    period: '2023 – Present',
    score: '7.0 CGPA',
    scoreType: 'CGPA',
    details: 'Specializing in Deep Learning, Computer Vision, Pattern Recognition, Neural Networks, and Scalable Software Architectures.'
  },
  {
    degree: 'Higher Secondary Education (Class XII - Computer Science)',
    institution: 'Nirmal Jyothi Central School (CBSE)',
    period: '2021 – 2023',
    score: '75.4%',
    scoreType: 'Percentage',
    details: 'Rigorous coursework in Computer Science, Mathematics, Physics, and Object-Oriented Programming (Python/C++).'
  },
  {
    degree: 'Secondary School Examination (Class X)',
    institution: 'Nirmal Jyothi Central School (CBSE)',
    period: '2020 – 2021',
    score: '81.8%',
    scoreType: 'Percentage',
    details: 'Strong foundational performance in Science, Mathematics, and Analytical Problem Solving.'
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
    highlight: 'Supervised & unsupervised model engineering, feature selection, evaluation'
  },
  {
    title: 'Data Science with Python',
    issuer: 'TechMaggi',
    category: 'Data Science',
    highlight: 'Exploratory data analysis, predictive statistical models, pipeline design'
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
  • whoami      - Executive summary & bio
  • skills      - Display core AI/ML & Web technical proficiencies
  • projects    - View flagship projects (RetinaScan, CrashVision, NeuroSense)
  • experience  - Summary of industry internships (PACELAB, TechMagi)
  • education   - Academic degrees & credentials
  • contact     - Instant email, phone, and social links
  • hire        - Why hire Gowreesh M G? Key differentiators
  • matrix      - Trigger cyber grid pulse animation
  • clear       - Clear terminal output`,

  whoami: `GOWREESH M G
Role: AI/ML Engineer & Full-Stack Creative Developer
Location: Kerala, India
Education: B.Tech in AI & ML (KTU, 2023-Present)
Core Passion: Engineering robust, explainable Computer Vision & Deep Learning systems coupled with high-speed, intuitive web interfaces.`,

  skills: `CORE TECH STACK:
  [AI / Deep Learning]  : PyTorch, TensorFlow, YOLOv8, 3D-CNN, OpenCV, scikit-learn, LIME, SHAP
  [Frontend]            : React.js, Next.js, Tailwind CSS, TypeScript, Three.js / WebGL
  [Backend & Data]      : Python, Flask, FastAPI, Upstash Redis, SQL, Pandas, NumPy
  [DevOps & Cloud]      : Docker, Vercel, Hugging Face Spaces, Git, GitHub, Linux`,

  projects: `FLAGSHIP PROJECTS:
  1. RetinaScan AI     - AI retinal disease analysis via PyTorch/TF ensemble & Grad-CAM
  2. CrashVision AI    - Live traffic anomaly & collision detection with YOLOv8 & 3D-CNN
  3. NeuroSense AI     - Dual-modality speech prosody & text mental health screening`,

  experience: `INDUSTRY INTERNSHIPS:
  • AI Intern @ PACELAB (Kochi)       - Active model development, EDA, evaluation metrics
  • Data Science Intern @ TechMagi    - Predictive modeling, data preprocessing pipelines
  • Data Operator @ Cherpu Panchayat  - High-integrity governmental project data operations`,

  education: `EDUCATION:
  • B.Tech AI & ML (KTU / Vidya Academy)       : 2023–Present | CGPA 7.0
  • Class 12 CBSE Computer Science (Nirmal)   : 2021–2023    | 75.4%
  • Class 10 CBSE (Nirmal Jyothi)              : 2020–2021    | 81.8%`,

  contact: `COMMUNICATION UPLINK:
  • Email    : gowreeshgowri50@gmail.com
  • Phone    : +91 77365 31898
  • LinkedIn : linkedin.com/in/gowreesh-m-g-72b417383
  • GitHub   : github.com/gowreeshmg`,

  hire: `WHY HIRE GOWREESH?
  1. Rare hybrid skill set: can train and optimize deep learning models AND build the production web frontend/backend to deploy them.
  2. Proven hands-on projects in high-stakes domains (Medical Imaging, Edge Traffic Safety, Affective NLP).
  3. Relentless learner with strong fundamentals in Python, Computer Vision, and modern web frameworks.`
};

