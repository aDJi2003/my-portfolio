export type ProjectCategory = "All" | "AI" | "CV" | "DS";

export const personalInfo = {
  name: "Adji Dharmawan Indrianto",
  codename: "ADJI.D.I",
  title: "AI Engineer",
  location: "Sleman, Yogyakarta",
  headline:
    "AI Engineer specializing in Generative AI, Computer Vision, and predictive modeling. I build and deploy end-to-end AI-powered applications — from RAG-based chatbots and OCR pipelines to deep learning research systems.",
  about:
    "Recent Information Engineering graduate from Universitas Gadjah Mada, specializing in Generative AI, Computer Vision, and predictive modeling. I architect and deploy production AI systems that solve real business problems — from RAG-based document intelligence chatbots and automated OCR pipelines to deep learning research systems such as transformer-based drowsiness detection. My work spans the full lifecycle: research and experimentation through to end-to-end MLOps deployment with Docker, FastAPI, and cloud platforms. Along the way I've won multiple national machine learning and data science competitions, including 1st place at Alphathon 2026. I've built AI systems at PT PLN and Viktori Askara Teknologi Indonesia, and I'm joining MAP Active as an ML Engineer — driven by the goal of bridging cutting-edge research with tangible, real-world impact.",
  availability: {
    status: "Open for Freelance & Research Collaborations",
    detail: "Recently graduated from UGM and starting as an ML Engineer at MAP Active. Open to select freelance AI/ML projects and research collaborations.",
    startDate: "Immediately",
  },
  stats: [
    { label: "AI Projects Shipped", value: "10+" },
    { label: "Documents Processed/mo", value: "500+" },
    { label: "Model Accuracy (best)", value: "96%" },
    { label: "Competition Awards", value: "5x" },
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
    title: "The Blueprint of LLM Fine-Tuning",
    platform: "Medium",
    date: "2026",
    desc: "A comprehensive guide to modern LLM fine-tuning across two paradigms — the compute side (Full Fine-Tuning vs. PEFT methods like LoRA and QLoRA) and the objective side (SFT, RLHF, and DPO alignment) — balancing memory efficiency with human alignment.",
    link: "https://adjidharmawanindrianto.medium.com/the-blueprint-of-llm-fine-tuning-9e3e15db2e78",
    readTime: "4 min read",
    image: "/medium/blueprint_llm_finetuning.png"
  },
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
];

export const skills = [
  {
    name: "Languages",
    items: ["Python", "SQL", "JavaScript"],
  },
  {
    name: "AI / ML & Deep Learning",
    items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "HuggingFace", "LoRA"],
  },
  {
    name: "GenAI & LLM",
    items: ["LangChain", "RAG", "Claude API", "Gemini API", "ChromaDB", "Prompt Engineering"],
  },
  {
    name: "Computer Vision & OCR",
    items: ["OpenCV", "MediaPipe", "VideoMAE", "Tesseract", "PaddleOCR", "PyMuPDF", "pdfplumber"],
  },
  {
    name: "Data & Analytics",
    items: ["Pandas", "NumPy", "Power BI", "Metabase", "Advanced Excel"],
  },
  {
    name: "MLOps & Cloud",
    items: ["Docker", "Git", "FastAPI", "GCP", "Firebase", "Linux"],
  },
];

