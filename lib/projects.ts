interface Project{
    slug: string;
    title: string;
    description: string;
    fullDescription: string;
    type: "mobile app" | "web app" | string,
    codeLink : string,
    demoLink: string,
    webLink: string,
    techStack : string[],
    category : string,
    imageUrl : string, 
    gallery: string[],
    appLink?: string, // link to appstore/playstore
}

// my projects actual data

export const projects : Project[] = [
    {
        slug: "chamapay",
        title: "Chamapay",
        description: "A circular saving mobile app",
        fullDescription:"",
        type: "mobile app",
        codeLink: "",
        demoLink: "",
        webLink: "https://chamapay-minipay.vercel.app/",
        techStack: ["react native", "Blockchain"],
        category: "Fintech",
        imageUrl: "https://chamapay-minipay.vercel.app/logo.png",
        gallery: [],
    },
    {
        slug: "earnbase",
        title: "Earnbase",
        description:"A platform where AI Agents can get instant access to human intelligence",
        fullDescription:"",
        type: "web app",
        codeLink:"https://github.com/jeffIshmael/earnbase-web",
        demoLink:"",
        webLink:"https://earnbase-web.vercel.app/",
        techStack:["NextJs", "Blockchain", "Skills", "AI"],
        category: "AI",
        imageUrl: "https://earnbase.vercel.app/logo.png",
        gallery: [],
    },
    {
        slug: "onramp-txt",
        title:"Onramp.txt",
        description:"Platform that allows you to onramp USDC to any wallet using a simple text command",
        fullDescription:"Onramp.txt is a platform that allows you to onramp USDC to any wallet using a simple text command. You can do it via the web app or via a telegram bot ",
        type: "web app",
        codeLink:"https://github.com/jeffIshmael/onramp.txt",
        demoLink:"",
        webLink:"https://onramp-txt.vercel.app/",
        techStack:["NextJs", "Blockchain", "Telegram bot", "AI"],
        category: "Fintech",
        imageUrl: "https://onramp-txt.vercel.app/logo.png",
        gallery: [],
    },{
        slug: "circle-pool",
        title: "Circle Pool",
        description: "A social web app that brings the traditional rotating savings model online",
        fullDescription: "CirclePool brings the traditional rotating savings model online, but with a powerful twist: a portion of each payout (set by the circle creator) stays in the group fund, creating a growing reserve that enables micro-loans and sustainable wealth building for your community.",
        type: "web app",
        codeLink: "https://github.com/jeffIshmael/circlePool",
        demoLink: "",
        webLink: "https://circle-pool.vercel.app",
        techStack: ["NextJs", "Blockchain", "Stablecoin"],
        category: "Fintech",
        imageUrl: "https://circle-pool.vercel.app/images/circleLogo.png",
        gallery: [],
    },
    {
        slug: "raffle-up",
        title: "Raffle Up",
        description: "Pick lucky numbers, enter raffles with cUSD, and win transparent, on-chain prizes — all powered by Celo.",
        fullDescription: "RaffleUp is a decentralized raffle platform built on the Celo blockchain that brings the excitement of raffles to Web3. Users can select numbers in a bus-seat style interface, purchase tickets with cUSD, and participate in transparent, on-chain raffles with automatic smart contract-based payouts. All transactions are transparent, immutable, and controlled by audited smart contracts.",
        type: "web app",
        codeLink: "",
        demoLink: "",
        webLink: "",
        techStack: ["Next.js", "TypeScript", "Turborepo", "Celo", "cUSD"],
        category: "Gaming",
        imageUrl: "",
        gallery: [],
    }
]