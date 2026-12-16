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
  contributionSummary?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    category: "Security Platform",
    title: "SecureReview AI",
    description:
      "An in-progress code review platform that scans GitHub and GitLab branches and brings security and dependency findings into a review dashboard.",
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
    githubUrl: "https://github.com/Kisara579/secure-code-review-platform",
    status: "In Progress",
    featured: true,
    slug: "secure-review-ai",
    overview:
      "An on-demand repository review workflow that queues scans and presents their progress and findings in a dashboard. Semgrep checks JavaScript security rules, while OSV checks npm dependencies in package-lock files.",
    focusAreas: [
      "Queue-based background scans using BullMQ and Redis",
      "Semgrep static analysis and OSV dependency checks",
      "Dashboard views for scan progress, findings and review history",
    ],
    verificationNote:
      "The repository documents a working review workflow; the project remains in progress and integrations require configuration.",
  },
  {
    index: "02",
    category: "Security Tool",
    title: "Smart Password Analyzer",
    description:
      "A client-side password analyzer that scores strength, flags common weaknesses and estimates brute-force crack time.",
    techStack: ["React", "TypeScript", "Chakra UI", "Vite"],
    githubUrl: "https://github.com/kisara579/smart-password-risk-analyzer",
    status: "Completed",
    slug: "smart-password-risk-analyzer",
    overview:
      "A small interactive tool that evaluates a password against length, character variety, repetition, sequential patterns and a short common-password list, then reports a score and risk category.",
    focusAreas: [
      "Rule-based strength scoring with Low, Medium and High risk labels",
      "Detection of missing character classes, repeated characters, sequences and common passwords",
      "Immediate feedback with identified issues and an estimated crack time",
    ],
    verificationNote:
      "The crack-time figure is a simplified estimate based on character-set size and an assumed one billion guesses per second; it is not a guarantee of real-world cracking time.",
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
      "Chart.js",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
    ],
    githubUrl: "https://github.com/Kisara579/AI_based_Birth_Cohort_Study",
    status: "Completed",
    slug: "birth-cohort-study",
    overview:
      "A maternal and neonatal risk-prediction project with low birth weight and preterm delivery outcome flows, a React dashboard, and a FastAPI inference service.",
    contributionSummary:
      "My contributions covered the low birth weight (LBW) and preterm delivery (PD) research tracks, along with implementing the dashboard that brings outcome selection, prediction, results and model metrics into one workflow.",
    focusAreas: [
      "Research and model evaluation for low birth weight and preterm delivery outcomes",
      "Dashboard overview for selecting available prediction outcomes",
      "Prediction forms, result presentation and model-metrics views",
      "Model comparison using XGBoost, Random Forest, Logistic Regression and Linear SVM",
    ],
    verificationNote:
      "This is a research prototype, not a clinical diagnostic tool. No model scores or clinical conclusions are stated here.",
  },
  {
    index: "04",
    category: "Network Programming",
    title: "TCP/UDP Chat Application",
    description:
      "A desktop group chat with a threaded server and switchable TCP and UDP messaging.",
    techStack: ["Python", "Socket Programming", "CustomTkinter"],
    githubUrl: "https://github.com/Kisara579/Socket_Programming_Project",
    status: "Completed",
    slug: "tcp-udp-chat",
    overview:
      "A client-server chat application that demonstrates reliable TCP streams and connectionless UDP datagrams through a CustomTkinter desktop interface.",
    focusAreas: [
      "Threaded TCP server supporting multiple connected clients",
      "UDP message broadcast to registered client addresses",
      "Client interface for switching protocols, displaying message status and receiving messages in background listeners",
    ],
    verificationNote:
      "Educational prototype: messages are unencrypted and the application does not implement user authentication.",
  },
];
