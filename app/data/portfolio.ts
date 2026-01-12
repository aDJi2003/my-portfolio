export const personalInfo = {
  name: "Adji Dharmawan Indrianto",
  role: "Data Enthusiast & Software Developer",
  headline: "Turning complex data into actionable insights through robust engineering.",
  about: "I am a Final Year Information Engineering student at UGM with a unique background bridging Web Development and Data Science. After years of building full-stack applications, I pivoted to Data Engineering to solve larger-scale problems. I specialize in building ETL pipelines, deploying ML models, and creating intuitive dashboards.",
  socials: {
    github: "https://github.com/aDJi2003",
    linkedin: "https://www.linkedin.com/in/adji-dharmawan-indrianto",
    medium: "https://adjidharmawanindrianto.medium.com",
    instagram: "https://www.instagram.com/adji_d_i",
    email: "adjidharmawan87@gmail.com"
  }
};

export const skills = [
  { name: "Languages", items: ["Python", "SQL", "TypeScript"] },
  { name: "Data Engineering", items: ["Airflow", "Spark", "Kafka", "BigQuery", "dbt", "Docker"] },
  { name: "Machine Learning", items: ["TensorFlow", "Scikit-Learn", "Hugging Face", "LangChain"] },
  { name: "Web Dev", items: ["Next.js", "React", "Tailwind CSS"] },
];

export const journey = [
  {
    year: "Feb 2023 - Present",
    title: "Scholarship Awardee & Mentor",
    organization: "Bimbel Neutron Yogyakarta",
    desc: "Mentoring students in communication and public speaking while maintaining scholarship performance standards."
  },
  {
    year: "Dec 2024 - Jan 2025",
    title: "Data Analyst Intern",
    organization: "UTAS",
    desc: "Performed data analysis using Python (Pandas, NumPy) and SQL. Created visualization dashboards using MetaBase to drive business insights."
  },
  {
    year: "Feb 2024 - Jul 2024",
    title: "Complex Variable Analysis Tutor",
    organization: "KMTETI FT UGM",
    desc: "Tutored Engineering students in advanced mathematics (Complex Variable Analysis), simplifying abstract concepts for better understanding."
  },
  {
    year: "Apr 2024 - Jun 2024",
    title: "Member of Community",
    organization: "KMID UGM",
    desc: "Collaborated on digital innovation projects utilizing Next.js, Tailwind CSS, and Vercel for modern web deployment."
  },
  {
    year: "Nov 2023 - Apr 2024",
    title: "Subcoordinator of Frontend",
    organization: "Find IT! UGM",
    desc: "Led the frontend team in building scalable web applications with Next.js, Redux, and MongoDB. Managed team workflows and code quality."
  },
  {
    year: "Mar 2023 - Dec 2023",
    title: "Web Dev Community Member",
    organization: "Night Login DTETI FT UGM",
    desc: "Deepened fundamental web skills (HTML5, CSS, JavaScript) through intensive community workshops and collaborative coding sessions."
  },
  {
    year: "Dec 2022 - Apr 2023",
    title: "Frontend Web Developer",
    organization: "Find IT! UGM",
    desc: "Built responsive and interactive user interfaces using React.js and Tailwind CSS for the departmental event platform."
  }
];

export type ProjectCategory = 'All' | 'ML' | 'DE' | 'SE';

