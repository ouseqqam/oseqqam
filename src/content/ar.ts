import type { Content } from "./types";

export const ar: Content = {
  meta: {
    title: "أسامة سقام · مهندس برمجيات متكامل وأستاذ سابق",
    description:
      "ملف أعمال أسامة سقام، مهندس برمجيات متكامل في الدار البيضاء يبني منصات مدعومة بالذكاء الاصطناعي باستخدام Next.js وNestJS وReact Native، وأستاذ سابق لمادة المعلوميات بالسلك الإعدادي.",
  },
  nav: [
    {
      "id": "about",
      "label": "الأستاذ"
    },
    {
      "id": "lectures",
      "label": "الدروس"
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
      "label": "المواد"
    },
    {
      "id": "path",
      "label": "المسار"
    },
    {
      "id": "office",
      "label": "ساعات المكتب"
    }
  ],
  loader: { label: "تسجيل الحضور" },
  hero: {
    kicker: "الدرس 00 · مقدمة",
    firstName: "أسامة",
    lastName: "سقام",
    alias: "المعروف بالأستاذ",
    tagline:
      "مهندس برمجيات متكامل. أستاذ سابق للمعلوميات بالإعدادي. أعلّم الآلات الآن، وأتابع الماستر في الذكاء الاصطناعي بالمدرسة الوطنية العليا للمعلوميات وتحليل النظم.",
    primaryCta: "ابدأ الدرس",
    secondaryCta: "ساعات المكتب",
    cv: { label: "تحميل السيرة الذاتية", href: "/cv/Oussama-Seqqam-CV-FR.pdf" },
    scrollHint: "مرّر للدخول إلى المدرّج",
    boardLines: ["تعلّم ← ابنِ ← علّم", "f(فكرة) = منتج", "الدرس 01"],
  },
  about: {
    kicker: "الدرس 01",
    title: "من يدرّس اليوم",
    intro:
      "بدأت في قسم بالإعدادي، أدرّس أساسيات المعلوميات. اليوم أبني الأنظمة بنفسي، من قاعدة البيانات إلى آخر حركة في الواجهة، وما زلت أشرحها كأستاذ.",
    card: {
      title: "درس هذا المساء",
      rows: [
        {
          label: "الأستاذ",
          value: "أسامة سقام"
        },
        {
          label: "المادة",
          value: "تطوير متكامل وتطبيقات وذكاء اصطناعي"
        },
        {
          label: "القاعة",
          value: "الدار البيضاء، المغرب"
        },
        {
          label: "طالب أيضًا",
          value: "ماستر الذكاء الاصطناعي، ENSIAS"
        },
        {
          label: "متاح لـ",
          value: "وظائف بدوام كامل ومشاريع حرة"
        }
      ]
    },
    arc: [
      { step: "01", title: "الطالب", text: "إجازة في الرياضيات والمعلوميات، ثم أربع سنوات في مدرسة 1337 (شبكة 42) بلقب Digital Architect." },
      { step: "02", title: "الأستاذ", text: "تكوين في المركز الجهوي لمهن التربية والتكوين بالرباط، ثم تدريس أساسيات المعلوميات بالسلك الإعدادي: أولى البرامج بـ Scratch، وورشات، وإعداد كل الدروس والامتحانات بنفسي." },
      { step: "03", title: "المهندس", text: "SQLI، ثم سنتان ونصف في Ora Technologies على أربعة منتجات، ثم منصة توظيف بالذكاء الاصطناعي بنيتها كاملة في Wama Link." },
      { step: "04", title: "الباحث", text: "أتابع الآن الماستر في الذكاء الاصطناعي بـ ENSIAS، مع إطلاق ميزات ذكاء اصطناعي في الإنتاج." },
    ],
    stats: [
      { value: 3, label: "سنوات خبرة في هندسة البرمجيات", detail: "في ORA Technologies ثم Wama Link" },
      { value: 6, label: "منتجات شاركت في بنائها", detail: "Wama Recruitment وAudinex وKooul وKooul Admin وORA Cash وORA Maroc" },
      { value: 3, label: "لغات أتحدثها", detail: "العربية والفرنسية والإنجليزية" },
    ],
  },
  lectures: {
    kicker: "الدروس 02 – 10",
    title: "محتوى المقرر",
    intro: "تسعة دروس مجمّعة حسب جهة العمل: ما بنيته، وبأي أدوات، وأين يمكنك تجربته.",
    groups: [
      {
        id: "wama-link",
        name: "Wama Link",
        role: "مهندس برمجيات متكامل",
        period: "ماي 2026 – الآن · الدار البيضاء",
        summary: "منصة توظيف بالذكاء الاصطناعي بُنيت من الصفر، ومحاكيات ضريبية لأحد العملاء.",
        items: [
          {
            id: "wama",
            number: "02",
            title: "Wama Recruitment",
            company: "Wama Link",
            role: "المهندس المتكامل الوحيد",
            stack: [
              "Next.js",
              "NestJS",
              "PostgreSQL + pgvector",
              "Redis + BullMQ",
              "Gemini",
              "Docker"
            ],
            summary: "منصة توظيف مدعومة بالذكاء الاصطناعي تحوّل الرسائل والسير الذاتية إلى مرشحين مطابَقين ومقيَّمين ومجهولي الهوية. اخترت كل التقنيات وبنيت كل طبقة.",
            points: [
              "استخراج السير الذاتية بالذكاء الاصطناعي، واستيراد العروض من البريد، ومطابقة دلالية بالتضمينات",
              "اختبارات مسجّلة يراجعها الذكاء الاصطناعي ثم المسؤول عن التوظيف",
              "سير ذاتية مجهولة الهوية للعملاء، بواجهة عربية وفرنسية وإنجليزية"
            ],
            caseStudy: "wama"
          },
          {
            id: "audinex",
            number: "03",
            title: "محاكيات Audinex الضريبية",
            company: "Wama Link · العميل: Audinex",
            role: "مهندس ومحلل أعمال",
            stack: [
              "PHP",
              "JavaScript",
              "CSS",
              "قواعد ضريبية"
            ],
            summary: "ثلاث محاكيات إلكترونية للاقتطاع من المنبع: الكراء، والضريبة على الدخل والشركات في الأداءات للغير، والضريبة على القيمة المضافة، مبنية على قانون مالية 2026. وهي متاحة على audinex.ma بالفرنسية والإنجليزية.",
            points: [
              "تحويل النصوص القانونية إلى قواعد حساب، مع وثيقة مواصفات وحالات اختبار",
              "تطوير متكرر مع العميل عبر عدة إصدارات واختبارات قبول يدوية",
              "دمج في موقع Audinex القائم، بالفرنسية والإنجليزية"
            ],
            caseStudy: "audinex",
            links: [
              {
                label: "محاكي الكراء",
                href: "https://audinex.ma/simulateurs/simulateur-ras-loyers.php"
              },
              {
                label: "محاكي IR/IS",
                href: "https://audinex.ma/simulateurs/simulateur-ras-remunerations.php"
              },
              {
                label: "محاكي TVA",
                href: "https://audinex.ma/simulateurs/simulateur-ras-tva.php"
              }
            ]
          }
        ]
      },
      {
        id: "ora",
        name: "ORA Technologies",
        role: "مهندس برمجيات",
        period: "أكتوبر 2023 – فبراير 2026 · الدار البيضاء",
        summary: "أربعة منتجات للسوق المغربية: توصيل الوجبات، ولوحة إدارته، ومحفظة إلكترونية، وتطبيق شامل.",
        items: [
          {
            id: "kooul",
            number: "04",
            title: "Kooul",
            company: "ORA Technologies",
            role: "تطبيق الزبائن بـ Flutter",
            stack: [
              "Flutter",
              "BLoC",
              "OAuth 2.0",
              "Google Maps",
              "Socket.IO"
            ],
            summary: "تطبيق مغربي لتوصيل الوجبات مع أكثر من 800 مطعم ومتجر. أعددت مشروع Flutter وبنيت الميزات التي يطلب بها الزبائن.",
            points: [
              "إعداد مشروع Flutter، ثم المصادقة مع تسجيل الدخول عبر Google",
              "واجهة رئيسية ديناميكية تُدار من لوحة الإدارة، وصفحات الأقسام والمنتجات",
              "السلة والقسائم والإعدادات وتتبع الطلب مباشرة على الخريطة"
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
            role: "لوحة إدارة بـ Next.js",
            stack: [
              "Next.js",
              "React Query",
              "Zod",
              "Zustand",
              "shadcn/ui",
              "React Table"
            ],
            summary: "لوحة الإدارة وراء Kooul، وبها بدأت العمل على هذا المنتج. تتحكم في المطاعم والمستخدمين وما يعرضه التطبيق.",
            points: [
              "إعداد المشروع وهيكلته",
              "المصادقة",
              "إدارة المستخدمين: التعديل والحذف",
              "قوائم المطاعم"
            ],
            caseStudy: "kooul"
          },
          {
            id: "ora-cash",
            number: "06",
            title: "ORA Cash",
            company: "ORA Technologies",
            role: "مهندس تطبيقات وويب",
            stack: [
              "React Native",
              "Expo",
              "Redux",
              "Next.js",
              "React Query",
              "GSAP"
            ],
            summary: "أول محفظة إلكترونية اجتماعية في المغرب: الدفع برمز QR، والدردشة، وإرسال المال مجانًا داخل المحادثة. عملت على التطبيق ولوحة إدارته وموقعه.",
            points: [
              "التطبيق: إنشاء الحساب وتسجيل الدخول والتحويلات والدردشة",
              "لوحة الإدارة: شاشات المشرفين والمستخدمين والمعاملات",
              "صفحة الهبوط: Next.js مع حركات GSAP"
            ],
            links: [
              {
                label: "الموقع",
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
            title: "تطبيق ORA Maroc",
            company: "ORA Technologies",
            role: "مهندس تطبيقات الهاتف",
            stack: [
              "React Native",
              "Reanimated",
              "Redux",
              "Yup"
            ],
            summary: "أول تطبيق شامل لـ ORA: مطاعم ومتاجر ومجتمعات ودردشة في مكان واحد. انضممت إلى فريق الهاتف على التطبيق القائم وأعدت بناء شاشات أساسية بتصميم جديد. انتقلت الشركة لاحقًا إلى تطبيقين منفصلين: Kooul وORA Cash.",
            points: [
              "إعادة تصميم صفحة الأقسام وصفحة المنتج والدردشة",
              "حركات بـ Reanimated",
              "إعادة هيكلة الشيفرة القائمة"
            ]
          }
        ]
      },
      {
        id: "early",
        name: "التداريب والتدريس",
        role: "قبل ذلك",
        period: "2021 – 2023",
        summary: "تدريب في تطوير الخلفية، ثم أكثر من سنة أمام القسم، ثم تدريب في تطوير الواجهات.",
        items: [
          {
            id: "sqli",
            number: "08",
            title: "تدريب في تطوير الواجهات",
            company: "SQLI · الرباط",
            period: "مارس – غشت 2023",
            role: "مطوّر واجهات متدرب",
            stack: [
              "React",
              "REST APIs",
              "Agile"
            ],
            summary: "أول عمل لي في تطوير الواجهات داخل شركة: تطبيق للتجارة الإلكترونية ضمن فريق Agile.",
            points: [
              "مكونات React قابلة لإعادة الاستعمال",
              "واجهات متجاوبة",
              "ربط واجهات REST"
            ]
          },
          {
            id: "teaching",
            number: "09",
            title: "تدريس المعلوميات",
            company: "وزارة التربية الوطنية",
            period: "شتنبر 2021 – دجنبر 2022",
            role: "أستاذ المعلوميات بالإعدادي",
            stack: [
              "Scratch",
              "ورشات",
              "تصميم الدروس"
            ],
            summary: "درّست أساسيات المعلوميات لتلاميذ الإعدادي. هناك تعلمت شرح الأمور الصعبة ببساطة.",
            points: [
              "أساسيات المعلوميات",
              "ورشات وأولى البرامج بـ Scratch",
              "إعداد كل الدروس والامتحانات بنفسي"
            ]
          },
          {
            id: "tech-57",
            number: "10",
            title: "تدريب في تطوير الخلفية",
            company: "Tech-57 · خريبكة",
            period: "غشت – نونبر 2021",
            role: "مطوّر خلفية متدرب",
            stack: [
              "Laravel",
              "SQL"
            ],
            summary: "خطوتي الأولى داخل شركة، في جانب الخادم.",
            points: [
              "تطوير الخلفية بـ Laravel",
              "العمل مع قواعد بيانات SQL"
            ]
          }
        ]
      }
    ]
  },
  wama: {
    kicker: "Wama Link · دراسة حالة",
    title: "Wama Recruitment على السبورة",
    problem:
      "يستقبل المسؤولون عن التوظيف العروض بالبريد والسير الذاتية بكل الصيغ. الهدف: منصة واحدة من أول رسالة إلى السيرة المجهولة المرسلة للعميل.",
    ownership:
      "صممت وبنيت المنتج كاملًا: الواجهة بثلاث لغات، والجانب الخلفي، وميزات الذكاء الاصطناعي.",
    journey: {
      title: "حياة سيرة ذاتية",
      steps: [
        { label: "استيراد", detail: "تصل سيرة ذاتية أو رسالة عرض" },
        { label: "استخراج", detail: "الذكاء الاصطناعي يحوّلها إلى ملف واضح" },
        { label: "مراجعة", detail: "المسؤول يتحقق ويصحّح" },
        { label: "مطابقة", detail: "جيد، محتمل، ضعيف، مع الأدلة" },
        { label: "تقييم", detail: "اختبار مسجّل يراجعه الذكاء الاصطناعي وإنسان" },
        { label: "إرسال", detail: "السيرة المجهولة تصل إلى العميل" },
      ],
    },
    highlightsTitle: "ملاحظات في الهامش",
    highlights: [
      { title: "مطابقة تشرح نفسها", text: "يُجمَّع المرشحون حسب مدى ملاءمتهم، وتعرض كل مطابقة الأدلة وراءها." },
      { title: "تقييمات نزيهة", text: "تسجيل الكاميرا والميكروفون والشاشة، والذكاء الاصطناعي ينبّه لما يجب مشاهدته." },
      { title: "الخصوصية أولًا", text: "تُخفى هوية المرشح في السيرة الذاتية قبل إرسالها إلى العميل." },
      { title: "ثلاث لغات", text: "العربية والفرنسية والإنجليزية، مع عرض كامل من اليمين إلى اليسار." },
    ],
    note: "أداة داخلية للشركة: معروضة دون تفاصيل تقنية أو صور للشاشات أو بيانات العملاء.",
  },
  audinex: {
    kicker: "Wama Link · دراسة حالة",
    title: "Audinex، قانون الضرائب الذي يُحسب",
    intro: "Audinex مكتب للتدقيق والاستشارة الضريبية في الدار البيضاء. في المغرب، على الشركات اقتطاع جزء من الضريبة من بعض الأداءات، ويتوقف المبلغ الصحيح على من يدفع ومن يستفيد والتاريخ وعدة سقوف.",
    role: "كنت محلل الأعمال والمهندس معًا: حوّلت القانون إلى قواعد واضحة، ثم القواعد إلى ثلاث محاكيات يمكن لأي شخص استعمالها على audinex.ma.",
    workTitle: "ثلاث محاكيات ومنهج واحد",
    work: [
      {
        title: "الكراء",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "نوع العقار وطبيعة الكراء",
          "الوضعية الضريبية للمكري والمكتري",
          "كراء شهري أو فصلي أو سنوي، مع الضريبة أو بدونها"
        ]
      },
      {
        title: "الضريبة على الدخل والشركات",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "الأتعاب والعمولات والخدمات المشابهة",
          "وضعية المستفيد والدافع",
          "احتساب السقف السنوي لكل عميل"
        ]
      },
      {
        title: "الضريبة على القيمة المضافة",
        stack: [
          "PHP",
          "JavaScript",
          "CSS"
        ],
        points: [
          "التجهيزات والأشغال والخدمات",
          "شهادة الوضعية الضريبية للمورّد",
          "الاستثناءات والسقوف الشهرية"
        ]
      }
    ],
    journey: {
      title: "حياة قاعدة ضريبية",
      steps: [
        {
          label: "القراءة",
          detail: "قانون مالية 2026 ومدونة الضرائب"
        },
        {
          label: "المواصفات",
          detail: "كل قاعدة تصبح شرطًا وصيغة حساب"
        },
        {
          label: "البناء",
          detail: "ثلاث محاكيات: الكراء وIR/IS وTVA"
        },
        {
          label: "الاختبار",
          detail: "حالات اختبار تمت مراجعتها مع العميل"
        },
        {
          label: "النشر",
          detail: "متاحة على audinex.ma بالفرنسية والإنجليزية"
        }
      ]
    },
    screens: [
      "الكراء",
      "IR / IS",
      "TVA"
    ],
    facts: [
      "قانون مالية 2026",
      "متاحة على audinex.ma",
      "بالفرنسية والإنجليزية"
    ],
    links: [
      {
        label: "محاكي الكراء",
        href: "https://audinex.ma/simulateurs/simulateur-ras-loyers.php"
      },
      {
        label: "محاكي IR/IS",
        href: "https://audinex.ma/simulateurs/simulateur-ras-remunerations.php"
      },
      {
        label: "محاكي TVA",
        href: "https://audinex.ma/simulateurs/simulateur-ras-tva.php"
      }
    ]
  },
  kooul: {
    "kicker": "ORA Technologies · دراسة حالة",
    "title": "Kooul، توصيل الوجبات في كل المغرب",
    "intro": "Kooul منصة توصيل الوجبات من ORA Technologies: تطبيق للزبائن، وآخر للموصّلين، وثالث للمطاعم، ولوحة إدارة تدير الجميع. وُلدت من تطبيق ORA الشامل، وتخدم اليوم مدنًا من طنجة إلى الداخلة.",
    "role": "أعددت لوحة الإدارة Kooul Admin، ثم تطبيق الزبائن بـ Flutter، وطوّرت ميزاته من تسجيل الدخول إلى تتبع الطلب مباشرة.",
    "workTitle": "ما بنيته",
    "work": [
      {
        "title": "تطبيق الزبائن",
        "stack": [
          "Flutter",
          "BLoC",
          "OAuth 2.0",
          "Google Maps",
          "Socket.IO"
        ],
        "points": [
          "إعداد المشروع والمصادقة، مع تسجيل الدخول عبر Google",
          "واجهة رئيسية ديناميكية تُدار من لوحة الإدارة",
          "صفحات الأقسام والمنتجات",
          "السلة والقسائم والإعدادات",
          "تتبع الطلب مباشرة وخرائط Google"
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
          "إعداد المشروع وتنظيمه",
          "المصادقة",
          "إدارة المستخدمين: التعديل والحذف",
          "قوائم المطاعم"
        ]
      }
    ],
    "journey": {
      "title": "حياة طلب",
      "steps": [
        {
          "label": "تصفّح",
          "detail": "الواجهة الرئيسية والأقسام والمطاعم"
        },
        {
          "label": "اختيار",
          "detail": "صفحات المنتجات والخيارات والقسائم"
        },
        {
          "label": "دخول",
          "detail": "عبر Google أو رقم الهاتف"
        },
        {
          "label": "طلب",
          "detail": "يصل إلى تطبيق المطعم"
        },
        {
          "label": "إسناد",
          "detail": "موصّل يتكفّل بالطلب"
        },
        {
          "label": "تتبّع",
          "detail": "حالة الطلب مباشرة"
        },
        {
          "label": "بالهناء",
          "detail": "يصل إلى الباب"
        }
      ]
    },
    "facts": [
      "أكثر من 100 ألف تنزيل على Google Play",
      "تقييم 4.5 على Google Play",
      "أكثر من 800 مطعم ومتجر",
      "8 مدن في المغرب"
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
    "kicker": "ORA Technologies · دراسة حالة",
    "title": "ORA Cash، المال داخل المحادثة",
    "intro": "أول محفظة إلكترونية اجتماعية في المغرب. تتحدث مع شخص وترسل له المال في نفس المحادثة، مجانًا. أُطلقت في يناير 2025 مع M2T، مؤسسة الأداء التابعة لمجموعة البنك الشعبي.",
    "role": "في تطبيق الهاتف عملت على إنشاء الحساب وتسجيل الدخول والدردشة والتحويلات. وعلى الويب بنيت شاشات من لوحة الإدارة وساهمت في صفحة الهبوط المتحركة.",
    "workTitle": "ما بنيته",
    "work": [
      {
        "title": "تطبيق الهاتف",
        "stack": [
          "React Native",
          "Expo",
          "Redux",
          "Yup"
        ],
        "points": [
          "إنشاء الحساب وتسجيل الدخول",
          "تحويل الأموال",
          "الدردشة بين المستخدمين"
        ]
      },
      {
        "title": "لوحة الإدارة",
        "stack": [
          "Next.js",
          "React Query",
          "Yup",
          "shadcn/ui",
          "React Table"
        ],
        "points": [
          "حسابات المشرفين",
          "مستخدمو التطبيق",
          "المعاملات"
        ]
      },
      {
        "title": "صفحة الهبوط",
        "stack": [
          "Next.js",
          "GSAP"
        ],
        "points": [
          "صفحات الموقع العمومي",
          "حركات النصوص والتمرير"
        ]
      }
    ],
    "journey": {
      "title": "أربع ميزات عملت عليها",
      "steps": [
        {
          "label": "إنشاء الحساب",
          "detail": "رقم هاتف ثم رمز عبر رسالة قصيرة"
        },
        {
          "label": "تسجيل الدخول",
          "detail": "العودة إلى محفظتك في ثوانٍ"
        },
        {
          "label": "الدردشة",
          "detail": "تحدّث مع أصدقائك دون مغادرة المحفظة"
        },
        {
          "label": "التحويل",
          "detail": "أرسل المال داخل المحادثة، فورًا ومجانًا"
        }
      ]
    },
    "screen": {
      "signUp": "أنشئ محفظتك",
      "phone": "رقم الهاتف",
      "code": "رمز SMS",
      "next": "متابعة",
      "signIn": "مرحبًا بعودتك",
      "balance": "الرصيد",
      "message": "رسالة…",
      "received": "وصلك"
    },
    "chat": {
      "contact": "ياسين",
      "them1": "واش جبتي تذاكر الماتش؟",
      "me1": "إيه! غادي نصيفط ليك نصيبك",
      "transferAmount": "150 درهم",
      "transferLabel": "أُرسلت فورًا · مجانًا",
      "them2": "وصلات، شكرا!"
    },
    "facts": [
      "أُطلق في يناير 2025",
      "بشراكة مع M2T (مجموعة البنك الشعبي)",
      "أكثر من 5000 وكالة شريكة",
      "تحويلات مجانية بين المستخدمين"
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
    kicker: "الدرس 11",
    title: "أدواتي في العمل اليومي",
    groups: [
      { name: "الواجهات", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Redux", "Zustand", "GSAP", "Three.js"] },
      { name: "الخلفية والبيانات", items: ["Node.js", "NestJS", "REST APIs", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Laravel", "SQL"] },
      { name: "الذكاء الاصطناعي", items: ["دمج النماذج اللغوية", "Gemini", "التضمينات", "pgvector", "تصميم الأوامر", "Python"] },
      { name: "الهاتف", items: ["React Native", "Expo", "Reanimated", "Flutter", "BLoC", "Google Maps", "Socket.IO"] },
      { name: "DevOps", items: ["Docker", "GitHub Actions", "CI/CD", "Caddy", "Linux"] },
      { name: "التدريس", items: ["تبسيط الصعب", "تصميم الدروس", "الورشات", "التوجيه"] },
    ],
  },
  path: {
    kicker: "الدرس 12",
    title: "المسار حتى الآن",
    columns: { work: "الخبرة المهنية", study: "التكوين" },
    legend: { work: "هندسة", teach: "تدريس", study: "دراسة" },
    items: [
      { period: "2026 – الآن", title: "ماستر في الذكاء الاصطناعي", place: "ENSIAS، الرباط", detail: "التعلم الآلي وأنظمة الذكاء الاصطناعي، بالتوازي مع العمل.", kind: "study" },
      { period: "ماي 2026 – الآن", title: "مهندس برمجيات", place: "Wama Link، الدار البيضاء", detail: "منصة Wama Recruitment كاملة، ومحاكيات Audinex الضريبية.", kind: "work" },
      { period: "أكتوبر 2023 – فبراير 2026", title: "مهندس برمجيات", place: "Ora Technologies، الدار البيضاء", detail: "أربعة منتجات: ORA Maroc وORA Cash وKooul Admin وKooul Mobile.", kind: "work" },
      { period: "مارس – غشت 2023", title: "مهندس واجهات (تدريب)", place: "SQLI، الرباط", detail: "ميزات React ومكونات قابلة لإعادة الاستعمال لموقع تجارة إلكترونية.", kind: "work" },
      { period: "شتنبر 2021 – دجنبر 2022", title: "أستاذ المعلوميات بالإعدادي", place: "وزارة التربية الوطنية", detail: "أساسيات المعلوميات، ورشات Scratch، وإعداد الدروس والامتحانات.", kind: "teach" },
      { period: "غشت – نونبر 2021", title: "مطوّر خلفية (تدريب)", place: "Tech-57، خريبكة", detail: "تطوير خلفي باستعمال Laravel وSQL.", kind: "work" },
      { period: "دجنبر 2020 – يوليوز 2021", title: "التكوين التربوي", place: "CRMEF، الرباط", detail: "البيداغوجيا والممارسة الصفية وتصميم الدروس.", kind: "study" },
      { period: "2019 – 2023", title: "Digital Architect", place: "مدرسة 1337 · شبكة 42", detail: "هندسة البرمجيات بالمشاريع والتعلم بين الأقران.", kind: "study" },
      { period: "2016 – 2020", title: "إجازة في الرياضيات والمعلوميات", place: "جامعة السلطان مولاي سليمان", detail: "النظرية وراء كل شيء.", kind: "study" },
    ],
  },
  office: {
    kicker: "ساعات المكتب",
    title: "أسئلة بعد الحصة؟",
    text: "منفتح على وظائف بدوام كامل في المغرب أو عن بُعد، وعلى مشاريع حرة مثيرة. اترك رسالة وسأرد خلال يوم أو يومين.",
    email: "oussama.seqqam@outlook.com",
    linkedin: "https://www.linkedin.com/in/oussama-seqqam/",
    cvs: [
      { label: "بالفرنسية", href: "/cv/Oussama-Seqqam-CV-FR.pdf" },
      { label: "بالإنجليزية", href: "/cv/Oussama-Seqqam-CV-EN.pdf" },
    ],
    location: "الدار البيضاء، المغرب",
    languages: "العربية · الفرنسية · الإنجليزية",
    form: {
      name: "اسمك",
      message: "رسالتك",
      send: "أرسل الرسالة",
      namePlaceholder: "أمينة من شركة Acme",
      messagePlaceholder: "نبحث عن مهندس برمجيات متكامل من أجل…",
      errorName: "أضف اسمك أولًا.",
      errorMessage: "اكتب رسالة قصيرة أولًا.",
      subject: "مرحبًا من ملف أعمالك",
    },
  },
  footer: { line: "انتهت الحصة. شكرًا على الحضور.", built: "مبني بـ Next.js وGSAP وThree.js." },
  ui: { language: "اللغة", menu: "البرنامج", close: "إغلاق", caseStudy: "دراسة حالة" },
};
