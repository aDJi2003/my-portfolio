export type ProjectCategory = "All" | "AI" | "CV" | "DS";

export type Project = {
  id: number;
  title: string;
  category: ProjectCategory;
  desc: string;
  tech: string[];
  impact: string;
  /** Optional screenshot. When omitted the card renders a P5-styled fallback. */
  image?: string;
  /** Public source repository, when one exists. */
  repo?: string;
  /** Live demo, notebook, or write-up, when one exists. */
  demo?: string;
};

export const personalInfo = {
  name: "Adji Dharmawan Indrianto",
  codename: "ADJI.D.I",
  title: "AI Engineer",
  location: "Jakarta, Indonesia",
  headline:
    "AI Engineer specializing in Generative AI, Computer Vision, and predictive modeling. I build and deploy end-to-end AI-powered applications, from RAG-based chatbots and OCR pipelines to deep learning research systems.",
  about:
    "Information Engineering graduate from Universitas Gadjah Mada, specializing in Generative AI, Computer Vision, and predictive modeling. I architect and deploy production AI systems that solve real business problems, from RAG-based document intelligence chatbots and automated OCR pipelines to deep learning research systems such as transformer-based drowsiness detection. My work spans the full lifecycle: research and experimentation through to end-to-end MLOps deployment with Docker, FastAPI, and cloud platforms. Along the way I've won multiple national machine learning and data science competitions, including 1st place at Alphathon 2026. I've built AI systems at PT PLN and Viktori Askara Teknologi Indonesia, and I now work as an ML Engineer at MAP Active, driven by the goal of bridging cutting-edge research with tangible, real-world impact.",
  /**
   * Put your CV at the path below and keep this field pointing at it.
   * Set it to an empty string to hide every "Download CV" button site-wide.
   */
  cvUrl: "/cv/cv-adji-dharmawan-indrianto.pdf",
  availability: {
    status: "Open for Freelance & Research Collaborations",
    detail:
      "ML Engineer at MAP Active. Open to select freelance AI/ML projects and research collaborations.",
  },
  stats: [
    { label: "AI Projects Shipped", value: "10+" },
    { label: "Documents Processed/mo", value: "500+" },
    { label: "Best Model F1-Score", value: "0.995" },
    { label: "Competition Awards", value: "5x" },
  ],
  socials: {
    github: "https://github.com/aDJi2003",
    linkedin: "https://linkedin.com/in/adji-dharmawan-indrianto",
    medium: "https://medium.com/@adjidharmawanindrianto",
    email: "mailto:adjidharmawan87@gmail.com",
  },
};

/** Hero copy: kept here so the headline is editable without touching JSX. */
export const hero = {
  badge: "READY FOR DEPLOYMENT",
  line1: "ARTIFICIAL",
  line2: "INTELLIGENCE",
  line3: "ENGINEER",
  primaryCta: "View My Projects",
  secondaryCta: "Send a Calling Card",
  cvCta: "Download CV",
};

export const navItems = [
  { label: "PROFILE", href: "#about" },
  { label: "CAREER", href: "#journey" },
  { label: "PROJECTS", href: "#works" },
  { label: "BLOG", href: "#blog" },
  { label: "AWARDS", href: "#awards" },
  { label: "CONTACT", href: "#contact" },
];

export const aboutTags = [
  "#GenerativeAI",
  "#ComputerVision",
  "#DeepLearning",
  "#RAG",
  "#MLOps",
];

export const education = {
  school: "Universitas Gadjah Mada",
  degree: "B.Eng. Information Engineering • GPA: 3.69/4.00",
  coursework: "Coursework: AI, Data Engineering, Cloud Computing, Algorithms",
};

export const contactCopy = {
  headlineTop: "LET'S STEAL",
  headlineBottom: "SOME HEARTS",
  blurb:
    "Open to AI/ML engineering roles, freelance projects, or collaborative research.",
  cta: "SEND A CALLING CARD",
  disclaimer:
    "Fan-made tribute to Persona 5. All Persona 5 artwork and design motifs belong to Atlus/Sega. Not affiliated with or endorsed by Atlus or Sega.",
};

