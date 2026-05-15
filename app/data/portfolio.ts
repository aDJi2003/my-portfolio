export type ProjectCategory = "All" | "AI" | "CV" | "DS";

export const personalInfo = {
  name: "Adji Dharmawan Indrianto",
  codename: "ADJI.D.I",
  title: "AI Engineer",
  location: "Sleman, Yogyakarta",
  headline:
    "AI Engineer specializing in Generative AI, Computer Vision, and predictive modeling. I build and deploy end-to-end AI-powered applications — from RAG-based chatbots and OCR pipelines to deep learning research systems.",
  about:
    "Final-year Information Engineering student at Universitas Gadjah Mada. I architect production AI systems that solve real business problems — document intelligence, computer vision, and automated ML pipelines. Currently building AI infrastructure at Viktori Askara Teknologi Indonesia.",
  availability: {
    status: "Open for Part-Time & Freelance",
    detail: "Currently completing my final year at UGM. Available for part-time roles, freelance AI/ML projects, and research collaborations.",
    startDate: "Immediately",
  },
  stats: [
    { label: "AI Projects Shipped", value: "10+" },
    { label: "Documents Processed/mo", value: "500+" },
    { label: "Model Accuracy (best)", value: "96%" },
    { label: "Competition Wins", value: "3x" },
  ],
  socials: {
    github: "https://github.com/aDJi2003",
    linkedin: "https://linkedin.com/in/adji-dharmawan-indrianto",
    medium: "https://medium.com/@adjidharmawanindrianto",
    email: "mailto:adjidharmawan87@gmail.com",
  },
};

export const valueProps = [
  {
    icon: "brain",
    title: "Automate Document Workflows",
    desc: "I build RAG chatbots and OCR pipelines that turn hours of manual document processing into seconds of automated intelligence.",
    metric: "35% faster retrieval",
  },
  {
    icon: "eye",
    title: "Ship Computer Vision Systems",
    desc: "From drowsiness detection to traffic sign recognition — I deliver production CV models with measurable accuracy improvements.",
    metric: "96% top accuracy",
  },
  {
    icon: "zap",
    title: "Turn Data Into Decisions",
    desc: "I design dashboards and predictive models that replace gut feelings with data-driven insights, reducing manual reporting by 40%.",
    metric: "40% less manual work",
  },
];

export const publications = [
  {
    title: "The Evolution of RAG: From Naive to GraphRAG",
    platform: "Medium",
    date: "2026",
    desc: "A comprehensive guide exploring the evolution of RAG architectures—from Naive to GraphRAG—and how to choose the right pipeline to eliminate LLM hallucinations.",
    link: "https://medium.com/@adjidharmawanindrianto/the-evolution-of-rag-from-naive-to-graphrag-a-complete-guide-162e8b69c17e",
    readTime: "7 min read",
    image: "/medium/evolution_of_rag.png"
  },
  {
    title: "Beyond Traditional ML: Why and When We Actually Need Deep Learning",
    platform: "Medium",
    date: "2026",
    desc: "Breaking down the bottlenecks of traditional ML and identifying the exact scenarios where Deep Learning architectures like CNNs and Transformers become a necessity.",
    link: "https://medium.com/@adjidharmawanindrianto/beyond-traditional-ml-why-and-when-we-actually-need-deep-learning-5c99024632b2",
    readTime: "4 min read",
    image: "/medium/machine_learning_to_deep_learning.png"
  },
  {
    title: "Awakening the Giant: How We Tamed VideoMAEv2-Huge",
    platform: "Medium",
    date: "2026",
    desc: "A deep dive into tackling driver drowsiness using Precision Temporal Chunking, Action-Level Reframing, and LoRA to efficiently fine-tune a 600M+ parameter model.",
    link: "https://medium.com/@adjidharmawanindrianto/awakening-the-giant-how-we-tamed-videomaev2-huge-for-driver-drowsiness-detection-df55f6890c0b",
    readTime: "4 min read",
    image: "/medium/awakening_the_giant.png"
  },
];

export const skills = [
  {
    name: "AI / ML Frameworks",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "Keras", "HuggingFace", "LoRA"],
  },
  {
    name: "GenAI & NLP",
    items: ["LangChain", "RAG", "Claude API", "Gemini API", "Prompt Engineering"],
  },
  {
    name: "Computer Vision",
    items: ["OpenCV", "MediaPipe", "VideoMAE", "YOLO", "OCR"],
  },
  {
    name: "Data & MLOps",
    items: ["Python", "SQL", "Docker", "GCP", "Power BI", "Pandas", "NumPy"],
  },
];

