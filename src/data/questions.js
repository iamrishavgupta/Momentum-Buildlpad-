// Utility function to shuffle an array
const shuffleArray = (array) =>
  array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

// Original questions
export const baseQuestions = [
  {
    question: "What is the core concept that Kite (GoKite) positions itself as?",
    options: [
      "A social media AI platform",
      "A foundational infrastructure for autonomous agents",
      "A blockchain gaming marketplace",
      "A cloud storage service",
    ],
    answer: "A foundational infrastructure for autonomous agents",
  },

  {
    question: "Which of the following is not one of the features Kite advertises?",
    options: [
      "Cryptographic identity & authentication",
      "Agentic payments",
      "High-fee transaction costs",
      "Programmable governance",
    ],
    answer: "High-fee transaction costs",
  },
  {
    question: "What is the name of Kite’s consensus or protocol mechanism mentioned?",
    options: [
      "Proof of Stake (PoS)",
      "Proof of Artificial Intelligence (PoAI)",
      "Proof of Work (PoW)",
      "Delegated Proof of Stake (DPoS)",
    ],
    answer: "Proof of Artificial Intelligence (PoAI)",
  },
  {
    question: "What is the targeted average block time (or transaction latency) as per the site?",
    options: ["10 seconds", "1 second", "5 seconds", "30 seconds"],
    answer: "1 second",
  },
  {
    question: "Which of these is claimed to be near zero in Kite’s ecosystem?",
    options: ["Gas fees", "Agent reliability", "Identity cryptography", "Governance flexibility"],
    answer: "Gas fees",
  },
  {
    question: "“Agentic Network” in the Kite context refers to:",
    options: [
      "A social network for human users",
      "A marketplace for software agents to interact, transact, and be discovered",
      "A peer-to-peer lending protocol",
      "A cloud of IoT devices",
    ],
    answer: "A marketplace for software agents to interact, transact, and be discovered",
  },
  {
    question: "Which of the following metrics is mentioned on the site?",
    options: [
      "10,000 TPS (transactions per second)",
      "1.01 million highest daily agent interactions",
      "1.01 million gas cost per transaction",
      "100 seconds average confirmation time",
    ],
    answer: "1.01 million highest daily agent interactions",
  },
  {
    question: "What is not yet live, as indicated on the site?",
    options: ["Ozone Testnet", "Mainnet", "Ecosystem", "Community"],
    answer: "Mainnet",
  },
  {
    question: "What kinds of entities can have a verifiable identity in Kite’s vision?",
    options: [
      "Only human users",
      "AI models, agents, datasets, and digital services",
      "Only datasets",
      "Only hardware devices",
    ],
    answer: "AI models, agents, datasets, and digital services",
  },
  {
    question: "Which of the following best describes “programmable governance” as used in Kite’s description?",
    options: [
      "Rigid rules that can’t change",
      "Governance where permissions, constraints, and behavior can be coded and delegated",
      "Governance by majority voting only",
      "Governance that requires centralized control",
    ],
    answer: "Governance where permissions, constraints, and behavior can be coded and delegated",
  },
  // ... other questions here
];

// Optional: export shuffled version
export const getShuffledQuestions = () =>
  shuffleArray(
    baseQuestions.map((q) => ({
      ...q,
      options: shuffleArray(q.options),
    }))
  );
