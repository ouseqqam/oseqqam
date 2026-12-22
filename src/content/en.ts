import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Oussama Seqqam · Full-stack engineer and former teacher",
    description:
      "Portfolio of Oussama Seqqam, a full-stack engineer in Casablanca who builds AI-assisted platforms with Next.js, NestJS and React Native, and who used to teach computing in middle school.",
  },
  nav: [
    {
      "id": "about",
      "label": "The professor"
    },
    {
      "id": "lectures",
      "label": "Lectures"
    },
    {
      "id": "wama",
      "label": "Wama"
    },
    {
      "id": "audinex",
      "label": "Audinex"
    },
    {
      "id": "kooul",
      "label": "Kooul"
    },
    {
      "id": "ora-cash",
      "label": "ORA Cash"
    },
    {
      "id": "subjects",
      "label": "Subjects"
    },
    {
      "id": "path",
      "label": "Path"
    },
    {
      "id": "office",
      "label": "Office hours"
    }
  ],
  loader: { label: "Taking attendance" },
  hero: {
    kicker: "Lecture 00 · Introduction",
    firstName: "Oussama",
    lastName: "Seqqam",
    alias: "a.k.a. the professor",
    tagline:
      "Full-stack engineer. Former middle-school computing teacher. Now teaching machines, with a master's in AI at ENSIAS.",
    primaryCta: "Start the course",
    secondaryCta: "Office hours",
    cv: { label: "Download my CV", href: "/cv/Oussama-Seqqam-CV-EN.pdf" },
    scrollHint: "Scroll to enter the lecture hall",
    boardLines: ["learn → build → teach", "f(idea) = product", "Lecture 01"],
  },
  about: {
    kicker: "Lecture 01",
    title: "Who's teaching today",
    intro:
      "I started in a middle-school classroom, teaching the basics of computing. Today I build the systems myself, from the database to the last animation, and I still explain them like a teacher.",
    card: {
      title: "Tonight's class",
      rows: [
        {
          label: "Teacher",
          value: "Oussama Seqqam"
        },
        {
          label: "Subject",
          value: "Full-stack, mobile and AI"
        },
        {
          label: "Room",
          value: "Casablanca, Morocco"
        },
        {
          label: "Also a student",
          value: "Master's in AI, ENSIAS"
        },
        {
          label: "Open to",
          value: "Full-time roles and freelance work"
        }
      ]
    },
    arc: [
      {
        step: "01",
        title: "The student",
        text: "A bachelor's in mathematics and computer science, then four years at 1337 (42 Network), graduating as a Digital Architect.",
      },
      {
        step: "02",
        title: "The teacher",
        text: "Trained at CRMEF Rabat, then taught the basics of computing in middle school: first programs with Scratch, workshops, and every lesson and exam written myself.",
      },
      {
        step: "03",
        title: "The engineer",
        text: "SQLI, then two and a half years at Ora Technologies across four products, then an AI recruitment platform built end to end at Wama Link.",
      },
      {
        step: "04",
        title: "The researcher",
        text: "Now completing a master's degree in artificial intelligence at ENSIAS, while shipping AI features in production.",
      },
    ],
    stats: [
      { value: 3, label: "years as a software engineer", detail: "At ORA Technologies, then Wama Link" },
      { value: 6, label: "products worked on", detail: "Wama Recruitment, Audinex, Kooul, Kooul Admin, ORA Cash and ORA Maroc" },
      { value: 3, label: "languages spoken", detail: "Arabic, French and English" },
    ],
  },
  lectures: {
    kicker: "Lectures 02 – 10",
    title: "The course material",
    intro: "Nine lectures, grouped by where I gave them: what I built, with what, and where you can try it.",
    groups: [
      {
        id: "wama-link",
        name: "Wama Link",
        role: "Full-stack engineer",
        period: "May 2026 – now · Casablanca",
        summary: "An AI recruitment platform built from zero, and tax simulators for a client.",
        items: [
          {
            id: "wama",
            number: "02",
            title: "Wama Recruitment",
            company: "Wama Link",
            role: "Sole full-stack engineer",
            stack: [
              "Next.js",
              "NestJS",
              "PostgreSQL + pgvector",
              "Redis + BullMQ",
              "Gemini",
              "Docker"
            ],
            summary: "An AI-assisted recruitment platform that turns emails and CVs into matched, assessed and anonymized candidates. I chose the whole stack and built every layer.",
            points: [
              "AI CV extraction, email offer import and semantic matching with embeddings",
              "Recorded online assessments reviewed by AI, then by a recruiter",
              "Anonymized CVs for clients, in an interface in English, French and Arabic"
            ],
            caseStudy: "wama"
          },
          {
            id: "audinex",
            number: "03",
            title: "Audinex tax simulators",
            company: "Wama Link · client: Audinex",
            role: "Engineer and business analyst",
            stack: [
              "PHP",
              "JavaScript",
              "CSS",
              "Tax rules"
            ],
            summary: "Three online withholding-tax simulators, for rents, IR/IS on payments to third parties, and VAT, built from Morocco's 2026 Finance Law. They're live on audinex.ma in French and English.",
            points: [
              "Turned legal texts into calculation rules, with a functional spec and business test cases",
              "Iterated with the client through several versions and manual acceptance testing",
              "Integrated into the existing Audinex website, in French and English"
            ],
            caseStudy: "audinex",
            links: [
              {
                label: "Rents simulator",
                href: "https://audinex.ma/simulateurs/simulateur-ras-loyers.php"
              },
              {
                label: "IR/IS simulator",
                href: "https://audinex.ma/simulateurs/simulateur-ras-remunerations.php"
              },
              {
                label: "VAT simulator",
                href: "https://audinex.ma/simulateurs/simulateur-ras-tva.php"
              }
            ]
          }
        ]
      },
      {
        id: "ora",
        name: "ORA Technologies",
        role: "Software engineer",
        period: "Oct 2023 – Feb 2026 · Casablanca",
        summary: "Four products for the Moroccan market: food delivery, its back office, a mobile wallet and a super-app.",
        items: [
          {
            id: "kooul",
            number: "04",
            title: "Kooul",
            company: "ORA Technologies",
            role: "Flutter customer app",
            stack: [
              "Flutter",
              "BLoC",
              "OAuth 2.0",
              "Google Maps",
              "Socket.IO"
            ],
            summary: "Morocco's food delivery app, with 800+ restaurants and stores. I set up the Flutter project and built the features customers use to order.",
            points: [
              "Set up the Flutter project, then built authentication with Google sign-in",
              "Dynamic home screen controlled from the dashboard, plus category and product pages",
              "Basket, vouchers, settings and live order tracking on the map"
            ],
            links: [
              {
                label: "App Store",
                href: "https://apps.apple.com/app/id6502602776"
              },
              {
                label: "Google Play",
                href: "https://play.google.com/store/apps/details?id=com.ora.customer"
              }
            ],
            caseStudy: "kooul"
          },
          {
            id: "kooul-admin",
            number: "05",
            title: "Kooul Admin",
            company: "ORA Technologies",
            role: "Next.js back office",
            stack: [
              "Next.js",
              "React Query",
              "Zod",
              "Zustand",
              "shadcn/ui",
              "React Table"
            ],
            summary: "The dashboard behind Kooul, and where I started on the product. It controls the restaurants, the users and what the app shows.",
            points: [
              "Project setup and structure",
              "Authentication",
              "User management: edit and delete",
              "Restaurant menus"
            ],
            caseStudy: "kooul"
          },
          {
            id: "ora-cash",
            number: "06",
            title: "ORA Cash",
            company: "ORA Technologies",
            role: "Mobile and web engineer",
            stack: [
              "React Native",
              "Expo",
              "Redux",
              "Next.js",
              "React Query",
              "GSAP"
            ],
            summary: "Morocco's first social mobile wallet: pay by QR code, chat, and send money for free inside the conversation. I worked on the app, its admin dashboard and its website.",
            points: [
              "Mobile app: sign-up, sign-in, transfers and chat",
              "Admin dashboard: screens for admins, users and transactions",
              "Landing page: Next.js with GSAP animations"
            ],
            links: [
              {
                label: "Website",
                href: "https://oracash.ma"
              },
              {
                label: "App Store",
                href: "https://apps.apple.com/app/id6670762251"
              },
              {
                label: "Google Play",
                href: "https://play.google.com/store/apps/details?id=com.oracash"
              }
            ],
            caseStudy: "ora-cash"
          },
          {
            id: "ora-maroc",
            number: "07",
            title: "ORA Maroc super-app",
            company: "ORA Technologies",
            role: "Mobile engineer",
            stack: [
              "React Native",
              "Reanimated",
              "Redux",
              "Yup"
            ],
            summary: "ORA's first super-app: restaurants, shops, communities and chat in one place. I joined the mobile team on the existing app and rebuilt key screens to a new design. The company later moved to two separate apps, Kooul and ORA Cash.",
            points: [
              "Redesigned the category page, the product page and the chat",
              "Added animations with Reanimated",
              "Refactored existing code"
            ]
          }
        ]
      },
      {
        id: "early",
        name: "Internships and teaching",
        role: "Before that",
        period: "2021 – 2023",
        summary: "A back-end internship, more than a year in front of a class, then a front-end internship.",
        items: [
          {
            id: "sqli",
            number: "08",
            title: "Front-end internship",
            company: "SQLI · Rabat",
            period: "Mar – Aug 2023",
            role: "Front-end developer intern",
            stack: [
              "React",
              "REST APIs",
              "Agile"
            ],
            summary: "My first professional front-end work: an e-commerce app, in an Agile team.",
            points: [
              "Reusable React components",
              "Responsive interfaces",
              "REST API integration"
            ]
          },
          {
            id: "teaching",
            number: "09",
            title: "Teaching computing",
            company: "Ministry of National Education",
            period: "Sep 2021 – Dec 2022",
            role: "Middle-school computing teacher",
            stack: [
              "Scratch",
              "Workshops",
              "Lesson design"
            ],
            summary: "I taught the basics of computing to middle-school students. It's where I learned to explain hard things simply.",
            points: [
              "The basics of computing",
              "Workshops and first programs with Scratch",
              "Every lesson and exam written myself"
            ]
          },
          {
            id: "tech-57",
            number: "10",
            title: "Back-end internship",
            company: "Tech-57 · Khouribga",
            period: "Aug – Nov 2021",
            role: "Back-end developer intern",
            stack: [
              "Laravel",
              "SQL"
            ],
            summary: "My first step into a company, on the server side.",
            points: [
              "Back-end development with Laravel",
              "Working with SQL databases"
            ]
          }
        ]
      }
    ]
  },
  wama: {
    kicker: "Wama Link · Case study",
    title: "Wama Recruitment, drawn on the board",
    problem:
      "Recruiters receive job offers by email and CVs in every format. The goal: one platform from the first email to the anonymized CV sent to the client.",
    ownership:
      "I designed and built the product end to end: the interface in three languages, the back end and the AI features.",
    journey: {
      title: "The life of a CV",
      steps: [
        { label: "Import", detail: "A CV or an offer email arrives" },
        { label: "Extract", detail: "AI turns it into a clear profile" },
        { label: "Review", detail: "A recruiter checks and corrects it" },
        { label: "Match", detail: "Good, possible and weak matches, with evidence" },
        { label: "Assess", detail: "Recorded test, reviewed by AI and a human" },
        { label: "Send", detail: "Anonymized CV goes to the client" },
      ],
    },
    highlightsTitle: "Notes in the margin",
    highlights: [
      { title: "Matching that explains itself", text: "Candidates are grouped by how well they fit, and each match shows the evidence behind it." },
      { title: "Assessments with integrity", text: "Camera, microphone and screen are recorded; AI flags what a recruiter should watch." },
      { title: "Privacy by default", text: "CVs are anonymized before they are sent to a client." },
      { title: "Three languages", text: "English, French and Arabic, including a full right-to-left layout." },
    ],
    note: "Internal company tool: shown without technical details, screens or client data.",
  },
  audinex: {
    kicker: "Wama Link · Case study",
    title: "Audinex, tax law you can calculate",
    intro: "Audinex is an audit and tax advisory firm in Casablanca. Moroccan companies must withhold part of the tax on some payments, and the right amount depends on who pays, who receives, the date and several thresholds.",
    role: "I was both the business analyst and the engineer: I turned the law into clear rules, then the rules into three simulators anyone can use on audinex.ma.",
    workTitle: "Three simulators, one method",
    work: [
      {
        title: "Rents",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "Kind of property and rental",
          "Tax status of the landlord and the tenant",
          "Monthly, quarterly or yearly rent, before or after VAT"
        ]
      },
      {
        title: "IR / IS on payments",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "Fees, commissions and similar services",
          "Status of the beneficiary and the payer",
          "Yearly threshold per client taken into account"
        ]
      },
      {
        title: "VAT",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "Equipment, works and services",
          "Supplier's tax compliance certificate",
          "Exemptions and monthly ceilings"
        ]
      }
    ],
    journey: {
      title: "The life of a tax rule",
      steps: [
        {
          label: "Read",
          detail: "The 2026 Finance Law and the tax code"
        },
        {
          label: "Specify",
          detail: "Each rule becomes a condition and a formula"
        },
        {
          label: "Build",
          detail: "Three simulators: rents, IR/IS and VAT"
        },
        {
          label: "Test",
          detail: "Business test cases, reviewed with the client"
        },
        {
          label: "Publish",
          detail: "Live on audinex.ma, in French and English"
        }
      ]
    },
    screens: [
      "Rents",
      "IR / IS",
      "VAT"
    ],
    facts: [
      "2026 Finance Law",
      "Live on audinex.ma",
      "French and English"
    ],
    links: [
      {
        label: "Rents simulator",
        href: "https://audinex.ma/simulateurs/simulateur-ras-loyers.php"
      },
      {
        label: "IR/IS simulator",
        href: "https://audinex.ma/simulateurs/simulateur-ras-remunerations.php"
      },
      {
        label: "VAT simulator",
        href: "https://audinex.ma/simulateurs/simulateur-ras-tva.php"
      }
    ]
  },
  kooul: {
    "kicker": "ORA Technologies · Case study",
    "title": "Kooul, food delivery across Morocco",
    "intro": "Kooul is ORA Technologies' food delivery platform: an app for customers, one for riders, one for restaurants, and a back office that runs them all. It grew out of the ORA super-app and now serves cities from Tangier to Dakhla.",
    "role": "I set up the Kooul Admin dashboard, then the Flutter customer app, and built its features from sign-in to live order tracking.",
    "workTitle": "What I built",
    "work": [
      {
        "title": "Customer app",
        "stack": [
          "Flutter",
          "BLoC",
          "OAuth 2.0",
          "Google Maps",
          "Socket.IO"
        ],
        "points": [
          "Project setup and authentication, including Google sign-in",
          "Dynamic home screen controlled from the dashboard",
          "Category and product pages",
          "Basket, vouchers and settings",
          "Live order tracking and Google Maps"
        ]
      },
      {
        "title": "Kooul Admin",
        "stack": [
          "Next.js",
          "React Query",
          "Zod",
          "Zustand",
          "shadcn/ui",
          "React Table"
        ],
        "points": [
          "Project setup and structure",
          "Authentication",
          "User management: edit and delete",
          "Restaurant menus"
        ]
      }
    ],
    "journey": {
      "title": "The life of an order",
      "steps": [
        {
          "label": "Browse",
          "detail": "Home, categories and restaurants"
        },
        {
          "label": "Choose",
          "detail": "Product pages, options and vouchers"
        },
        {
          "label": "Sign in",
          "detail": "With Google or a phone number"
        },
        {
          "label": "Order",
          "detail": "Sent to the restaurant's partner app"
        },
        {
          "label": "Assign",
          "detail": "A rider picks it up"
        },
        {
          "label": "Track",
          "detail": "Live order status"
        },
        {
          "label": "Enjoy",
          "detail": "Delivered to the door"
        }
      ]
    },
    "facts": [
      "100K+ downloads on Google Play",
      "Rated 4.5 on Google Play",
      "800+ restaurants and stores",
      "8 cities in Morocco"
    ],
    "links": [
      {
        "label": "App Store",
        "href": "https://apps.apple.com/app/id6502602776"
      },
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.ora.customer"
      }
    ]
  },
  oraCash: {
    "kicker": "ORA Technologies · Case study",
    "title": "ORA Cash, money inside the conversation",
    "intro": "Morocco's first social mobile wallet. You chat with someone and send them money in the same thread, for free. It launched in January 2025 with M2T, a payment institution of the Banque Centrale Populaire group.",
    "role": "In the mobile app I worked on sign-up, sign-in, chat and transfers. On the web, I built dashboard screens and contributed to the animated landing page.",
    "workTitle": "What I built",
    "work": [
      {
        "title": "Mobile app",
        "stack": [
          "React Native",
          "Expo",
          "Redux",
          "Yup"
        ],
        "points": [
          "Sign-up and sign-in",
          "Money transfers",
          "Chat between users"
        ]
      },
      {
        "title": "Admin dashboard",
        "stack": [
          "Next.js",
          "React Query",
          "Yup",
          "shadcn/ui",
          "React Table"
        ],
        "points": [
          "Admin accounts",
          "App users",
          "Transactions"
        ]
      },
      {
        "title": "Landing page",
        "stack": [
          "Next.js",
          "GSAP"
        ],
        "points": [
          "Pages of the public website",
          "Scroll and text animations"
        ]
      }
    ],
    "journey": {
      "title": "Four features I worked on",
      "steps": [
        {
          "label": "Sign up",
          "detail": "A phone number, then a code by SMS"
        },
        {
          "label": "Sign in",
          "detail": "Back to your wallet in seconds"
        },
        {
          "label": "Chat",
          "detail": "Talk to friends without leaving the wallet"
        },
        {
          "label": "Transfer",
          "detail": "Send money inside the conversation, instantly and for free"
        }
      ]
    },
    "screen": {
      "signUp": "Create your wallet",
      "phone": "Phone number",
      "code": "SMS code",
      "next": "Continue",
      "signIn": "Welcome back",
      "balance": "Balance",
      "message": "Message…",
      "received": "You received"
    },
    "chat": {
      "contact": "Yassine",
      "them1": "Did you get the match tickets?",
      "me1": "Yes! Sending you your share",
      "transferAmount": "150 DH",
      "transferLabel": "Sent instantly · Free",
      "them2": "Received, thanks!"
    },
    "facts": [
      "Launched January 2025",
      "Partner M2T (BCP group)",
      "5,000+ partner agencies",
      "Free transfers between users"
    ],
    "links": [
      {
        "label": "oracash.ma",
        "href": "https://oracash.ma"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/app/id6670762251"
      },
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.oracash"
      }
    ]
  },
  subjects: {
    kicker: "Lecture 11",
    title: "What I work with every day",
    groups: [
      {
        name: "Front-end",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Redux", "Zustand", "GSAP", "Three.js"],
      },
      {
        name: "Back-end and data",
        items: ["Node.js", "NestJS", "REST APIs", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Laravel", "SQL"],
      },
      {
        name: "AI",
        items: ["LLM integration", "Gemini", "Embeddings", "pgvector", "Prompt design", "Python"],
      },
      {
        name: "Mobile",
        items: ["React Native", "Expo", "Reanimated", "Flutter", "BLoC", "Google Maps", "Socket.IO"],
      },
      {
        name: "DevOps",
        items: ["Docker", "GitHub Actions", "CI/CD", "Caddy", "Linux"],
      },
      {
        name: "Teaching",
        items: ["Explaining hard things simply", "Lesson design", "Workshops", "Mentoring"],
      },
    ],
  },
  path: {
    kicker: "Lecture 12",
    title: "The path so far",
    columns: { work: "Work", study: "Education" },
    legend: { work: "Engineering", teach: "Teaching", study: "Studies" },
    items: [
      { period: "2026 – now", title: "Master's in artificial intelligence", place: "ENSIAS, Rabat", detail: "Machine learning and AI systems, alongside full-time work.", kind: "study" },
      { period: "May 2026 – now", title: "Software engineer", place: "Wama Link, Casablanca", detail: "Built the Wama Recruitment platform end to end, and the Audinex tax simulators.", kind: "work" },
      { period: "Oct 2023 – Feb 2026", title: "Software engineer", place: "Ora Technologies, Casablanca", detail: "Four products: ORA Maroc, ORA Cash, Kooul Admin and Kooul Mobile.", kind: "work" },
      { period: "Mar – Aug 2023", title: "Front-end engineer (internship)", place: "SQLI, Rabat", detail: "React features and reusable components for an e-commerce app, in an Agile team.", kind: "work" },
      { period: "Sep 2021 – Dec 2022", title: "Computing teacher, middle school", place: "Ministry of National Education", detail: "Taught the basics of computing, ran Scratch workshops, designed lessons and exams.", kind: "teach" },
      { period: "Aug – Nov 2021", title: "Back-end developer (internship)", place: "Tech-57, Khouribga", detail: "Back-end development with Laravel and SQL.", kind: "work" },
      { period: "Dec 2020 – Jul 2021", title: "Teacher training", place: "CRMEF, Rabat", detail: "Pedagogy, classroom practice and lesson design.", kind: "study" },
      { period: "2019 – 2023", title: "Digital Architect", place: "1337 Coding School · 42 Network", detail: "Peer-to-peer, project-based software engineering.", kind: "study" },
      { period: "2016 – 2020", title: "Bachelor's in mathematics and computer science", place: "Sultan Moulay Slimane University", detail: "The theory behind it all.", kind: "study" },
    ],
  },
  office: {
    kicker: "Office hours",
    title: "Questions after class?",
    text: "Open to full-time roles in Morocco or remote, and to interesting freelance work. Leave a note and I'll answer within a day or two.",
    email: "oussama.seqqam@outlook.com",
    linkedin: "https://www.linkedin.com/in/oussama-seqqam/",
    cvs: [
      { label: "English", href: "/cv/Oussama-Seqqam-CV-EN.pdf" },
      { label: "French", href: "/cv/Oussama-Seqqam-CV-FR.pdf" },
    ],
    location: "Casablanca, Morocco",
    languages: "Arabic · French · English",
    form: {
      name: "Your name",
      message: "Your message",
      send: "Send the note",
      namePlaceholder: "Amina from Acme",
      messagePlaceholder: "We're hiring a full-stack engineer for…",
      errorName: "Add your name first.",
      errorMessage: "Write a short message first.",
      subject: "Hello from your portfolio",
    },
  },
  footer: {
    line: "Class dismissed. Thanks for attending.",
    built: "Built with Next.js, GSAP and Three.js.",
  },
  ui: { language: "Language", menu: "Syllabus", close: "Close", caseStudy: "Case study" },
};
