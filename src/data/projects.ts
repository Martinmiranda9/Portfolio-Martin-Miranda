export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  slug?: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudy?: {
    challenge: string;
    approach: string;
    features?: { title: string; description: string }[];
    screenshots?: string[];
    videoUrl?: string;
    thumbnail?: string;
    reportUrl?: string;
    awards?: {
      title: string;
      description: string;
    }[];
    tables?: {
      title: string;
      headers: string[];
      rows: string[][];
    }[];
  };
}

export const projects: Project[] = [
  {
    title: "Vigil 24x7",
    description:
      "Intelligent management system for private security with automated digitization of operational processes.",
    tags: [".NET", "Angular", "TypeScript", "SQL Server", "Docker", "OCR"],
    link: "https://github.com/Martinmiranda9/Sistema-de-Gestion-de-Vigiladores---V24X7",
    slug: "vigil-24x7",
    caseStudy: {
      challenge:
        "Private security companies manage shift schedules and attendance records using handwritten paper forms, leading to manual data entry errors, delayed reporting, and inefficient resource allocation across multiple sites.",
      approach:
        "Built an integral platform for human resources optimization and attendance control. The system implements an OCR (Optical Recognition) engine to transform handwritten shift forms into processable digital data, eliminating manual entry errors. Includes an automated dashboard for critical metrics visualization and real-time personnel management.",
      features: [
        {
          title: "OCR Engine",
          description:
            "Optical Character Recognition system that transforms handwritten shift schedules into structured digital data, eliminating manual entry errors.",
        },
        {
          title: "AI-First Workflow",
          description:
            "Intelligent processing pipeline that automates data extraction, validation, and integration into the management system.",
        },
        {
          title: "Automated Dashboard",
          description:
            "Real-time visualization of critical metrics: attendance, shift coverage, overtime hours, and personnel allocation across sites.",
        },
        {
          title: "CI/CD Pipeline",
          description:
            "Containerized with Docker and automated deployments via GitHub Actions for continuous integration and delivery.",
        },
      ],
      thumbnail: "/images/vigil/vigil1.png",
      screenshots: [
        "/images/vigil/vigil1.png",
        "/images/vigil/vigil2.png",
        "/images/vigil/vigil3.png",
        "/images/vigil/vigil4.png",
        "/images/vigil/vigil5.png",
        "/images/vigil/vigil6.png",
      ],
    },
  },
  {
    title: "AgroNexo",
    description:
      "Product landing page for a platform where farmers find professionals near their fields and run the farm with them in a shared workspace.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    slug: "agronexo",
    liveUrl: "https://landing-agronexo.vercel.app/",
    caseStudy: {
      challenge:
        "AgroNexo had to explain a product with several moving parts on a single page: AI-assisted search for professionals, a shared workspace, data entry over WhatsApp, and an AI agent per role. The challenge was to order all of that for a farmer arriving from a phone, without turning the page into a wall of text or promising more than the product actually does.",
      approach:
        "Designed and built the landing page with Next.js and React, laid out with Tailwind CSS and animated with Framer Motion. The page is structured as six numbered blocks that move from problem to product, each with its own visual demo: a search field that types itself, the real farm dashboard, a WhatsApp conversation, and the agent cards per role. Animations fire on viewport entry and typography is served through next/font to avoid layout shifts.",
      features: [
        {
          title: "Hero with Rotating Headline",
          description:
            "The headline cycles through agronomists, accountants, lawyers, and investors with a typing effect, showing every profile a farmer can add to the team in a single block.",
        },
        {
          title: "Live Assisted Search",
          description:
            "A search field that types out a real request from the field, illustrating how the AI builds the brief for the professional the farmer needs.",
        },
        {
          title: "Embedded Farm Dashboard",
          description:
            "A full-scale replica of the AgroNexo panel inside the landing page: season, area, crops, recent activity, and task progress, with sample data that stays consistent across every card.",
        },
        {
          title: "WhatsApp Demo",
          description:
            "A phone mockup with a voice note arriving in the farm chat, showing how activities are logged without opening the platform.",
        },
        {
          title: "AI Agents by Discipline",
          description:
            "Three cards explaining how an agent is assigned per discipline, what farm context it works from, and how it drafts orders the farmer confirms.",
        },
        {
          title: "Role-Based Content",
          description:
            "A selector between farmer, agronomist, accountant, lawyer, and investor that swaps the content in place, so each visitor sees what applies to them.",
        },
      ],
      thumbnail: "/images/agronexo/agronexo-1.png",
      screenshots: [
        "/images/agronexo/agronexo-1.png",
        "/images/agronexo/agronexo-2.png",
        "/images/agronexo/agronexo-3.png",
        "/images/agronexo/agronexo-4.png",
        "/images/agronexo/agronexo-5.png",
      ],
    },
  },
  {
    title: "AgroNexo · Platform",
    description:
      "Farmers and professionals find each other and work in a collaborative space, each alongside their own AI agent.",
    tags: ["Next.js", "React", "TypeScript", ".NET", "PostgreSQL", "Gemini"],
    link: "https://github.com/Martinmiranda9/AgroNexo",
    slug: "agronexo-app",
    githubUrl: "https://github.com/Martinmiranda9/AgroNexo",
    liveUrl: "https://agro-nexo.vercel.app",
    caseStudy: {
      challenge:
        "A farmer works with agronomists, accountants, lawyers and investors, but each of them handles their part separately, across spreadsheets, voice notes and paperwork. Finding the right professional depends on word of mouth and, even with the team in place, nobody sees the whole farm.",
      approach:
        "Built a multi-tenant platform with Next.js 15 and React 19 on the frontend and a .NET 8 API following Clean Architecture on top of PostgreSQL and PostGIS. Farmers describe what they need in their own words; the AI agent (Gemini) interprets it and a scoring engine ranks professionals by proximity, verified license, specialty, experience and availability. Once the professional accepts, they join the farm's workspace and the whole team works on the same data. The project is still in development and the screenshots show sample data.",
      features: [
        {
          title: "AI Agent Search",
          description:
            "Farmers write what they need and the agent detects profession, area, hectares, crops and urgency. It recommends professionals and explains why they fit.",
        },
        {
          title: "Two-sided Matching",
          description:
            "The AI drafts the request brief and the professional accepts or declines it from their own panel. Contact details are shared only once both sides agree.",
        },
        {
          title: "Collaborative Farm Workspace",
          description:
            "Farmer, agronomist, accountant, lawyer and investor work on the same farm, each with the permissions of their role.",
        },
        {
          title: "A Personal AI Agent for Everyone",
          description:
            "Farmers and professionals each have their own AI agent, working together with them inside the farm's workspace.",
        },
        {
          title: "Campaign Dashboard",
          description:
            "Sown area, labor progress, crops, upcoming harvests and recent team activity on a single screen.",
        },
        {
          title: "Plots and Work Orders",
          description:
            "Plots drawn on satellite imagery or imported from KMZ/KML, and orders with inputs, assignee, PDF and a link for contractors without an account.",
        },
        {
          title: "Accountant Workspace",
          description:
            "Tax status per taxpayer ID, due dates, monthly documents and a client portfolio that surfaces what needs attention first.",
        },
      ],
      thumbnail: "/images/agronexo-app/login.webp",
      screenshots: [
        "/images/agronexo-app/busqueda-ia.webp",
        "/images/agronexo-app/resultados-ia.webp",
        "/images/agronexo-app/solicitudes-profesional.webp",
        "/images/agronexo-app/dashboard-campo.webp",
        "/images/agronexo-app/ordenes-equipo.webp",
        "/images/agronexo-app/lotes-mapa.webp",
        "/images/agronexo-app/cosecha.webp",
        "/images/agronexo-app/contador.webp",
      ],
    },
  },
  {
    title: "Ley Clara",
    description:
      "AI-powered legal platform that translates complex laws into plain language and provides advanced tools for legal professionals.",
    tags: [
      "Angular",
      "TypeScript",
      "PrimeNG",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "RAG",
      "LLMs",
    ],
    link: "https://github.com/Martinmiranda9",
    slug: "ley-clara",
    caseStudy: {
      challenge:
        "Legal regulations are written in complex technical language that most citizens cannot understand. At the same time, legal professionals lack automated tools to analyze, cross-reference, and stay updated on regulatory changes efficiently, resulting in time-consuming manual processes.",
      approach:
        "Designed and developed an AI-powered legal intelligence platform using RAG (Retrieval-Augmented Generation) with LLMs to interpret and analyze legislation. The frontend is built with Angular and PrimeNG, the backend with Node.js and Express, and data is managed through PostgreSQL and MongoDB. Integrates government APIs, OAuth 2.0 + JWT authentication, and is deployed via Docker with Swagger documentation.",
      features: [
        {
          title: "Plain Language Translation",
          description:
            "Translates complex legal regulations into simple, clear language with practical examples and actionable steps for any citizen.",
        },
        {
          title: "Contextual AI Search",
          description:
            "Natural language queries powered by RAG that return precise answers based on current legislation and legal databases.",
        },
        {
          title: "Legal Document Analysis",
          description:
            "Interprets uploaded PDFs or legal texts and suggests related regulations and case law automatically.",
        },
        {
          title: "Personalized Legal Alerts",
          description:
            "Notifies users of relevant regulatory changes based on their profile, industry, or area of interest.",
        },
        {
          title: "Regulation Validation",
          description:
            "Indicates whether a law is currently in force, has been modified, or has been repealed.",
        },
        {
          title: "Legal Impact Simulation",
          description:
            "Shows how a specific law affects a person, company, or activity through scenario-based analysis.",
        },
        {
          title: "Professional Dashboard",
          description:
            "Allows legal professionals to manage consultations, documents, and generate structured legal reports.",
        },
      ],
      thumbnail: "/images/ley-clara/ley-clara-1.png",
      screenshots: [
        "/images/ley-clara/ley-clara-1.png",
        "/images/ley-clara/ley-clara-2.png",
        "/images/ley-clara/ley-clara-3.png",
        "/images/ley-clara/ley-clara-4.png",
      ],
    },
  },
  {
    title: "Vivero Quilino",
    description:
      "Full-stack agricultural e-commerce platform for the digitalization and scalability of regional sales.",
    tags: [
      "Node.js",
      "Angular",
      "TypeScript",
      "PrimeNG",
      "Tailwind CSS",
      "MySQL",
    ],
    link: "https://github.com/Martinmiranda9/Vivero-Quilino-",
    slug: "vivero-quilino",
    caseStudy: {
      challenge:
        "The Quilino Municipal Nursery needed to modernize its sales processes, which were carried out in a traditional and limited way. The challenge was to design a digital solution that would centralize the product catalog, manage orders in real time, and expand the nursery's reach toward a functional and scalable e-commerce model.",
      approach:
        "Developed the end-to-end user interface alongside a team, prioritizing modular architecture and reactivity. The platform enables fluid catalog navigation, shopping cart management, and clean integration with backend services. A professional design system was implemented using advanced component libraries to guarantee an optimal user experience (UX).",
      features: [
        {
          title: "Reactive Catalog",
          description:
            "Dynamic interface built with Angular that allows filtering and searching agricultural products with high performance.",
        },
        {
          title: "E-commerce Management",
          description:
            "Shopping cart system and automated order flow linked with WhatsApp to simplify sales conversion.",
        },
        {
          title: "Inventory Management (CRUD)",
          description:
            "Implementation of a complete system for adding, removing, and modifying products and services, ensuring the catalog is kept updated in real time.",
        },
      ],
      thumbnail: "/images/vivero/vivero8.png",
      screenshots: [
        "/images/vivero/vivero8.png",
        "/images/vivero/vivero5.png",
        "/images/vivero/vviero6.png",
        "/images/vivero/vivero3.png",
        "/images/vivero/vivero4.png",
        "/images/vivero/vivero7.png",
        "/images/vivero/vivero9.png",
      ],
    },
  },
  {
    title: "Proyecto Lemanjá",
    description:
      "An immersive and interactive visual experience inspired by the ocean and Lemanjá mythology, combining premium analog sea photography with fluid animations and refined editorial design.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    link: "https://github.com/Martinmiranda9/Project-Lemanja",
    slug: "proyecto-lemanja",
    githubUrl: "https://github.com/Martinmiranda9/Project-Lemanja",
    liveUrl: "https://project-lemanja.netlify.app/",
    caseStudy: {
      challenge:
        "The challenge was to design a premium landing page that conveys calm, depth, and exclusivity through the sea. Photography had to be the absolute protagonist, requiring optimal loading performance without losing visual quality, and achieving transitions that simulate the movement of waves.",
      approach:
        "Developed a highly aesthetic interface using Next.js and Framer Motion to achieve fluid animations that mimic the movement of water. I implemented an editorial layout with Playfair Display and Space Mono typography, optimizing heavy images using Next Image and utilizing advanced horizontal scroll techniques and progressive blur effects.",
      features: [
        {
          title: "Immersive Experience",
          description:
            "Use of blurred backdrops (backdrop-filter) and fluid transitions that simulate marine movement when scrolling.",
        },
        {
          title: "Premium Editorial Design",
          description:
            "Sophisticated typography and asymmetric layouts inspired by high-end art and photography magazines.",
        },
        {
          title: "Interactive Gallery",
          description:
            "Interactive section dividing the view of the sea into three pillars: The Sea, The Current, and The Depth.",
        },
        {
          title: "Dynamic Horizontal Scroll",
          description:
            "Fluid horizontal navigation to explore different destinations and photographs from French Polynesia.",
        },
      ],
      thumbnail: "/images/projectlemanja/pl1.png",
      screenshots: [
        "/images/projectlemanja/pl1.png",
        "/images/projectlemanja/pl2.png",
        "/images/projectlemanja/pl3.png",
        "/images/projectlemanja/pl4.png",
      ],
    },
  },
];