export const bgm = {
  title: "Midnight Masquerade",
  src: "/audio/bgm.mp3",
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
    desc: "From drowsiness detection to waste classification, I deliver vision models with measurable, validated accuracy.",
    metric: "0.995 F1-Macro",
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
    desc: "A guide to modern LLM fine-tuning across two paradigms: the compute side (Full Fine-Tuning vs. PEFT methods like LoRA and QLoRA) and the objective side (SFT, RLHF, and DPO alignment), balancing memory efficiency with human alignment.",
    link: "https://adjidharmawanindrianto.medium.com/the-blueprint-of-llm-fine-tuning-9e3e15db2e78",
    readTime: "4 min read",
    image: "/medium/blueprint_llm_finetuning.webp",
  },
  {
    title: "The Evolution of RAG: From Naive to GraphRAG",
    platform: "Medium",
    date: "2026",
    desc: "How RAG architectures evolved from Naive to GraphRAG, and how to choose the right pipeline to keep LLM answers grounded in your own data.",
    link: "https://medium.com/@adjidharmawanindrianto/the-evolution-of-rag-from-naive-to-graphrag-a-complete-guide-162e8b69c17e",
    readTime: "7 min read",
    image: "/medium/evolution_of_rag.webp",
  },
  {
    title: "Awakening the Giant: How We Tamed VideoMAEv2-Huge",
    platform: "Medium",
    date: "2026",
    desc: "A field report on fine-tuning a billion-parameter video transformer on constrained hardware: LoRA adapters, frozen backbones, and the memory tricks that made VideoMAEv2-Huge trainable.",
    link: "https://medium.com/@adjidharmawanindrianto",
    readTime: "6 min read",
    image: "/medium/awakening_the_giant.webp",
  },
  {
    title: "Beyond Traditional ML: Why and When We Actually Need Deep Learning",
    platform: "Medium",
    date: "2026",
    desc: "Breaking down the bottlenecks of traditional ML and identifying the exact scenarios where architectures like CNNs and Transformers become a necessity.",
    link: "https://medium.com/@adjidharmawanindrianto/beyond-traditional-ml-why-and-when-we-actually-need-deep-learning-5c99024632b2",
    readTime: "4 min read",
    image: "/medium/machine_learning_to_deep_learning.webp",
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
    title: "Data and AI Engineer",
    organization: "MAP Active",
    location: "Central Jakarta, Jakarta",
    desc: "Building and deploying production machine learning and LLM-powered systems on enterprise cloud AI platforms, including Microsoft Azure AI Foundry and AWS Bedrock.",
    tags: ["Azure AI Foundry", "AWS Bedrock", "LLMOps", "Cloud", "Python"],
  },
  {
    year: "Jul 2026 - Aug 2026",
    title: "AI Engineer Intern",
    organization: "PT PLN (Persero)",
    location: "Sleman, Yogyakarta",
    desc: "Engineered a Decision Support System (DSS) consolidating multi-domain datasets (sales, subsidies, compensations, and voltage drops), reducing executive reporting time by an estimated 40%. Architected and integrated a Generative AI-powered chatbot into the DSS dashboard to answer complex ad-hoc analytical queries, cutting manual data-gathering requests by an estimated 30%.",
    tags: ["Generative AI", "Chatbot", "DSS", "Data Analytics"],
  },
  {
    year: "Jul 2026",
    title: "Data Science Mentor",
    organization: "KOMASTAGAMA",
    location: "Sleman, Yogyakarta",
    desc: "Mentored student teams for the BDC Satria Data 2026 competition, designing and teaching a 3-class waste image classification pipeline that reached an F1-Macro of ~0.995 under nested cross-validation. The pipeline guards against data leakage with pHash deduplication and StratifiedGroupKFold, and ensembles frozen Vision Transformers (PE-Core Gigantic and SigLIP2) with custom PyTorch MLP heads.",
    tags: ["Computer Vision", "Vision Transformers", "PyTorch", "Mentoring"],
  },
  {
    year: "Mar 2026 - May 2026",
    title: "AI Engineer Intern",
    organization: "Viktori Askara Teknologi Indonesia",
    location: "South Jakarta, Jakarta",
    desc: "Architected and deployed an end-to-end Document Intelligence Chatbot using RAG with optimized LLM inference, serving ~150 daily internal queries and reducing document retrieval time by 35%. Implemented a double-layer PII sanitization pipeline that cleared internal privacy review with zero PII leakage findings, and engineered an automated OCR pipeline processing 500+ financial documents/month at 92% accuracy, accelerating credit assessment by 40%.",
    tags: ["RAG", "LLM", "OCR", "Docker", "PII Sanitization"],
  },
  // {
  //   year: "Feb 2025 - Feb 2026",
  //   title: "Final-Year Research & Competition Track",
  //   organization: "Universitas Gadjah Mada",
  //   location: "Sleman, Yogyakarta",
  //   desc: "Focused on the undergraduate thesis (transformer-based driver drowsiness detection with VideoMAE V2 and LoRA) while competing in national data science and machine learning competitions, taking five placements including 1st at Alphathon 2026, and publishing technical write-ups on Medium.",
  //   tags: ["Research", "VideoMAE", "LoRA", "Competitions", "Technical Writing"],
  // },
  {
    year: "Dec 2024 - Jan 2025",
    title: "Data Analyst Intern",
    organization: "PT Berkah Investasi Teknologi",
    location: "Sleman, Yogyakarta",
    desc: "Built dynamic BI dashboards in Power BI and Metabase, integrating Google Analytics to monitor web traffic and financial KPIs, cutting manual reporting time by 40%. Processed 10,000+ rows of financial data with Advanced Excel (Power Query, Power Pivot) and SQL, and optimized production Metabase queries to reduce execution time by 60%.",
    tags: ["Power BI", "SQL", "Metabase", "Analytics"],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Water Quality Anomaly Detection",
    category: "DS",
    desc: "Unsupervised machine learning framework detecting river water contextual anomalies using Causal Z-Score feature engineering and a heterogeneous voting ensemble.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Unsupervised ML"],
    impact: "0.784 F1-Score (LOF) • 0.77 Recall (Vote OR)",
    image: "/projects/water_anomaly_detection.webp",
    repo: "https://github.com/aDJi2003/water-anomaly-detection",
  },
  {
    id: 2,
    title: "Driver Drowsiness Detection",
    category: "CV",
    desc: "High-precision drowsiness detection using the VideoMAE V2-Huge transformer with LoRA fine-tuning. Reached a 0.8795 F1-Score while training less than 2% of the parameters.",
    tech: ["PyTorch", "LoRA", "MediaPipe", "VideoMAE"],
    impact: "F1: 0.88 • <2% params trained",
    image: "/projects/driver_drowsiness_detection.webp",
    demo: "https://colab.research.google.com/drive/1on6Us_elJdxAwWVxbXSuwgcKoAebfKM4?usp=sharing",
  },
  {
    id: 3,
    title: "Smart Fridge Manager (Anti-Basi)",
    category: "AI",
    desc: "AI-powered food detection using the Gemini Vision API with Firebase real-time inventory tracking and automated expiry notifications via Cloud Messaging.",
    tech: ["Gemini API", "Flutter", "Firebase"],
    impact: "Real-time detection • Auto-notify",
    image: "/projects/the_anti_basi.webp",
    repo: "https://github.com/aDJi2003/the_anti_basi",
  },
  // {
  //   id: 4,
  //   title: "Waste Image Classification Pipeline",
  //   category: "CV",
  //   desc: "Competition pipeline I designed and taught as mentor for BDC Satria Data 2026: an ensemble of frozen Vision Transformers (PE-Core Gigantic + SigLIP2) with custom MLP heads, guarded against data leakage by pHash deduplication and StratifiedGroupKFold.",
  //   tech: ["PyTorch", "Vision Transformers", "SigLIP2", "Nested CV"],
  //   impact: "0.995 F1-Macro (nested CV)",
  // },
  // {
  //   id: 5,
  //   title: "Botnet Traffic Classification",
  //   category: "DS",
  //   desc: "Network-traffic classifier that flags whether a flow belongs to a botnet, built for cybersecurity threat detection. Took 1st place at the TETI Programming Week data science competition.",
  //   tech: ["Python", "Scikit-Learn", "Feature Engineering"],
  //   impact: "1st place • TETI Programming Week UGM",
  // },
  // {
  //   id: 6,
  //   title: "WorldQuant Alpha Models",
  //   category: "DS",
  //   desc: "Quantitative equity strategies built on WorldQuant's BRAIN platform, constructing and backtesting mathematical alphas that predict stock price movements from historical market data. 1st place at Alphathon 2026.",
  //   tech: ["Quant Research", "Backtesting", "Signal Engineering"],
  //   impact: "1st place • Alphathon 2026",
  // },
  // {
  //   id: 7,
  //   title: "MSME Success Prediction",
  //   category: "DS",
  //   desc: "Predictive model estimating an Indonesian MSME's (UMKM) likelihood of success from key business factors, built to support small-business decision making. 3rd place at Informatics Festival 2026.",
  //   tech: ["Python", "Scikit-Learn", "Tabular ML"],
  //   impact: "3rd place • Informatics Festival 2026",
  // },
  // {
  //   id: 8,
  //   title: "VR Disaster-Preparedness Learning App",
  //   category: "AI",
  //   desc: "VR-based learning app for natural-disaster preparedness with an integrated chatbot guiding users through each scenario. National finalist for Student Digital Innovation (Kemendikbudristek RI).",
  //   tech: ["VR", "Chatbot", "Unity"],
  //   impact: "National finalist • Kemendikbudristek RI",
  // },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  logo: string;
  credential: string;
  thumbnail: string;
  category: string;
  /** Public verification URL. Omit to hide the Verify button on that card. */
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "Getting Started with Linux Fundamentals",
    issuer: "Red Hat",
    date: "2025",
    logo: "/logos/redhat_logo.png",
    credential: "/certs/linux_certificate.webp",
    thumbnail: "/certs/linux_certificate.webp",
    category: "DevOps",
  },
  {
    name: "Advanced SQL",
    issuer: "HackerRank",
    date: "2025",
    logo: "/logos/hackerrank_logo.png",
    credential: "/certs/sql_advanced.webp",
    thumbnail: "/certs/sql_advanced.webp",
    category: "Data",
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2025",
    logo: "/logos/freecodecamp_logo.png",
    credential: "/certs/responsive_web_design.webp",
    thumbnail: "/certs/responsive_web_design.webp",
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

export const awards: AwardItem[] = [
  {
    title: "1st Place • Alphathon 2026",
    event: "Data Science Indonesia & WorldQuant Brain",
    year: "2026",
    desc: "Won the national alphathon by building alphas (mathematical models that predict stock price movements) on WorldQuant's BRAIN platform, using historical market data and predefined operators to construct and backtest quantitative equity strategies.",
    image: "/awards/data_science_alphathon.webp",
    rank: 1,
  },
  {
    title: "1st Place • ML Competition Data Slayer 3.0",
    event: "Telkom University Purwokerto",
    year: "2025",
    desc: "First place for developing a real-time driver drowsiness detection model, classifying signs of fatigue from live input to support road-safety applications.",
    image: "/awards/data_science_data_slayer.webp",
    rank: 1,
  },
  {
    title: "1st Place • Data Science Competition",
    event: "TETI Programming Week, UGM",
    year: "2025",
    desc: "Won the competition with a network-traffic classification model that detects whether traffic belongs to a botnet, supporting cybersecurity threat detection.",
    image: "/awards/data_science_tpw.webp",
    rank: 1,
  },
  {
    title: "3rd Place • Data Science Competition",
    event: "Informatics Festival 2026, Universitas PGRI Semarang",
    year: "2026",
    desc: "Third place for a predictive model that estimates an MSME's (UMKM) likelihood of success based on key business factors.",
    image: "/awards/data_science_if.webp",
    rank: 3,
  },
  {
    title: "Finalist • Student Digital Innovation",
    event: "Kemendikbudristek RI",
    year: "2025",
    desc: "National finalist for a VR-based disaster-preparedness learning app, enhanced with an integrated chatbot to guide users through natural-disaster education.",
    image: "/awards/finalist_lidm.webp",
  },
];