export const projects = [
  {
    id: 1,
    title: "The Anti-Basi: AI Smart Fridge",
    category: "SE",
    image: "/projects/the_anti_basi.jpeg",
    desc: "A smart inventory app powered by Gemini 2.5 Flash Lite. Features AI visual recognition for barcode-free scanning, real-time expiry tracking via Firebase, and generative recipe suggestions.",
    tech: ["Flutter", "Gemini AI", "Firebase", "Riverpod"],
    link: "https://github.com/aDJi2003/the_anti_basi"
  },
  {
    id: 2,
    title: "Real-Time E-commerce Pipeline",
    category: "DE",
    image: "/projects/kafka_streaming_diagram.jpg",
    desc: "Engineered an end-to-end streaming pipeline for real-time e-commerce events. Orchestrated ingestion via Apache Kafka to BigQuery and implemented analytical data modeling using dbt.",
    tech: ["Apache Kafka", "BigQuery", "dbt", "Docker", "Python"],
    link: "https://github.com/aDJi2003/streaming-ecommerce-analytics"
  },
  {
    id: 3,
    title: "SQL Data Warehouse & Analytics",
    category: "DE",
    image: "/projects/data_architecture.png",
    desc: "Designed a robust data warehouse using the Medallion Architecture (Bronze/Silver/Gold) on SQL Server. Implemented ETL pipelines and Star Schema modeling to transform raw CSVs into actionable business insights.",
    tech: ["SQL Server", "ETL", "Python"],
    link: "https://github.com/aDJi2003/sql_data_warehouse"
  },
  {
    id: 4,
    title: "Git Cortex Bot: AI Repo Analyst",
    category: "ML",
    image: "/projects/nlp_bot.png",
    desc: "An intelligent AI Agent integrated into Discord to analyze GitHub repositories. Leverages LangChain and Groq to automate documentation summarization, dependency detection, and architecture visualization.",
    tech: ["Python", "LangChain", "Groq API", "Discord.py"],
    link: "https://github.com/aDJi2003/git-cortex-discord-bot"
  },
  {
    id: 5,
    title: "Driver Drowsiness Detection: VideoMAE V2",
    category: "ML",
    image: "/projects/videomae_v2.png",
    desc: "Engineered a high-precision drowsiness detection system using VideoMAE V2-Huge. Implemented LoRA for efficient fine-tuning and MediaPipe for ROI preprocessing, achieving 0.8795 F1-Score.",
    tech: ["Hugging Face", "LoRA", "MediaPipe", "PyTorch"],
    link: "https://colab.research.google.com/drive/1on6Us_elJdxAwWVxbXSuwgcKoAebfKM4?usp=sharing"
  },
];

export const certifications = [
  {
    name: "Fundamentals of Data Engineering",
    issuer: "Dibimbing.id",
    date: "Dec 2025",
    logo: "/logos/dibimbing_logo.jpg",
    credential: "/certs/dsf_46.jpg"
  },
  {
    name: "Red Hat Certified Linux",
    issuer: "Red Hat",
    date: "Dec 2025",
    logo: "/logos/red_hat_logo.png",
    credential: "/certs/linux_certificate.jpg"
  },
  {
    name: "Advanced SQL for Data Scientists",
    issuer: "Hackerrank",
    date: "Dec 2025",
    logo: "/logos/hackerrank_logo.png",
    credential: "/certs/sql_advanced.jpg"
  },
  {
    name: "ETL and ELT in Python",
    issuer: "Datacamp",
    date: "Nov 2024",
    logo: "/logos/datacamp_logo.png",
    credential: "/certs/etl_and_elt.jpg"
  },
  {
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Nov 2024",
    logo: "/logos/freecodecamp_logo.png",
    credential: "/certs/rwd.jpg"
  },
];

export const awards = [
  {
    title: "Silver - Data Science Indonesia - Alphathon 2025",
    event: "National Datathon",
    year: "Jan 2026",
    desc: "Developed a mathematical model for financial forecasting, optimizing predictive accuracy through advanced statistical equation formulation."
  },
  {
    title: "1st Place Machine Learning Competition Data Slayer 3.0",
    event: "Machine Learning Competition",
    year: "Dec 2025",
    desc: "Engineered a real-time driver drowsiness detection system utilizing the VideoMAE V2 transformer for behavioral video analysis."
  },
  {
    title: "1st Place Data Science Competition TETI Programming Week",
    event: "Data Science Competition",
    year: "Nov 2024",
    desc: "Built a robust cybersecurity model for detecting botnet attacks within network traffic, leveraging machine learning for anomaly detection."
  },
  {
    title: "Finalist - Student Digital Innovation Competition (LIDM) 2024",
    event: "Student Digital Innovation Competition",
    year: "Jun 2024",
    desc: "Developed an immersive Augmented Reality (AR) educational platform designed to enhance interactive learning experiences."
  }
];
