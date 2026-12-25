// Shared placeholders can be overridden after the spread in each project.
const pending = {
  tools: "[ADD MODELS AND TOOLS]",
  results: "[ADD RESULT, METRIC AND EVALUATION DATASET]",
  role: "[ADD YOUR CONTRIBUTION]",
  github: "",
  demo: "",
  embed: "",
};
export const projects = [
  {
    ...pending,
    slug: "adaptive-deepfake-detection",
    title: "Adaptive Deepfake Detection",
    summary: "A deepfake detector with a self-destruct and recovery layer.",
    image: "/project-0.webp",
    alt: "Illustration of a facial mesh over a profile",
    tags: ["Computer vision", "Deepfakes", "AI security"],
    problem:
      "How can a detector respond to manipulation while protecting its own operation?",
    approach:
      "My final year project pairs adaptive detection with a self-destruct and recovery layer. [ADD DESIGN DETAILS]",
  },
  {
    ...pending,
    slug: "face-forgery-localization",
    title: "Face Forgery Localization",
    summary:
      "Locating altered facial regions through pixel adjacency analysis.",
    image: "/project-1.webp",
    alt: "Illustrative heat map around an eye",
    tags: ["Image forensics", "Localization"],
    problem: "A binary forgery label leaves the location of an edit unknown.",
    approach:
      "Analyze neighboring pixels for forensic traces of manipulation. [ADD METHOD]",
  },
  {
    ...pending,
    slug: "intrusion-detection",
    title: "Adversarial Robustness in Intrusion Detection",
    summary:
      "Studying how adversarial inputs affect network intrusion detectors.",
    image: "/project-2.webp",
    alt: "Blue network cables connected to a switch",
    tags: ["Adversarial ML", "Network security"],
    problem:
      "How reliable are ML-based intrusion detectors when network inputs change deliberately?",
    approach: "[ADD EVALUATION DESIGN]",
  },
  {
    ...pending,
    slug: "finance-copilot",
    title: "SME Finance Copilot",
    summary: "An AI agent for small-business finance.",
    image: "/project-3.webp",
    alt: "Stacks of coins in front of a financial chart",
    tags: ["AI agents", "Finance"],
    problem:
      "Which financial tasks can small-business owners safely delegate to an AI agent?",
    approach: "[ADD AGENT WORKFLOW]",
  },
];
export type Project = (typeof projects)[number];
