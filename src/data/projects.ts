export type Project = {
  index: string;
  category: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  status: "Completed" | "In Progress";
  featured?: boolean;
  slug?: string;
  overview?: string;
  focusAreas?: string[];
  verificationNote?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    category: "Security Platform",
    title: "SecureReview AI",
    description:
      "An AI-powered platform being developed to help teams review code security and quality and manage technical debt.",
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Better Auth",
      "Redis",
      "BullMQ",
      "Semgrep",
      "OSV",
      "Docker",
    ],
    githubUrl: "https://github.com/kisara579/secure-review-ai",
    status: "In Progress",
    featured: true,
    slug: "secure-review-ai",
    overview:
      "A DevSecOps-focused platform intended to bring code security review, code quality analysis and technical debt management into one workflow.",
    focusAreas: [
      "Automated secure code review",
      "Vulnerability and dependency analysis",
      "Code quality and technical debt management",
    ],
    verificationNote:
      "This project is in progress. Planned platform capabilities are presented as goals, not as confirmed completed features.",
  },
  {
    index: "02",
    category: "Security Tool",
    title: "Smart Password Analyzer",
    description:
      "A password analysis project that checks strength and highlights security risks.",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/kisara579/smart-password-risk-analyzer",
    status: "Completed",
  },
  {
    index: "03",
    category: "Machine Learning & Research",
    title: "AI-Based Birth Cohort Study",
    description:
      "Maternal and neonatal risk-prediction research, including low birth weight and preterm delivery, with a web dashboard.",
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "React Router",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
    ],
    githubUrl: "https://github.com/Kisara579/AI_based_Birth_Cohort_Study",
    status: "Completed",
    slug: "birth-cohort-study",
    overview:
      "A research-oriented study investigating machine-learning methods for maternal and birth outcome prediction, including low birth weight and preterm delivery.",
    focusAreas: [
      "Low birth weight classification research",
      "Preterm delivery prediction research",
      "Model comparison using XGBoost, Random Forest, Logistic Regression and Linear SVM",
      "Data analysis and model evaluation",
      "Research dashboard contributions",
    ],
    verificationNote:
      "No model scores or clinical conclusions are stated here because verified evaluation results were not provided.",
  },
  {
    index: "04",
    category: "Network Programming",
    title: "TCP/UDP Chat Application",
    description:
      "A networking project exploring chat communication using TCP and UDP.",
    techStack: ["Python", "Socket Programming", "CustomTkinter"],
    githubUrl: "https://github.com/kisara579/tcp-udp-chat",
    status: "Completed",
    slug: "tcp-udp-chat",
    overview:
      "A computer networking project centered on a chat application using TCP and UDP communication.",
    focusAreas: ["TCP communication", "UDP communication"],
    verificationNote:
      "More specific behavior and implementation details are omitted until verified against the project source.",
  },
  {
    index: "05",
    category: "Mobile App",
    title: "Smart Notes App",
    description:
      "A notes application project built with Flutter and Dart.",
    techStack: ["Flutter", "Dart"],
    githubUrl: "https://github.com/Kisara579/secure_notes_app",
    status: "Completed",
  },
];
