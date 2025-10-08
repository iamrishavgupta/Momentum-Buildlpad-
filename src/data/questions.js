// Utility function to shuffle an array
const shuffleArray = (array) =>
  array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

// Original questions
export const baseQuestions = [
  {
    question: "What is Zama primarily known for?",
    options: [
      "Distributed databases",
      "Fully Homomorphic Encryption (FHE) tools and libraries",
      "Frontend web frameworks",
      "Mobile app development",
    ],
    answer: "Fully Homomorphic Encryption (FHE) tools and libraries",
  },
  {
    question: "What does Fully Homomorphic Encryption (FHE) allow you to do?",
    options: [
      "Store data more cheaply on disk",
      "Compute on encrypted data without decrypting it",
      "Increase network bandwidth",
      "Automatically generate smart contracts",
    ],
    answer: "Compute on encrypted data without decrypting it",
  },
  {
    question: "Which Zama project is a privacy-preserving ML framework built on FHE?",
    options: ["Concrete ML", "ZamaDB", "ZamaWeb", "ZamaMobile"],
    answer: "Concrete ML",
  },
  {
    question: "What is the purpose of the Concrete compiler from Zama?",
    options: [
      "Compile encrypted computations into an executable FHE program",
      "Convert JavaScript to Python",
      "Optimize images for web",
      "Transpile Solidity to Rust",
    ],
    answer: "Compile encrypted computations into an executable FHE program",
  },
  {
    question: "Zama aims to become which layer for blockchains?",
    options: [
      "Consensus layer",
      "Confidentiality layer that enables encrypted on-chain computation",
      "Network routing layer",
      "Frontend UI layer",
    ],
    answer: "Confidentiality layer that enables encrypted on-chain computation",
  },
  {
    question: "Which of the following is an effect/benefit Zama highlights for using FHE?",
    options: [
      "FHE eliminates the need for encryption entirely",
      "FHE keeps data encrypted even during processing, preserving privacy",
      "FHE replaces public-key cryptography",
      "FHE guarantees zero latency",
    ],
    answer: "FHE keeps data encrypted even during processing, preserving privacy",
  },
  {
    question: "Concrete ML is designed to help which group of users most directly?",
    options: [
      "Graphic designers",
      "Machine learning practitioners/data scientists who want privacy-preserving inference",
      "Mobile game developers",
      "SEO specialists",
    ],
    answer: "Machine learning practitioners/data scientists who want privacy-preserving inference",
  },
  {
    question: "Which of these is a real Zama initiative mentioned on the site?",
    options: [
      "Zama Developer Program (support and rewards for developers)",
      "Zama Social Network",
      "Zama NFT Marketplace",
      "Zama Email Service",
    ],
    answer: "Zama Developer Program (support and rewards for developers)",
  },
  {
    question: "Zama’s approach to scaling FHE workloads often mentions offloading to what?",
    options: [
      "Coprocessors or external FHE coprocessors",
      "Mobile phones",
      "Browser localStorage",
      "Email servers",
    ],
    answer: "Coprocessors or external FHE coprocessors",
  },
  {
    question: "Zama’s Concrete / Concrete ML tooling is released under which general style of availability?",
    options: [
      "Proprietary closed-source only",
      "Open-source libraries and tools",
      "Only available as a commercial SaaS with no repo",
      "Embedded in a browser plugin only",
    ],
    answer: "Open-source libraries and tools",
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