export const journey = [
  {
    year: "Sep 2026 - Present",
    title: "Machine Learning Engineer",
    organization: "MAP Active",
    location: "Central Jakarta, Jakarta",
    desc: "Incoming ML Engineer role focused on building and deploying production machine learning and LLM-powered systems on enterprise cloud AI platforms, including Microsoft Azure AI Foundry and AWS Bedrock.",
    tags: ["Azure AI Foundry", "AWS Bedrock", "LLMOps", "Cloud", "Python"],
  },
  {
    year: "Jul 2026 – Aug 2026",
    title: "AI Engineer Intern",
    organization: "PT PLN (Persero)",
    location: "Sleman, Yogyakarta",
    desc: "Engineered a comprehensive Decision Support System (DSS) consolidating multi-domain datasets — sales, subsidies, compensations, and voltage drops — reducing executive reporting time by an estimated 40%. Architected and integrated a Generative AI-powered chatbot into the DSS dashboard to answer complex ad-hoc analytical queries, cutting manual data-gathering requests by 30%.",
    tags: ["Generative AI", "Chatbot", "DSS", "Data Analytics"],
  },
  {
    year: "Jul 2026",
    title: "Data Science Mentor",
    organization: "KOMASTAGAMA",
    location: "Sleman, Yogyakarta",
    desc: "Mentored multiple student teams for the BDC Satria Data 2026 competition, guiding them through a robust 3-class waste image classification pipeline that achieved an F1-Macro Score of ~0.995. The solution strictly prevents data leakage via pHash deduplication and StratifiedGroupKFold, and leverages an ensemble of frozen Vision Transformers (PE-Core Gigantic and SigLIP2) paired with custom PyTorch MLP heads. Rigorous Nested Cross-Validation and Weighted Softmax Averaging guarantee a stable, honest, and overfitting-free model evaluation.",
    tags: ["Computer Vision", "Vision Transformers", "PyTorch"],
  },
  {
    year: "Mar 2026 – May 2026",
    title: "AI Engineer Intern",
    organization: "Viktori Askara Teknologi Indonesia",
    location: "South Jakarta, Jakarta",
    desc: "Architected and deployed an end-to-end Document Intelligence Chatbot using RAG with optimized LLM inference, serving ~150 daily internal queries and reducing document retrieval time by 35%. Implemented a double-layer PII sanitization pipeline for 100% data privacy compliance, and engineered an automated OCR pipeline processing 500+ financial documents/month at 92% accuracy — accelerating credit assessment by 40%.",
    tags: ["RAG", "LLM", "OCR", "Docker", "PII Sanitization"],
  },
  {
    year: "Dec 2024 – Jan 2025",
    title: "Data Analyst Intern",
    organization: "PT Berkah Investasi Teknologi",
    location: "Sleman, Yogyakarta",
    desc: "Built dynamic BI dashboards in Power BI and Metabase, integrating Google Analytics to monitor web traffic and financial KPIs, cutting manual reporting time by 40%. Processed 10,000+ rows of financial data with Advanced Excel (Power Query, Power Pivot) and SQL, and optimized production Metabase queries to reduce execution time by 60%.",
    tags: ["Power BI", "SQL", "Metabase", "Analytics"],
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
    desc: "Won the national alphathon by building 'alphas' — mathematical models that predict stock price movements — on WorldQuant's BRAIN platform, using historical market data and predefined operators to construct and backtest quantitative equity strategies.",
    image: "/awards/data_science_alphathon.png",
    rank: 1,
  },
  {
    title: "1st Place — ML Competition Data Slayer 3.0",
    event: "Telkom University Purwokerto",
    year: "2025",
    desc: "First place for developing a real-time driver drowsiness detection model, classifying signs of fatigue from live input to support road-safety applications.",
    image: "/awards/data_science_data_slayer.png",
    rank: 1,
  },
  {
    title: "1st Place — Data Science Competition",
    event: "TETI Programming Week – UGM",
    year: "2025",
    desc: "Won the competition with a network-traffic classification model that detects whether traffic belongs to a botnet, supporting cybersecurity threat detection.",
    image: "/awards/data_science_tpw.png",
    rank: 1,
  },
  {
    title: "3rd Place — Data Science Competition",
    event: "Informatics Festival 2026 – Universitas PGRI Semarang",
    year: "2026",
    desc: "Third place for a predictive model that estimates an MSME's (UMKM) likelihood of success based on key business factors.",
    image: "/awards/data_science_if.png",
    rank: 3,
  },
  {
    title: "Finalist — Student Digital Innovation",
    event: "Kemendikbudristek RI",
    year: "2025",
    desc: "National finalist for a VR-based disaster-preparedness learning app, enhanced with an integrated chatbot to guide users through natural-disaster education.",
    image: "/awards/finalist_lidm.png",
  },
];