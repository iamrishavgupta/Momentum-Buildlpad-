// Utility function to shuffle an array
const shuffleArray = (array) =>
  array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

// Original questions
export const baseQuestions = [
  {
    question: "What is the target raise for the MMT token sale on Buidlpad?",
    options: ["$1M", "$2.5M", "$4.5M", "$10M"],
    answer: "$4.5M",
  },
  {
    question: "How much of the tokens from this sale are unlocked at TGE?",
    options: ["0% (vesting only)", "50%", "75%", "100%"],
    answer: "100%",
  },
  {
    question: "What are the two FDV tiers mentioned for the sale?",
    options: ["$100M and $200M", "$250M and $350M", "$500M and $750M", "$1B and $2B"],
    answer: "$250M and $350M",
  },
  {
    question: "Which assets/currencies are accepted for the MMT sale (as stated)?",
    options: [
      "ETH and BTC",
      "SUI/USDC (Sui) & BNB (BNB Chain)",
      "USDT only",
      "SOL and ADA",
    ],
    answer: "SUI/USDC (Sui) & BNB (BNB Chain)",
  },
  {
    question: "Which program(s) were mentioned that give extra allocation/priority?",
    options: ["HODL & WAGMI programs", "VIP early bird only", "Airdrop-only program", "Referral program only"],
    answer: "HODL & WAGMI programs",
  },
  {
    question: "What is the scheduled KYC & subscription window for the sale?",
    options: [
      "Oct 1 → Oct 5",
      "Oct 22 (10:00 AM UTC) → Oct 25 (2:00 AM UTC)",
      "Nov 1 → Nov 3",
      "Sep 20 → Sep 22",
    ],
    answer: "Oct 22 (10:00 AM UTC) → Oct 25 (2:00 AM UTC)",
  },
  {
    question: "What is the scheduled contribution window for the sale?",
    options: [
      "Oct 24 (10:00 AM UTC) → Oct 25 (10:00 AM UTC)",
      "Oct 27 (10:00 AM UTC) → Oct 28 (10:00 AM UTC)",
      "Nov 1 (00:00 UTC) → Nov 2 (00:00 UTC)",
      "Oct 20 (12:00 UTC) → Oct 21 (12:00 UTC)",
    ],
    answer: "Oct 27 (10:00 AM UTC) → Oct 28 (10:00 AM UTC)",
  },
  {
    question: "Which of these is NOT listed as a core product/goal of Momentum (MMT)?",
    options: [
      "A concentrated liquidity market maker (CLMM) DEX on Sui",
      "Liquid staking for capital efficiency",
      "A mobile-only chat app",
      "Tokenized asset trading with compliance features",
    ],
    answer: "A mobile-only chat app",
  },
  {
    question: "Momentum’s DEX on Sui is described as aiming to be which model?",
    options: [
      "AMM with constant product only",
      "ve(3,3) DEX (concentrated liquidity model)",
      "Order-book only exchange",
      "Centralized exchange",
    ],
    answer: "ve(3,3) DEX (concentrated liquidity model)",
  },
  {
    question: "Which anti-abuse or eligibility measures are mentioned for the sale?",
    options: [
      "No KYC and no limits",
      "Per-user caps + anti-Sybil filters",
      "First-come-first-serve without checks",
      "Only invitations, no public rounds",
    ],
    answer: "Per-user caps + anti-Sybil filters",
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