export const journey = [
  {
    year: "Mar 2026 – Present",
    title: "AI Engineer Intern",
    organization: "Viktori Askara Teknologi Indonesia",
    location: "South Jakarta",
    desc: "Architected an end-to-end Document Intelligence Chatbot with RAG and double PII sanitization serving ~150 daily queries. Engineered automated OCR pipelines processing 500+ financial documents/month at 92% accuracy. Integrated Claude API for 50+ automated workflows weekly.",
    tags: ["RAG", "LLM", "OCR", "Docker", "Claude API"],
  },
  {
    year: "Feb 2026",
    title: "Machine Learning Engineer Intern",
    organization: "Elevvo Pathways",
    location: "Cairo, Egypt (Virtual)",
    desc: "Built traffic sign recognition CNN achieving 96% accuracy on GTSRB. Engineered music genre classification with MFCCs and deep learning at 82% accuracy. Developed loan approval ML pipeline with SMOTE achieving 85% F1-score.",
    tags: ["CNN", "Transfer Learning", "SMOTE", "TensorFlow"],
  },
  {
    year: "Dec 2024 – Jan 2025",
    title: "Data Analyst Intern",
    organization: "PT Berkah Investasi Teknologi",
    location: "Sleman, Yogyakarta",
    desc: "Built BI dashboards integrating Google Analytics data, reducing manual reporting by 40%. Optimized SQL queries reducing execution time by 60%. Processed 10,000+ row datasets with automated cleaning workflows.",
    tags: ["Power BI", "SQL", "Analytics", "Metabase"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Water Quality Anomaly Detection",
    category: "DS" as ProjectCategory,
    desc: "Unsupervised machine learning framework detecting river water contextual anomalies using Causal Z-Score feature engineering and a heterogeneous voting ensemble.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Unsupervised ML"],
    impact: "0.784 F1-Score (LOF) • 0.77 Recall (Vote OR)",
    image: "/projects/water_anomaly_detection.png",
    link: "https://github.com/aDJi2003/water-anomaly-detection",
  },
  {
    id: 2,
    title: "Driver Drowsiness Detection",
    category: "CV" as ProjectCategory,
    desc: "High-precision drowsiness detection using VideoMAE V2-Huge transformer with LoRA fine-tuning. Achieved 0.8795 F1-Score with less than 2% trainable parameters.",
    tech: ["PyTorch", "LoRA", "MediaPipe"],
    impact: "F1: 0.88 • <2% params trained",
    image: "/projects/driver_drowsiness_detection.png",
    link: "https://colab.research.google.com/drive/1on6Us_elJdxAwWVxbXSuwgcKoAebfKM4?usp=sharing",
  },
  {
    id: 3,
    title: "Smart Fridge Manager (Anti-Basi)",
    category: "AI" as ProjectCategory,
    desc: "AI-powered food detection using Gemini Vision API with Firebase real-time inventory tracking and automated expiry notifications via Cloud Messaging.",
    tech: ["Gemini API", "Flutter", "Firebase"],
    impact: "Real-time detection • Auto-notify",
    image: "/projects/the_anti_basi.png",
    link: "https://github.com/aDJi2003/the_anti_basi",
  },
];

export const certifications = [
  { 
    name: "Getting Started with Linux Fundamentals", 
    issuer: "Red Hat", 
    date: "2025", 
    logo: "/logos/redhat_logo.png", 
    credential: "/certs/linux_certificate.jpg",
    thumbnail: "/certs/linux_certificate.jpg",
    category: "DevOps",
  },
  { 
    name: "Advanced SQL", 
    issuer: "HackerRank", 
    date: "2025", 
    logo: "/logos/hackerrank_logo.png", 
    credential: "/certs/sql_advanced.jpg",
    thumbnail: "/certs/sql_advanced.jpg",
    category: "Data",
  },
  { 
    name: "Responsive Web Design", 
    issuer: "freeCodeCamp", 
    date: "2025", 
    logo: "/logos/freecodecamp_logo.png", 
    credential: "/certs/responsive_web_design.jpg",
    thumbnail: "/certs/responsive_web_design.jpg",
    category: "Web",
  },
];

export type AwardItem = {
  title: string;
  event: string;
  year: string;
  desc: string;
  image: string;
  rank?: number;
};

export const awards = [
  { 
    title: "1st Place — Alphathon 2026", 
    event: "Data Science Indonesia & WorldQuant Brain", 
    year: "2026", 
    desc: "Won the national alphathon competition...",
    image: "/awards/data_science_alphathon.png",
    rank: 1,
  },
  { 
    title: "1st Place — ML Competition Data Slayer 3.0", 
    event: "Telkom University Purwokerto", 
    year: "2025", 
    desc: "First place in machine learning competition...",
    image: "/awards/data_science_data_slayer.png",
    rank: 1,
  },
  { 
    title: "1st Place — Data Science Competition", 
    event: "TETI Programming Week – UGM", 
    year: "2025", 
    desc: "Won the data science competition...",
    image: "/awards/data_science_tpw.png",
    rank: 1,
  },
  { 
    title: "Finalist — Student Digital Innovation", 
    event: "Kemendikbudristek RI", 
    year: "2025", 
    desc: "National finalist...",
    image: "/awards/finalist_lidm.png",
  },
];