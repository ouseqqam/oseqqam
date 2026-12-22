import type { Content } from "./types";

export const fr: Content = {
  meta: {
    title: "Oussama Seqqam · Ingénieur full-stack et ancien enseignant",
    description:
      "Portfolio d'Oussama Seqqam, ingénieur full-stack à Casablanca qui conçoit des plateformes assistées par l'IA avec Next.js, NestJS et React Native, et ancien professeur d'informatique au collège.",
  },
  nav: [
    {
      "id": "about",
      "label": "Le professeur"
    },
    {
      "id": "lectures",
      "label": "Cours"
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
      "label": "Matières"
    },
    {
      "id": "path",
      "label": "Parcours"
    },
    {
      "id": "office",
      "label": "Permanence"
    }
  ],
  loader: { label: "Appel en cours" },
  hero: {
    kicker: "Cours 00 · Introduction",
    firstName: "Oussama",
    lastName: "Seqqam",
    alias: "alias le professeur",
    tagline:
      "Ingénieur full-stack. Ancien professeur d'informatique au collège. J'enseigne désormais aux machines, en master d'IA à l'ENSIAS.",
    primaryCta: "Commencer le cours",
    secondaryCta: "Permanence",
    cv: { label: "Télécharger mon CV", href: "/cv/Oussama-Seqqam-CV-FR.pdf" },
    scrollHint: "Faites défiler pour entrer dans l'amphi",
    boardLines: ["apprendre → construire → enseigner", "f(idée) = produit", "Cours 01"],
  },
  about: {
    kicker: "Cours 01",
    title: "Qui enseigne aujourd'hui",
    intro:
      "J'ai commencé dans une classe de collège, à enseigner les bases de l'informatique. Aujourd'hui je construis les systèmes moi-même, de la base de données à la dernière animation, et je les explique toujours comme un enseignant.",
    card: {
      title: "Le cours de ce soir",
      rows: [
        {
          label: "Professeur",
          value: "Oussama Seqqam"
        },
        {
          label: "Matière",
          value: "Full-stack, mobile et IA"
        },
        {
          label: "Salle",
          value: "Casablanca, Maroc"
        },
        {
          label: "Aussi étudiant",
          value: "Master en IA, ENSIAS"
        },
        {
          label: "Ouvert à",
          value: "CDI et missions freelance"
        }
      ]
    },
    arc: [
      { step: "01", title: "L'étudiant", text: "Une licence en mathématiques et informatique, puis quatre ans à 1337 (réseau 42), diplômé Digital Architect." },
      { step: "02", title: "L'enseignant", text: "Formé au CRMEF de Rabat, puis professeur d'informatique au collège : les bases, les premiers programmes avec Scratch, des ateliers, et chaque cours et examen conçu par moi." },
      { step: "03", title: "L'ingénieur", text: "SQLI, puis deux ans et demi chez Ora Technologies sur quatre produits, puis une plateforme de recrutement IA construite de bout en bout chez Wama Link." },
      { step: "04", title: "Le chercheur", text: "En master d'intelligence artificielle à l'ENSIAS, tout en livrant des fonctionnalités IA en production." },
    ],
    stats: [
      { value: 3, label: "ans d'expérience en développement", detail: "Chez ORA Technologies, puis Wama Link" },
      { value: 6, label: "produits développés", detail: "Wama Recruitment, Audinex, Kooul, Kooul Admin, ORA Cash et ORA Maroc" },
      { value: 3, label: "langues parlées", detail: "Arabe, français et anglais" },
    ],
  },
  lectures: {
    kicker: "Cours 02 – 10",
    title: "Le support de cours",
    intro: "Neuf cours, regroupés par employeur : ce que j'ai construit, avec quoi, et où l'essayer.",
    groups: [
      {
        id: "wama-link",
        name: "Wama Link",
        role: "Ingénieur full-stack",
        period: "Mai 2026 – aujourd'hui · Casablanca",
        summary: "Une plateforme de recrutement IA construite de zéro, et des simulateurs fiscaux pour un client.",
        items: [
          {
            id: "wama",
            number: "02",
            title: "Wama Recruitment",
            company: "Wama Link",
            role: "Seul ingénieur full-stack",
            stack: [
              "Next.js",
              "NestJS",
              "PostgreSQL + pgvector",
              "Redis + BullMQ",
              "Gemini",
              "Docker"
            ],
            summary: "Une plateforme de recrutement assistée par l'IA qui transforme e-mails et CV en candidats rapprochés, évalués et anonymisés. J'ai choisi toute la stack et construit chaque couche.",
            points: [
              "Extraction de CV par IA, import d'offres par e-mail et matching sémantique par embeddings",
              "Évaluations en ligne enregistrées, analysées par l'IA puis par un recruteur",
              "CV anonymisés pour les clients, dans une interface en français, anglais et arabe"
            ],
            caseStudy: "wama"
          },
          {
            id: "audinex",
            number: "03",
            title: "Simulateurs fiscaux Audinex",
            company: "Wama Link · client : Audinex",
            role: "Ingénieur et analyste métier",
            stack: [
              "PHP",
              "JavaScript",
              "CSS",
              "Règles fiscales"
            ],
            summary: "Trois simulateurs de retenue à la source en ligne, pour les loyers, l'IR/IS sur les paiements aux tiers et la TVA, construits à partir de la loi de finances 2026. Ils sont en ligne sur audinex.ma, en français et en anglais.",
            points: [
              "Textes de loi traduits en règles de calcul, avec spécification fonctionnelle et cas de test métier",
              "Itérations avec le client sur plusieurs versions et recette manuelle",
              "Intégration au site Audinex existant, en français et en anglais"
            ],
            caseStudy: "audinex",
            links: [
              {
                label: "Simulateur loyers",
                href: "https://audinex.ma/simulateurs/simulateur-ras-loyers.php"
              },
              {
                label: "Simulateur IR/IS",
                href: "https://audinex.ma/simulateurs/simulateur-ras-remunerations.php"
              },
              {
                label: "Simulateur TVA",
                href: "https://audinex.ma/simulateurs/simulateur-ras-tva.php"
              }
            ]
          }
        ]
      },
      {
        id: "ora",
        name: "ORA Technologies",
        role: "Ingénieur logiciel",
        period: "Oct. 2023 – févr. 2026 · Casablanca",
        summary: "Quatre produits pour le marché marocain : livraison de repas, son back-office, un portefeuille mobile et une super-app.",
        items: [
          {
            id: "kooul",
            number: "04",
            title: "Kooul",
            company: "ORA Technologies",
            role: "Application client Flutter",
            stack: [
              "Flutter",
              "BLoC",
              "OAuth 2.0",
              "Google Maps",
              "Socket.IO"
            ],
            summary: "L'application marocaine de livraison de repas, avec plus de 800 restaurants et commerces. J'ai mis en place le projet Flutter et construit les fonctionnalités de commande.",
            points: [
              "Mise en place du projet Flutter, puis authentification avec connexion Google",
              "Accueil dynamique piloté depuis le back-office, pages catégorie et produit",
              "Panier, bons de réduction, paramètres et suivi de commande en direct sur la carte"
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
            role: "Back-office Next.js",
            stack: [
              "Next.js",
              "React Query",
              "Zod",
              "Zustand",
              "shadcn/ui",
              "React Table"
            ],
            summary: "Le tableau de bord derrière Kooul, par lequel j'ai commencé sur ce produit. Il pilote les restaurants, les utilisateurs et ce que l'application affiche.",
            points: [
              "Mise en place et structure du projet",
              "Authentification",
              "Gestion des utilisateurs : modification et suppression",
              "Menus des restaurants"
            ],
            caseStudy: "kooul"
          },
          {
            id: "ora-cash",
            number: "06",
            title: "ORA Cash",
            company: "ORA Technologies",
            role: "Ingénieur mobile et web",
            stack: [
              "React Native",
              "Expo",
              "Redux",
              "Next.js",
              "React Query",
              "GSAP"
            ],
            summary: "Le premier portefeuille mobile social du Maroc : payer par QR code, discuter et envoyer de l'argent gratuitement dans la conversation. J'ai travaillé sur l'application, son back-office et son site web.",
            points: [
              "Application mobile : inscription, connexion, transferts et chat",
              "Back-office : écrans des admins, des utilisateurs et des transactions",
              "Landing page : Next.js et animations GSAP"
            ],
            links: [
              {
                label: "Site web",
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
            title: "Super-app ORA Maroc",
            company: "ORA Technologies",
            role: "Ingénieur mobile",
            stack: [
              "React Native",
              "Reanimated",
              "Redux",
              "Yup"
            ],
            summary: "La première super-app d'ORA : restaurants, boutiques, communautés et chat au même endroit. J'ai rejoint l'équipe mobile sur l'application existante et refait des écrans clés selon un nouveau design. L'entreprise est ensuite passée à deux applications séparées, Kooul et ORA Cash.",
            points: [
              "Refonte de la page catégorie, de la page produit et du chat",
              "Animations avec Reanimated",
              "Refactoring du code existant"
            ]
          }
        ]
      },
      {
        id: "early",
        name: "Stages et enseignement",
        role: "Avant cela",
        period: "2021 – 2023",
        summary: "Un stage back-end, plus d'un an devant une classe, puis un stage front-end.",
        items: [
          {
            id: "sqli",
            number: "08",
            title: "Stage front-end",
            company: "SQLI · Rabat",
            period: "Mars – août 2023",
            role: "Développeur front-end stagiaire",
            stack: [
              "React",
              "API REST",
              "Agile"
            ],
            summary: "Mon premier travail front-end en entreprise : une application e-commerce, en équipe Agile.",
            points: [
              "Composants React réutilisables",
              "Interfaces responsives",
              "Intégration d'API REST"
            ]
          },
          {
            id: "teaching",
            number: "09",
            title: "Enseigner l'informatique",
            company: "Ministère de l'Éducation nationale",
            period: "Sept. 2021 – déc. 2022",
            role: "Professeur d'informatique au collège",
            stack: [
              "Scratch",
              "Ateliers",
              "Conception de cours"
            ],
            summary: "J'ai enseigné les bases de l'informatique à des collégiens. C'est là que j'ai appris à expliquer simplement les choses difficiles.",
            points: [
              "Les bases de l'informatique",
              "Ateliers et premiers programmes avec Scratch",
              "Chaque cours et examen conçu par moi"
            ]
          },
          {
            id: "tech-57",
            number: "10",
            title: "Stage back-end",
            company: "Tech-57 · Khouribga",
            period: "Août – nov. 2021",
            role: "Développeur back-end stagiaire",
            stack: [
              "Laravel",
              "SQL"
            ],
            summary: "Mon premier pas en entreprise, côté serveur.",
            points: [
              "Développement back-end avec Laravel",
              "Travail avec des bases de données SQL"
            ]
          }
        ]
      }
    ]
  },
  wama: {
    kicker: "Wama Link · Étude de cas",
    title: "Wama Recruitment, au tableau",
    problem:
      "Les recruteurs reçoivent les offres par e-mail et des CV dans tous les formats. L'objectif : une seule plateforme, du premier e-mail au CV anonymisé envoyé au client.",
    ownership:
      "J'ai conçu et construit le produit de bout en bout : l'interface en trois langues, le back-end et les fonctionnalités d'IA.",
    journey: {
      title: "La vie d'un CV",
      steps: [
        { label: "Import", detail: "Un CV ou un e-mail d'offre arrive" },
        { label: "Extraction", detail: "L'IA en fait un profil clair" },
        { label: "Revue", detail: "Un recruteur vérifie et corrige" },
        { label: "Matching", detail: "Bons, possibles, faibles, avec preuves" },
        { label: "Évaluation", detail: "Test enregistré, revu par l'IA et un humain" },
        { label: "Envoi", detail: "Le CV anonymisé part chez le client" },
      ],
    },
    highlightsTitle: "Notes dans la marge",
    highlights: [
      { title: "Un matching qui s'explique", text: "Les candidats sont groupés selon leur adéquation, et chaque résultat montre ses preuves." },
      { title: "Des évaluations intègres", text: "Caméra, micro et écran enregistrés ; l'IA signale ce qu'un recruteur doit regarder." },
      { title: "La confidentialité par défaut", text: "Les CV sont anonymisés avant d'être envoyés à un client." },
      { title: "Trois langues", text: "Français, anglais et arabe, avec un affichage complet de droite à gauche." },
    ],
    note: "Outil interne de l'entreprise : présenté sans détails techniques, captures ni données client.",
  },
  audinex: {
    kicker: "Wama Link · Étude de cas",
    title: "Audinex, la loi fiscale qui se calcule",
    intro: "Audinex est un cabinet d'audit et de conseil fiscal à Casablanca. Au Maroc, une entreprise doit retenir une partie de l'impôt sur certains paiements, et le bon montant dépend de qui paie, de qui reçoit, de la date et de plusieurs seuils.",
    role: "J'étais à la fois analyste métier et ingénieur : j'ai transformé la loi en règles claires, puis ces règles en trois simulateurs que tout le monde peut utiliser sur audinex.ma.",
    workTitle: "Trois simulateurs, une méthode",
    work: [
      {
        title: "Loyers",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "Nature du bien et de la location",
          "Statut fiscal du bailleur et du locataire",
          "Loyer mensuel, trimestriel ou annuel, HT ou TTC"
        ]
      },
      {
        title: "IR / IS sur les rémunérations",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "Honoraires, commissions et prestations similaires",
          "Statut du bénéficiaire et du payeur",
          "Prise en compte du seuil annuel par client"
        ]
      },
      {
        title: "TVA",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "Biens d'équipement, travaux et services",
          "Attestation de régularité fiscale du fournisseur",
          "Exclusions et plafonds mensuels"
        ]
      }
    ],
    journey: {
      title: "La vie d'une règle fiscale",
      steps: [
        {
          label: "Lire",
          detail: "La loi de finances 2026 et le code des impôts"
        },
        {
          label: "Spécifier",
          detail: "Chaque règle devient une condition et une formule"
        },
        {
          label: "Construire",
          detail: "Trois simulateurs : loyers, IR/IS et TVA"
        },
        {
          label: "Tester",
          detail: "Des cas de test métier, revus avec le client"
        },
        {
          label: "Publier",
          detail: "En ligne sur audinex.ma, en français et en anglais"
        }
      ]
    },
    screens: [
      "Loyers",
      "IR / IS",
      "TVA"
    ],
    facts: [
      "Loi de finances 2026",
      "En ligne sur audinex.ma",
      "Français et anglais"
    ],
    links: [
      {
        label: "Simulateur loyers",
        href: "https://audinex.ma/simulateurs/simulateur-ras-loyers.php"
      },
      {
        label: "Simulateur IR/IS",
        href: "https://audinex.ma/simulateurs/simulateur-ras-remunerations.php"
      },
      {
        label: "Simulateur TVA",
        href: "https://audinex.ma/simulateurs/simulateur-ras-tva.php"
      }
    ]
  },
  kooul: {
    "kicker": "ORA Technologies · Étude de cas",
    "title": "Kooul, la livraison de repas partout au Maroc",
    "intro": "Kooul est la plateforme de livraison de repas d'ORA Technologies : une app pour les clients, une pour les livreurs, une pour les restaurants, et un back-office qui pilote l'ensemble. Née de la super-app ORA, elle dessert aujourd'hui des villes de Tanger à Dakhla.",
    "role": "J'ai mis en place le back-office Kooul Admin, puis l'application client Flutter, et développé ses fonctionnalités, de la connexion au suivi de commande en direct.",
    "workTitle": "Ce que j'ai construit",
    "work": [
      {
        "title": "Application client",
        "stack": [
          "Flutter",
          "BLoC",
          "OAuth 2.0",
          "Google Maps",
          "Socket.IO"
        ],
        "points": [
          "Mise en place du projet et authentification, dont la connexion Google",
          "Accueil dynamique piloté depuis le back-office",
          "Pages catégorie et produit",
          "Panier, bons de réduction et paramètres",
          "Suivi de commande en direct et Google Maps"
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
          "Mise en place et structure du projet",
          "Authentification",
          "Gestion des utilisateurs : modification et suppression",
          "Menus des restaurants"
        ]
      }
    ],
    "journey": {
      "title": "La vie d'une commande",
      "steps": [
        {
          "label": "Parcourir",
          "detail": "Accueil, catégories et restaurants"
        },
        {
          "label": "Choisir",
          "detail": "Fiches produit, options et bons"
        },
        {
          "label": "Se connecter",
          "detail": "Avec Google ou un numéro de téléphone"
        },
        {
          "label": "Commander",
          "detail": "Envoyée à l'app du restaurant"
        },
        {
          "label": "Attribuer",
          "detail": "Un livreur la prend en charge"
        },
        {
          "label": "Suivre",
          "detail": "Statut de la commande en direct"
        },
        {
          "label": "Savourer",
          "detail": "Livrée à la porte"
        }
      ]
    },
    "facts": [
      "100 000+ téléchargements sur Google Play",
      "Noté 4,5 sur Google Play",
      "800+ restaurants et commerces",
      "8 villes au Maroc"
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
    "kicker": "ORA Technologies · Étude de cas",
    "title": "ORA Cash, l'argent dans la conversation",
    "intro": "Le premier portefeuille mobile social du Maroc. Vous discutez avec quelqu'un et lui envoyez de l'argent dans le même fil, gratuitement. Lancé en janvier 2025 avec M2T, établissement de paiement du groupe Banque Centrale Populaire.",
    "role": "Dans l'application mobile, j'ai travaillé sur l'inscription, la connexion, le chat et les transferts. Côté web, j'ai construit des écrans du back-office et contribué à la landing page animée.",
    "workTitle": "Ce que j'ai construit",
    "work": [
      {
        "title": "Application mobile",
        "stack": [
          "React Native",
          "Expo",
          "Redux",
          "Yup"
        ],
        "points": [
          "Inscription et connexion",
          "Transferts d'argent",
          "Chat entre utilisateurs"
        ]
      },
      {
        "title": "Back-office",
        "stack": [
          "Next.js",
          "React Query",
          "Yup",
          "shadcn/ui",
          "React Table"
        ],
        "points": [
          "Comptes admins",
          "Utilisateurs de l'application",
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
          "Pages du site public",
          "Animations de texte et au défilement"
        ]
      }
    ],
    "journey": {
      "title": "Quatre fonctionnalités sur lesquelles j'ai travaillé",
      "steps": [
        {
          "label": "Inscription",
          "detail": "Un numéro de téléphone, puis un code par SMS"
        },
        {
          "label": "Connexion",
          "detail": "De retour dans son portefeuille en quelques secondes"
        },
        {
          "label": "Chat",
          "detail": "Discuter avec ses proches sans quitter l'application"
        },
        {
          "label": "Transfert",
          "detail": "Envoyer de l'argent dans la conversation, instantanément et gratuitement"
        }
      ]
    },
    "screen": {
      "signUp": "Créez votre compte",
      "phone": "Téléphone",
      "code": "Code SMS",
      "next": "Continuer",
      "signIn": "Bon retour",
      "balance": "Solde",
      "message": "Message…",
      "received": "Vous avez reçu"
    },
    "chat": {
      "contact": "Yassine",
      "them1": "Tu as eu les billets du match ?",
      "me1": "Oui ! Je t'envoie ta part",
      "transferAmount": "150 DH",
      "transferLabel": "Envoyé instantanément · Gratuit",
      "them2": "Bien reçu, merci !"
    },
    "facts": [
      "Lancé en janvier 2025",
      "Partenaire M2T (groupe BCP)",
      "5 000+ agences partenaires",
      "Transferts gratuits entre utilisateurs"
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
    kicker: "Cours 11",
    title: "Mes outils au quotidien",
    groups: [
      { name: "Front-end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Redux", "Zustand", "GSAP", "Three.js"] },
      { name: "Back-end et données", items: ["Node.js", "NestJS", "API REST", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Laravel", "SQL"] },
      { name: "IA", items: ["Intégration de LLM", "Gemini", "Embeddings", "pgvector", "Conception de prompts", "Python"] },
      { name: "Mobile", items: ["React Native", "Expo", "Reanimated", "Flutter", "BLoC", "Google Maps", "Socket.IO"] },
      { name: "DevOps", items: ["Docker", "GitHub Actions", "CI/CD", "Caddy", "Linux"] },
      { name: "Pédagogie", items: ["Rendre simple ce qui est complexe", "Conception de cours", "Ateliers", "Mentorat"] },
    ],
  },
  path: {
    kicker: "Cours 12",
    title: "Le parcours jusqu'ici",
    columns: { work: "Expérience", study: "Formation" },
    legend: { work: "Ingénierie", teach: "Enseignement", study: "Études" },
    items: [
      { period: "2026 – aujourd'hui", title: "Master en intelligence artificielle", place: "ENSIAS, Rabat", detail: "Apprentissage automatique et systèmes d'IA, en parallèle d'un poste à temps plein.", kind: "study" },
      { period: "Mai 2026 – aujourd'hui", title: "Ingénieur logiciel", place: "Wama Link, Casablanca", detail: "Plateforme Wama Recruitment de bout en bout, et simulateurs fiscaux Audinex.", kind: "work" },
      { period: "Oct. 2023 – févr. 2026", title: "Ingénieur logiciel", place: "Ora Technologies, Casablanca", detail: "Quatre produits : ORA Maroc, ORA Cash, Kooul Admin et Kooul Mobile.", kind: "work" },
      { period: "Mars – août 2023", title: "Ingénieur front-end (stage)", place: "SQLI, Rabat", detail: "Fonctionnalités React et composants réutilisables pour un site e-commerce, en équipe Agile.", kind: "work" },
      { period: "Sept. 2021 – déc. 2022", title: "Professeur d'informatique au collège", place: "Ministère de l'Éducation nationale", detail: "Les bases de l'informatique, ateliers Scratch, cours et examens.", kind: "teach" },
      { period: "Août – nov. 2021", title: "Développeur back-end (stage)", place: "Tech-57, Khouribga", detail: "Développement back-end avec Laravel et SQL.", kind: "work" },
      { period: "Déc. 2020 – juil. 2021", title: "Formation d'enseignant", place: "CRMEF, Rabat", detail: "Pédagogie, pratique de classe et conception de cours.", kind: "study" },
      { period: "2019 – 2023", title: "Digital Architect", place: "1337 Coding School · réseau 42", detail: "Ingénierie logicielle par projets, en pair à pair.", kind: "study" },
      { period: "2016 – 2020", title: "Licence en mathématiques et informatique", place: "Université Sultan Moulay Slimane", detail: "La théorie derrière tout le reste.", kind: "study" },
    ],
  },
  office: {
    kicker: "Permanence",
    title: "Des questions après le cours ?",
    text: "Ouvert aux postes à temps plein au Maroc ou à distance, et aux missions freelance intéressantes. Laissez un mot, je réponds sous un ou deux jours.",
    email: "oussama.seqqam@outlook.com",
    linkedin: "https://www.linkedin.com/in/oussama-seqqam/",
    cvs: [
      { label: "Français", href: "/cv/Oussama-Seqqam-CV-FR.pdf" },
      { label: "Anglais", href: "/cv/Oussama-Seqqam-CV-EN.pdf" },
    ],
    location: "Casablanca, Maroc",
    languages: "Arabe · Français · Anglais",
    form: {
      name: "Votre nom",
      message: "Votre message",
      send: "Envoyer le mot",
      namePlaceholder: "Amina de chez Acme",
      messagePlaceholder: "Nous recrutons un ingénieur full-stack pour…",
      errorName: "Ajoutez d'abord votre nom.",
      errorMessage: "Écrivez d'abord un court message.",
      subject: "Bonjour depuis ton portfolio",
    },
  },
  footer: { line: "Fin du cours. Merci d'avoir assisté.", built: "Construit avec Next.js, GSAP et Three.js." },
  ui: { language: "Langue", menu: "Programme", close: "Fermer", caseStudy: "Étude de cas" },
};
