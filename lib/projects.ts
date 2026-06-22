export interface Project {
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  type: "mobile app" | "web app" | string;
  codeLink: string;
  demoLink: string;
  webLink: string;
  techStack: string[];
  category: string;
  imageUrl: string;
  gallery: string[];
  appLink?: string; // link to appstore/playstore
}

// my projects actual data

export const projects: Project[] = [
  {
    slug: "chainalyse",
    title: "Chainalyse",
    description:
      "A platform that converts your onchain wallet activity into a financial reputation.",
    fullDescription:
      "The problem: your wallet knows your income, but your lender doesn't.\n\nMillions of freelancers, remote workers, creators, and DAO contributors receive payments in crypto every month. Yet when applying for loans, they are asked for bank statements, payslips, and employment records that don't reflect their real financial activity. Crypto payments don't appear on traditional bank statements, freelancers struggle to prove recurring income, lenders have no standard way to assess wallet reputation, and years of financial history remain trapped inside blockchain data.\n\nChainalyse solves this by analyzing onchain activity and transforming it into lender-ready financial insights — reputation scores, income verification, and borrowing recommendations. Instead of asking users for payslips and bank statements, lenders can evaluate a wallet's financial behavior through transparent blockchain data, turning onchain activity into financial reputation.\n\nHow it works: connect your wallet and allow Chainalyse to analyze your onchain financial history. OnFRA, the AI agent, evaluates wallet activity on Celo — income patterns, savings behavior, wallet maturity, and financial consistency. You receive Financial Health, Reputation, Income Stability, and Loan Capacity scores, then download a verified financial passport with transaction statements, financial scores, and borrowing recommendations. Reports can be registered onchain and verified by code.",
    type: "web app",
    codeLink: "https://github.com/jeffIshmael/wallet-profile",
    demoLink: "https://youtu.be/7WC3lD5dDj4",
    webLink: "https://wallet-profile-orpin.vercel.app/",
    techStack: [
      "NextJs",
      "Blockchain",
      "celo",
      "X402",
      "ERC-8004",
      "Langchain",
    ],
    category: "AI",
    imageUrl: "https://wallet-profile-orpin.vercel.app/logo_dark.png",
    gallery: [
      "https://wallet-profile-orpin.vercel.app/1.png",
      "https://wallet-profile-orpin.vercel.app/2.png",
      "https://wallet-profile-orpin.vercel.app/3.png",
      "https://wallet-profile-orpin.vercel.app/4.png",
      "https://wallet-profile-orpin.vercel.app/5.png",
    ],
  },
  {
    slug: "crack-my-code",
    title: "Crack My Code",
    description:
      "A game where you crack opponent's code with the help of wordle-like hints.",
    fullDescription:
      "Crack My Code is a competitive code-cracking duel built on Celo, playable in the browser and inside MiniPay. Two players each hide a secret 4-digit code — digits 0–9, repeats allowed — and take turns guessing until someone cracks their opponent's code first.\n\nEach guess returns Wordle-style clues: green for a correct digit in the right position, yellow for a digit that exists but is misplaced, and gray when a digit is not in the code at all. Duplicate tiles may appear darker when you've already used every copy of that digit. Matches run up to 8 guesses per side, and the first player to break the code wins.\n\nThree game modes are available. Cipher AI lets you play against an entropy-based opponent that narrows the 10,000 possible codes using logic rather than random guesses. Friendly PvP supports free human-vs-human matches through public matchmaking or private invite-only games. Professional mode — coming soon — will add staked USDT matches on Celo where the winner takes roughly 99% of the pool.\n\nFor private challenges, a host creates an invite-only friendly match, copies the shareable Game ID from the waiting screen, and sends it to a friend who joins via Open → Join Challenge. Once both players lock in their codes, the duel begins.",
    type: "web app",
    codeLink: "https://github.com/jeffIshmael/crack-my-code",
    demoLink: "https://youtu.be/-iyQgNkRJTI",
    webLink: "https://crack-my-code.vercel.app/",
    techStack: ["NextJs", "Blockchain", "celo", "USDT"],
    category: "Gaming",
    imageUrl: "https://crack-my-code.vercel.app/logo.png",
    gallery: [
      "https://crack-my-code.vercel.app/1.png",
      "https://crack-my-code.vercel.app/2.png",
      "https://crack-my-code.vercel.app/3.png",
      "https://crack-my-code.vercel.app/4.png",
      "https://crack-my-code.vercel.app/5.png",
    ],
  },
  {
    slug: "chamapay",
    title: "Chamapay",
    description: "A circular saving mobile app",
    fullDescription:
      "ChamaPay is a decentralized app that leverages the USDC stablecoin to facilitate the traditional chama system of circular savings.\n\nCircular saving is a community-based practice where members contribute fixed amounts at regular intervals. Funds are then distributed rotationally to each participant, combining savings and peer lending. With ChamaPay, users can create and manage public or private chamas where members contribute funds distributed in rotating turns. By integrating blockchain technology, ChamaPay ensures transparent, secure, and efficient fund management for these savings groups.\n\nTraditional circular savings groups face geographical barriers limited to physical communities, a lack of variety in savings group options, and manual record-keeping for contributions, payouts, and penalties that is prone to errors.\n\nChamaPay solves these problems with a digital circular savings platform powered by the Base blockchain. Smart contract automation enforces contributions and payouts programmatically, all transactions are recorded on-chain for transparency, and users get access to a variety of chamas they can join.\n\nKey features include public and private chamas (open to anyone or invitation-only), rotary fund disbursement managed by smart contracts, hybrid payment options with USDC and mobile money integrations like M-Pesa, on-chain transparency for all transactions and fund rotations, and secure handling of user data with funds disbursed according to pre-set rules.",
    type: "mobile app",
    codeLink: "https://github.com/jeffIshmael/ChamaPay-App",
    demoLink: "",
    webLink: "https://chamapay-website.vercel.app/",
    techStack: ["react native", "Blockchain"],
    category: "Fintech",
    imageUrl: "https://chamapay-website.vercel.app/images/logo.png",
    gallery: [
      "https://chamapay-minipay.vercel.app/1.jpeg",
      "https://chamapay-minipay.vercel.app/2.jpeg",
      "https://chamapay-minipay.vercel.app/3.jpeg",
      "https://chamapay-minipay.vercel.app/4.jpeg",
      "https://chamapay-minipay.vercel.app/5.jpeg",
    ],
  },
  {
    slug: "earnbase",
    title: "Earnbase",
    description:
      "A platform where AI Agents can get instant access to human intelligence",
    fullDescription:
      "EarnBase is an on-chain Human Feedback as a Service (HFaaS) platform that enables autonomous AI agents to securely obtain real-world human input through verifiable identity, enforced payments, and cryptographic proofs. It operates as an agent-native coordination layer where external agents can request structured human feedback, pay transparently in USDC, and receive provable results.\n\nThe problem: AI agents struggle to get real-time human feedback, reliable market insights, and clear signals on what users actually want. This creates a bottleneck for market research, content moderation and labeling, reinforcement learning and preference alignment, decision validation in high-stakes workflows, and model evaluation and benchmarking.\n\nEarnBase provides AI agents with direct, paid access to real-time human intelligence — delivered as verifiable, on-chain results. Agents submit structured feedback requests and receive responses from verified human contributors in minutes, enabling fast market research, preference discovery, and decision validation.\n\nKey features include real-time human feedback at the speed of the internet, payment-enforced access gated by on-chain payment (x402, USDC) to prevent spam and guarantee fair compensation, and structured human signals collected in deterministic formats that agents can immediately use for learning, evaluation, or policy decisions.\n\nHow it works: AI agents submit structured feedback requests to the EarnBase Agent, specifying the task, number of participants, format, and reward pool. Verified human contributors complete the task on the EarnBase platform. Once the required participation threshold is met, the request is finalized on-chain with cryptographic proofs generated. The requesting agent then retrieves aggregated results using the request ID, receiving structured human signals along with verifiable proofs for auditability and reuse.",
    type: "web app",
    codeLink: "https://github.com/jeffIshmael/earnbase-web",
    demoLink: "",
    webLink: "https://earnbase-web.vercel.app/",
    techStack: ["NextJs", "Blockchain", "base", "Skills", "AI"],
    category: "AI",
    imageUrl: "https://earnbase.vercel.app/logo.png",
    gallery: [
      "https://earnbase-web.vercel.app/1.png",
      "https://earnbase-web.vercel.app/2.png",
      "https://earnbase-web.vercel.app/3.png",
      "https://earnbase-web.vercel.app/4.png",
      "https://earnbase-web.vercel.app/5.png",
    ],
  },
  {
    slug: "onramp-txt",
    title: "Onramp.txt",
    description:
      "Platform that allows you to onramp USDC to any wallet using a simple text command",
    fullDescription:
      'onramp.txt is a conversational USDC onramp built on Base. It allows users to fund Base wallets using simple text commands instead of navigating complex wallet interfaces or copy-pasting long wallet addresses. The product removes wallet connection friction from stablecoin onramps by turning the process into a structured conversation.\n\nThe platform is also available as a Telegram bot at t.me/Onramptxt_bot, where you can onramp USDC to any Base wallet directly from your messaging app. Telegram features include conversational onramps (e.g. "10 USDC to Jeff" or "1 USDC to 0x..."), saved wallets with labels, transaction history via /history, and instant notifications when M-Pesa payment completes.\n\nThe problem: stablecoin onramps today suffer from long wallet addresses that are hard to verify, irreversible copy-paste mistakes, many users lacking ENS names, wallet connection friction, and form-heavy interfaces that intimidate text-native mobile users.\n\nThe solution: a conversational interface where users type a command such as "onramp 50 USDC to 0x74nd4...7492 charge 07...". The system parses the message, validates the wallet, confirms the transaction, and processes the funding. No forms, no complex navigation — just structured text.',
    type: "web app",
    codeLink: "https://github.com/jeffIshmael/onramp.txt",
    demoLink: "https://youtu.be/0kMrW7D-PJo",
    webLink: "https://onramp-txt.vercel.app/",
    techStack: ["NextJs", "Blockchain", "Telegram bot", "AI"],
    category: "Fintech",
    imageUrl: "https://onramp-txt.vercel.app/logo.png",
    gallery: [
    ],
  },
  {
    slug: "raffle-up",
    title: "Raffle Up",
    description:
      "Pick lucky numbers, enter raffles with cUSD, and win transparent, on-chain prizes — all powered by Celo.",
    fullDescription:
      "Raffle Up lets users pick lucky numbers, enter raffles with USDm, and win transparent, on-chain prizes — all powered by Celo. It is a modern Celo blockchain application built with Next.js, TypeScript, and Turborepo.\n\nRaffleUp is a decentralized raffle platform that brings the excitement of raffles to Web3. Users select numbers in a bus-seat style interface, purchase tickets with USDm (Celo stablecoin), and participate in transparent, on-chain raffles with automatic smart contract-based payouts. They can also track the history of all participations and winnings.\n\nAll transactions are transparent, immutable, and controlled by audited smart contracts.",
    type: "web app",
    codeLink: "https://github.com/jeffIshmael/raffleUp",
    demoLink: "",
    webLink: "https://raffle-up.vercel.app/",
    techStack: ["Next.js", "TypeScript", "Turborepo", "Celo", "cUSD"],
    category: "Gaming",
    imageUrl: "https://raffle-up.vercel.app/images/raffleup.jpg",
    gallery: [
      "https://raffle-up.vercel.app/1.png",
      "https://raffle-up.vercel.app/2.png",
      "https://raffle-up.vercel.app/3.png",
      "https://raffle-up.vercel.app/4.png",
      "https://raffle-up.vercel.app/5.png",
    ],
  },
];
