import type {MediaKey} from './mediaManifest';
export type TalkContent={sourceSlide:number;heading:string;section:string;layout:string;body:string[][];lead?:string;question?:string;foot?:string;tags?:string[];names?:string[];video:MediaKey;note:string;links:string[]};
export const talkContent:TalkContent[]=[
  {
    "sourceSlide": 3,
    "heading": "13 VOICES.\nDIFFERENT FUTURES.",
    "layout": "portraits",
    "body": [],
    "lead": "Automation, economic change and AI risk provoke different predictions.",
    "foot": "Individual views have different assumptions. A prediction does not establish an outcome.",
    "names": [
      "Elon Musk",
      "Jensen Huang",
      "Dario Amodei",
      "Geoffrey Hinton",
      "Bill Gates",
      "Sam Altman",
      "Demis Hassabis",
      "Yoshua Bengio",
      "Yann LeCun",
      "Satya Nadella",
      "Sundar Pichai",
      "Mustafa Suleyman",
      "Andrew Ng"
    ],
    "section": "THE WIDER QUESTION",
    "video": "question",
    "links": [
      "https://commons.wikimedia.org/wiki/File:Elon_Musk_(54349800104)_(cropped).jpg",
      "https://commons.wikimedia.org/wiki/File:Jensen_Huang_(cropped)_(2024).jpg",
      "https://commons.wikimedia.org/wiki/File:Sam_altman.jpg",
      "https://commons.wikimedia.org/wiki/File:Dario_Amodei_in_2023_(cropped).jpg",
      "https://commons.wikimedia.org/wiki/File:Demis_Hassabis,_2024_Nobel_Prize_Laureate_in_Chemistry_(cropped).jpg",
      "https://commons.wikimedia.org/wiki/File:Geoffrey_Hinton_in_2026.jpg",
      "https://commons.wikimedia.org/wiki/File:Yoshua_Bengio_2019_(cropped).jpg",
      "https://commons.wikimedia.org/wiki/Category:Yann_LeCun",
      "https://commons.wikimedia.org/wiki/File:Bill_gates_portrait.jpg",
      "https://commons.wikimedia.org/wiki/File:Satya_Nadella_(cropped).jpg",
      "https://commons.wikimedia.org/wiki/File:Sundar_pichai.png",
      "https://commons.wikimedia.org/wiki/File:Mustafa_Suleyman_photo_(cropped).jpg",
      "https://commons.wikimedia.org/wiki/Category:Andrew_Ng"
    ],
    "note": "التلاتاشر اسم دول مش صوت واحد. فيه اختلاف عن توقيت الأتمتة، أثرها على الشغل، والمخاطر. هنفرّق بين الرأي والدليل."
  },
  {
    "sourceSlide": 4,
    "heading": "DIFFERENT CLOCKS.\nDIFFERENT PREDICTIONS.",
    "layout": "rows",
    "body": [
      [
        "Elon Musk",
        "10–20 years",
        "Work could become optional. November 2025."
      ],
      [
        "Dario Amodei",
        "1–5 years",
        "Risk to entry-level white-collar work. May 2025."
      ],
      [
        "Bill Gates",
        "~10 years",
        "AI expertise could become widely available. 2025."
      ],
      [
        "Jensen Huang",
        "Different view",
        "AI assistance changes tasks and creates new work."
      ]
    ],
    "foot": "Dated predictions with different scopes. These are not measured job losses.",
    "section": "THE WIDER QUESTION",
    "video": "question",
    "links": [
      "https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic",
      "https://www.wired.com/video/watch/big-interview-demis-hassabis-on-the-future-of-work-in-the-age-of-ai",
      "https://www.whitehouse.gov/videos/u-s-saudi-investment-forum/"
    ],
    "note": "دي توقعات اتقالت في أوقات مختلفة وعن حاجات مختلفة. ماينفعش نتعامل مع ميعاد متوقع كأنه ميعاد مؤكد لاختفاء الوظائف."
  },
  {
    "sourceSlide": 5,
    "heading": "MORE THAN\nJOBS AT STAKE.",
    "layout": "metrics",
    "body": [
      [
        "10–20%",
        "Elon Musk",
        "2024. Catastrophic superintelligence scenario."
      ],
      [
        "10–20%",
        "Geoffrey Hinton",
        "December 2024. Extinction over the next 30 years."
      ],
      [
        "~25%",
        "Dario Amodei",
        "September 2025. A very bad outcome, broader than extinction."
      ]
    ],
    "foot": "Subjective personal estimates. Outcomes and time horizons differ. These percentages cannot be combined.",
    "section": "THE WIDER QUESTION",
    "video": "question",
    "links": [
      "https://www.elonmuskarchive.org/video/abundance360-summit-2024-03-25",
      "https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent",
      "https://www.theguardian.com/technology/2024/dec/27/godfather-of-ai-raises-odds-of-the-technology-wiping-out-humanity-over-next-30-years"
    ],
    "note": "النسب دي تقديرات شخصية، مش احتمالات محسوبة علميًا. كمان الكارثة العامة مختلفة عن انقراض البشر، والفترات الزمنية مختلفة. مش هنجمّع النسب ولا ناخد متوسطها."
  },
  {
    "sourceSlide": 6,
    "heading": "EMPLOYERS ARE\nPLANNING FOR CHANGE.",
    "layout": "metrics",
    "body": [
      [
        "41%",
        "Workforce reductions",
        "Employers expect to reduce staff where AI can automate work."
      ],
      [
        "77%",
        "Training",
        "Employers plan to reskill or upskill their workforce."
      ]
    ],
    "lead": "World Economic Forum. Future of Jobs 2025.",
    "foot": "Employer intentions in a survey. These figures do not measure workers already replaced.",
    "section": "THE WIDER QUESTION",
    "video": "question",
    "links": [
      "https://www.weforum.org/publications/the-future-of-jobs-report-2025/"
    ],
    "note": "41% من أصحاب العمل في تقرير WEF متوقعين يقللوا العمالة لما AI يقدر يأتمت الشغل، و77% ناويين يعيدوا تدريب الموظفين. دي خطط شركات، مش عدد الناس اللي اتسرحت بالفعل. هنشوف بقى خمس مجالات مختلفة."
  },
  {
    "sourceSlide": 7,
    "heading": "WHO IS ON\nTHE OTHER SIDE?",
    "layout": "conversation",
    "body": [
      [
        "CUSTOMER",
        "You charged me twice.\nI need someone to help."
      ],
      [
        "AI ASSISTANT",
        "I can look up the transaction\nand help with the next step."
      ]
    ],
    "question": "Who should complete this case?",
    "foot": "Illustrative customer conversation.",
    "section": "TRACK 01 / CUSTOMER SERVICE",
    "video": "question",
    "links": [],
    "note": "مين كلم خدمة عملاء ومكنش متأكد اللي بيرد عليه إنسان ولا بوت؟ تخيل حسابك اتخصم منه المبلغ مرتين. مين المفروض يوصل معاك للحل؟"
  },
  {
    "sourceSlide": 8,
    "heading": "AI CAN ANSWER.\nAND TAKE ACTION.",
    "layout": "pipeline",
    "body": [
      [
        "UNDERSTAND",
        "Detect intent"
      ],
      [
        "RESPOND",
        "Answer the question"
      ],
      [
        "ACT",
        "Book, update or submit"
      ],
      [
        "RESOLVE",
        "Complete a routine case"
      ],
      [
        "ESCALATE",
        "Bring in a human"
      ]
    ],
    "lead": "58% of customers who use GenAI have used it to complete a task on their behalf.",
    "question": "Move my appointment to Friday.",
    "foot": "Gartner, July 2026. Survey of 3,566 B2B and B2C customers. This is not a job replacement rate.",
    "section": "TRACK 01 / CUSTOMER SERVICE",
    "video": "question",
    "links": [
      "https://www.gartner.com/en/newsroom/press-releases/2026-07-08-gartner-survey-finds-customers-are-three-times-more-likely-to-use-third-party-genai-than-company-provided-chatbots-for-customer-service",
      "https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0"
    ],
    "note": "الفرق هنا إن النظام بقى ممكن يفهم الطلب ويستخدم أدوات وينفّذ إجراء. زي تغيير ميعاد حجز. رقم 58% خاص بمستخدمي GenAI اللي استخدموه لإنهاء مهمة، مش نسبة الوظائف اللي اتبدلت."
  },
  {
    "sourceSlide": 9,
    "heading": "KLARNA.\nAUTOMATION AT SCALE.",
    "layout": "comparison",
    "body": [
      [
        "EARLIER REPORTING",
        "69% of chats · LTM June 2025",
        "700+ agent-equivalent workload",
        "2 min AI vs 12 min human · 2024",
        "Reported 2024 savings: $39M"
      ],
      [
        "FY2025 REPORTING",
        "80% of service chats",
        "$59M approximate savings",
        "850+ agent-equivalent workload"
      ]
    ],
    "foot": "Company-reported figures from different periods. Equivalent workload does not count people laid off.",
    "section": "TRACK 01 / CUSTOMER SERVICE",
    "video": "question",
    "links": [
      "https://www.sec.gov/Archives/edgar/data/2003292/000200329226000007/klar-20251231.htm",
      "https://s205.q4cdn.com/644747736/files/doc_financials/2025/q4/Klarna-Group-plc-20-F-2025.pdf"
    ],
    "note": "Klarna بتقول إن AI شال جزء كبير من محادثات الخدمة. خليك واخد بالك: الـ69% والـ80% من فترات مختلفة. والشغل المكافئ لـ850 موظف مش معناه إن 850 موظف اتسرّحوا."
  },
  {
    "sourceSlide": 10,
    "heading": "VOICE AI.\nIN EGYPT.",
    "layout": "comparison",
    "body": [
      [
        "TANMEYAH × CYBERNET AI",
        "Voice calling for financial-sector debt collection."
      ],
      [
        "B.TECH × CYBERNET AI",
        "Phone-collection automation for the retail business."
      ]
    ],
    "lead": "Partner announcements bring AI into live phone workflows.",
    "foot": "Announcements establish partnerships. Verified employment impact and resolution rates were not supplied.",
    "section": "TRACK 01 / CUSTOMER SERVICE",
    "video": "question",
    "links": [
      "https://cyber-net.ai/ar",
      "https://www.linkedin.com/posts/cybernet-ai_cybernetai-egypt-voiceai-activity-7328099163882045441-0aeb",
      "https://www.linkedin.com/posts/cybernet-ai_cybernetai-btech-voiceai-activity-7401238342123724800-DXTu"
    ],
    "note": "عندنا أمثلة من مصر: إعلانات شراكة Tanmeyah وB.TECH مع Cybernet AI في مكالمات التحصيل. الإعلانات بتثبت وجود شراكة، لكن مش بتدينا دليل موثّق عن عدد وظائف اختفت."
  },
  {
    "sourceSlide": 11,
    "heading": "WHEN THE CASE\nGETS HARD.",
    "layout": "metrics",
    "body": [
      [
        "87%",
        "Human access",
        "Customers say access to a human agent is essential."
      ],
      [
        "50%",
        "Easier interactions",
        "Customers say GenAI makes some service interactions easier."
      ]
    ],
    "question": "You charged me twice. I need that money for rent.",
    "tags": [
      "EMOTION",
      "AMBIGUITY",
      "NEGOTIATION",
      "HIGH STAKES"
    ],
    "foot": "Gartner, August 2026. Survey of 3,566 customers. A clear escalation path matters.",
    "section": "TRACK 01 / CUSTOMER SERVICE",
    "video": "question",
    "links": [
      "https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0"
    ],
    "note": "العميل هنا مش محتاج إجابة بس. محتاج يحل مشكلة ليها تأثير عليه. 87% في استطلاع Gartner شايفين إن الوصول لإنسان أساسي، وفي نفس الوقت 50% شايفين إن بعض التعاملات بتبقى أسهل مع GenAI."
  },
  {
    "sourceSlide": 12,
    "heading": "THE HUMAN ROLE\nIS CHANGING.",
    "layout": "comparison",
    "body": [
      [
        "AI TAKES MORE OF",
        "Repetitive FAQs",
        "Information lookup",
        "Drafting and summarization"
      ],
      [
        "HUMANS FOCUS MORE ON",
        "Active listening and empathy",
        "De-escalation and judgment",
        "Persuasion"
      ]
    ],
    "lead": "85% of surveyed service leaders are expanding agent responsibilities.",
    "foot": "Separate customer survey: 54% trust humans more for recommendations, 32% trust AI more. Different populations. Expanded duties do not guarantee job security.",
    "section": "TRACK 01 / CUSTOMER SERVICE",
    "video": "question",
    "links": [
      "https://www.gartner.com/en/newsroom/press-releases/2026-04-23-gartner-survey-finds-31-percent-of-service-and-support-leaders-have-implemented-or-are-planning-ai-driven-frontline-layoffs-through-1q27"
    ],
    "note": "لو AI شال المحادثات الروتينية، الموظف ممكن يتبقى له الحالات الأصعب. 85% من القادة في استطلاع قالوا إنهم بيوسّعوا مسؤوليات الموظفين. ده مش ضمان للأمان الوظيفي، لأن المسؤوليات ممكن تزيد حتى لو عدد الموظفين قل."
  },
  {
    "sourceSlide": 13,
    "heading": "THE DATA.\nTHE BUSINESS.",
    "layout": "question",
    "body": [],
    "lead": "AI agents can query data, compute results and draft an interpretation.",
    "question": "If the report is correct, is its recommendation correct?",
    "section": "TRACK 02 / DATA ANALYSIS",
    "video": "figma",
    "links": [],
    "note": "ننتقل من العميل للأرقام. لو AI طلع تقرير مظبوط، هل التوصية التجارية اللي فيه مظبوطة تلقائيًا؟"
  },
  {
    "sourceSlide": 14,
    "heading": "A QUESTION.\nA DASHBOARD.",
    "layout": "pipeline",
    "body": [
      [
        "ASK",
        "Why is revenue down?"
      ],
      [
        "QUERY",
        "SQL and warehouse"
      ],
      [
        "PROCESS",
        "Clean and transform"
      ],
      [
        "ANALYZE",
        "Statistics and plots"
      ],
      [
        "EXPLAIN",
        "Draft interpretation"
      ]
    ],
    "foot": "Schema, data quality and hidden assumptions can introduce errors at every tool transition.",
    "section": "TRACK 02 / DATA ANALYSIS",
    "video": "figma",
    "links": [],
    "note": "السؤال بيتحوّل لاستعلام SQL، وبعده تنظيف بيانات وتحليل وتفسير. أي افتراض غلط في خطوة ممكن ينقل الغلطة للقرار النهائي."
  },
  {
    "sourceSlide": 15,
    "heading": "A CORRECT CHART.\nA WRONG CONCLUSION.",
    "layout": "comparison",
    "body": [
      [
        "OVERALL PATTERN",
        "Treatment A can appear worse across all observations."
      ],
      [
        "WITHIN GROUPS",
        "Treatment A can perform better in each group once the grouping is considered."
      ]
    ],
    "lead": "Simpson’s paradox. An illustrative example of aggregation.",
    "question": "Which comparison should drive the decision?",
    "foot": "Group sizes, confounders and causal assumptions can change the recommendation.",
    "section": "TRACK 02 / DATA ANALYSIS",
    "video": "figma",
    "links": [],
    "note": "في Simpson’s paradox، النتيجة الإجمالية ممكن تكون عكس النتيجة داخل كل مجموعة. الرسم ممكن يبقى صحيح حسابيًا، بس المقارنة اللي اخترناها مضللة. لازم نفهم حجم المجموعات والعوامل المؤثرة."
  },
  {
    "sourceSlide": 16,
    "heading": "WHO OWNS\nTHE DECISION?",
    "layout": "question",
    "body": [],
    "lead": "A model can flag Campaign B’s lower conversion rate. The decision may also depend on customer lifetime value and strategy.",
    "question": "Should the model automatically cancel Campaign B?",
    "tags": [
      "ANALYSIS",
      "RECOMMENDATION",
      "BUSINESS CONSEQUENCE"
    ],
    "section": "TRACK 02 / DATA ANALYSIS",
    "video": "figma",
    "links": [],
    "note": "لو Campaign B تحويلاته أقل، ده مش بالضرورة سبب كفاية لإلغائه. يمكن بيجيب عملاء قيمتهم أعلى على المدى الطويل. مين هيملك القرار لو النموذج لغاه؟"
  },
  {
    "sourceSlide": 21,
    "heading": "XBOW.\nAUTONOMOUS TESTING.",
    "layout": "pipeline",
    "body": [
      [
        "DISCOVER",
        "Find possible vulnerabilities"
      ],
      [
        "TEST",
        "Run authorized security checks"
      ],
      [
        "REPORT",
        "Submit findings through bug-bounty processes"
      ]
    ],
    "lead": "XBOW reported first place on the HackerOne U.S. leaderboard in June 2025.",
    "foot": "One leaderboard demonstrates capability in a defined setting. It does not measure replacement of the whole profession.",
    "section": "TRACK 04 / CYBERSECURITY",
    "video": "moltbook",
    "links": [
      "https://xbow.com/blog/top-1-how-xbow-did-it"
    ],
    "note": "XBOW بيعمل اكتشاف ثغرات واختبارات مأذون بيها وبيشارك في bug bounty. تصدر ترتيب أمريكي على HackerOne في يونيو 2025 دليل على قدرة في سياق محدد، مش إنه استبدل كل شغل الأمن السيبراني."
  },
  {
    "sourceSlide": 22,
    "heading": "DISCOVERED.\nPATCHED.",
    "layout": "metrics",
    "body": [
      [
        "54 / 63",
        "Synthetic vulnerabilities",
        "Discovered in the final competition."
      ],
      [
        "43",
        "Synthetic vulnerabilities",
        "Patched by competitors’ systems."
      ],
      [
        "18",
        "Real vulnerabilities",
        "Identified in open-source projects."
      ]
    ],
    "lead": "DARPA AI Cyber Challenge. Aggregate finalist results, August 2025.",
    "foot": "Results combine competing teams. They do not describe a single model or the whole cybersecurity profession.",
    "section": "TRACK 04 / CYBERSECURITY",
    "video": "moltbook",
    "links": [
      "https://www.darpa.mil/news/2025/aixcc-results"
    ],
    "note": "دي نتائج فرق مسابقة DARPA مجتمعة: اكتشفوا 54 من 63 ثغرة مصطنعة، وصلحوا 43، وكمان لقوا 18 ثغرة حقيقية. دي أرقام مسابقة محددة مش قياس لكل المهنة."
  },
  {
    "sourceSlide": 23,
    "heading": "SECURITY WORK\nIS SHIFTING.",
    "layout": "comparison",
    "body": [
      [
        "SOC ANALYST",
        "AI-assisted alert triage",
        "Faster log analysis",
        "Monitoring summaries"
      ],
      [
        "PENETRATION TESTER",
        "AI-assisted vulnerability discovery",
        "Automated testing within scope",
        "Human validation and judgment"
      ]
    ],
    "question": "Less repetition. More verification. Higher skill requirements.",
    "foot": "A change in tasks alone does not establish whether overall hiring rises or falls.",
    "section": "TRACK 04 / CYBERSECURITY",
    "video": "moltbook",
    "links": [],
    "note": "في الـSOC، AI يساعد في فرز التنبيهات وتحليل اللوجز. وفي الـpentesting يساعد في اكتشاف الثغرات والاختبار داخل النطاق المسموح. المراجعة والتحقق جزء من الشغل، وأثر ده على التوظيف محتاج دليل منفصل."
  },
  {
    "sourceSlide": 24,
    "heading": "SECURITY\nFOR AI.",
    "layout": "rows",
    "body": [
      [
        "PROMPT INJECTION",
        "Untrusted input",
        "Text redirects the agent’s behavior."
      ],
      [
        "TOOL PRIVILEGES",
        "System access",
        "Excessive permissions increase the impact of errors."
      ],
      [
        "DATA EXPOSURE",
        "Sensitive information",
        "Retrieval, tools or logs can disclose secrets."
      ]
    ],
    "tags": [
      "AI SECURITY ENGINEER",
      "AI RED TEAMER"
    ],
    "foot": "New roles protect models, integrations and data, and probe agent failure modes.",
    "section": "TRACK 04 / CYBERSECURITY",
    "video": "moltbook",
    "links": [],
    "note": "دلوقتي بقى عندنا أمن للـAI نفسه. نص غير موثوق ممكن يغيّر تعليمات الـagent، أو صلاحيات واسعة تضخّم غلطة، أو أدوات تسرّب معلومات. ده يفتح أدوار زي AI Security Engineer وAI Red Teamer."
  },
  {
    "sourceSlide": 25,
    "heading": "A LIVE BANK.\nAN AI PENTESTER.",
    "layout": "question",
    "body": [],
    "lead": "The agent finds a serious vulnerability. A proof-of-concept exploit could interrupt real transactions.",
    "question": "Who authorizes the next action?",
    "tags": [
      "SCOPE",
      "BLAST RADIUS",
      "APPROVAL BOUNDARIES",
      "AUDIT AND ROLLBACK"
    ],
    "foot": "Illustrative authorization scenario. Capability does not grant permission to act.",
    "section": "TRACK 04 / CYBERSECURITY",
    "video": "moltbook",
    "links": [],
    "note": "تخيل agent لقى ثغرة في بنك شغال. هو قادر يجربها، بس التجربة ممكن توقف معاملات. مين سمح؟ إيه النطاق؟ وإزاي هنعرف ونرجّع اللي حصل؟ القدرة مش معناها إذن."
  },
  {
    "sourceSlide": 26,
    "heading": "WHAT IF LANGUAGE\nBECOMES CHEAPER?",
    "layout": "question",
    "body": [],
    "lead": "Speech recognition, translation, interpreting and localization serve different needs.",
    "question": "Does removing the language barrier remove the profession?",
    "section": "TRACK 05 / TRANSLATION",
    "video": "collaboration",
    "links": [],
    "note": "لو اللغة بقت أرخص وأسرع، هل ده معناه كل شغل المترجمين هيتأثر بنفس الشكل؟ التفريغ والترجمة الفورية والتوطين مش نفس المهمة."
  },
  {
    "sourceSlide": 27,
    "heading": "LISTEN. TRANSLATE.\nSPEAK.",
    "layout": "pipeline",
    "body": [
      [
        "LISTEN",
        "Microphone input"
      ],
      [
        "TRANSCRIBE",
        "Speech recognition"
      ],
      [
        "TRANSLATE",
        "Cross-language model"
      ],
      [
        "SYNTHESIZE",
        "Voice output"
      ],
      [
        "VERIFY",
        "Review meaning and context"
      ]
    ],
    "lead": "Live translation examples include Apple AirPods and Ray-Ban Meta AI glasses.",
    "foot": "Supported languages and regional availability vary. Errors and latency can propagate through the pipeline.",
    "section": "TRACK 05 / TRANSLATION",
    "video": "collaboration",
    "links": [
      "https://www.apple.com/newsroom/2025/09/introducing-airpods-pro-3-the-ultimate-audio-experience/",
      "https://www.meta.com/ai-glasses/"
    ],
    "note": "الأجهزة زي AirPods ونظارات Ray-Ban Meta بتوضح السلسلة: سمع، تفريغ، ترجمة، صوت. اللغات والمناطق المدعومة بتختلف، والغلط والتأخير ممكن يتنقلوا من مرحلة للتانية."
  },
  {
    "sourceSlide": 28,
    "heading": "LANGUAGE WORK\nTAKES MANY FORMS.",
    "layout": "table",
    "body": [
      [
        "TRANSCRIPTION",
        "Speech into written text",
        "Noise, speakers and timestamps"
      ],
      [
        "BASIC TRANSLATION",
        "Text into another language",
        "Meaning and terminology"
      ],
      [
        "INTERPRETATION",
        "Live spoken mediation",
        "Timing and interactive repair"
      ],
      [
        "LOCALIZATION",
        "Adaptation for an audience",
        "Culture, brand voice and humor"
      ],
      [
        "SPECIALIST WORK",
        "Medical or legal language",
        "Domain expertise and validation"
      ]
    ],
    "foot": "Task context and the cost of an error differ across these activities.",
    "section": "TRACK 05 / TRANSLATION",
    "video": "collaboration",
    "links": [],
    "note": "تفريغ محاضرة مختلف عن ترجمة عقد، ومختلف عن مترجم فوري أو توطين حملة. تكلفة الغلط والسياق والوقت مش واحد، فمش هنحطهم في درجة تهديد واحدة."
  },
  {
    "sourceSlide": 29,
    "heading": "CHEAPER TRANSLATION.\nDIFFERENT JOBS?",
    "layout": "question",
    "body": [],
    "lead": "Routine content and specialist interpretation face different price pressures and quality requirements.",
    "question": "Will the market preserve the profession, or split it into different jobs?",
    "section": "TRACK 05 / TRANSLATION",
    "video": "collaboration",
    "links": [],
    "note": "ممكن أعمال الترجمة الروتينية يقل سعرها أو تختفي. وفي أعمال تخصصية ظروفها مختلفة. السؤال عن شكل السوق، مش إجابة مطمئنة لكل وظيفة."
  },
  {
    "sourceSlide": 30,
    "heading": "FIVE TRACKS.\nDIFFERENT EVIDENCE.",
    "layout": "table",
    "body": [
      [
        "CUSTOMER SERVICE",
        "High-volume chats and actions",
        "Usage does not count layoffs"
      ],
      [
        "DATA ANALYSIS",
        "Query, compute and explain",
        "Tests do not establish business understanding"
      ],
      [
        "WEB DEVELOPMENT",
        "Design and build quickly",
        "A prototype still needs ownership"
      ],
      [
        "CYBERSECURITY",
        "Discover and patch vulnerabilities",
        "Capability does not grant authorization"
      ],
      [
        "TRANSLATION",
        "Rapid text and speech translation",
        "Quality depends on context"
      ]
    ],
    "foot": "The examples do not support one automation score for every profession.",
    "section": "THE ANSWERS",
    "video": "question",
    "links": [],
    "note": "دلوقتي نقدر نجمع الخمس تراكات. عندنا دليل على تنفيذ مهام، بس نوع الدليل مختلف. استخدام AI في محادثات مش عدد تسريحات، والـprototype مش منتج عليه مسؤولية."
  },
  {
    "sourceSlide": 31,
    "heading": "TASKS CHANGE.\nJOBS CHANGE TOO.",
    "layout": "rows",
    "body": [
      [
        "EXECUTION",
        "Routine work",
        "Tasks can shrink or disappear."
      ],
      [
        "VERIFICATION",
        "Checking outputs",
        "Some checks can also be automated. New failure modes emerge."
      ],
      [
        "CONTEXT AND ACCOUNTABILITY",
        "Institutional responsibility",
        "Organizations may retain responsibility while reducing staff."
      ]
    ],
    "foot": "A job combines tasks. Some entire narrow roles may disappear.",
    "section": "THE ANSWERS",
    "video": "question",
    "links": [],
    "note": "الوظيفة مجموعة مهام. الأتمتة ممكن تبدأ بمهمة وبعدها تغيّر عدد الوظائف نفسها. وجود مسؤولية قانونية أو مؤسسية مش ضمان إن كل موظف هيفضل مكانه."
  },
  {
    "sourceSlide": 32,
    "heading": "PREDICTION.\nEVIDENCE.",
    "layout": "pipeline",
    "body": [
      [
        "FORECAST",
        "A view of the future"
      ],
      [
        "BENCHMARK",
        "Performance on defined tests"
      ],
      [
        "DEPLOYMENT",
        "Reported real-world usage"
      ],
      [
        "EMPLOYMENT",
        "Changes in hiring, roles and wages"
      ]
    ],
    "lead": "These stages answer different questions.",
    "foot": "Anthropic, March 2026: no systematic unemployment increase detected in highly exposed occupations, with suggestive evidence of slower hiring for younger workers.",
    "section": "THE ANSWERS",
    "video": "question",
    "links": [
      "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
      "https://www.sec.gov/Archives/edgar/data/2003292/000200329226000007/klar-20251231.htm",
      "https://www.anthropic.com/research/labor-market-impacts"
    ],
    "note": "التوقع غير الاختبار، وغير التشغيل الحقيقي، وغير قياس التوظيف. دراسة Anthropic في مارس 2026 ما لقتش زيادة منهجية في بطالة الوظائف الأكثر تعرضًا، لكن فيه مؤشرات على بطء توظيف الأصغر سنًا. ده دليل مبكر وليه حدوده."
  },
  {
    "sourceSlide": 33,
    "heading": "HUMAN OVERSIGHT.\nTHREE CONFIGURATIONS.",
    "layout": "rows",
    "body": [
      [
        "HITL",
        "IN THE LOOP",
        "A human reviews or approves the action before execution."
      ],
      [
        "HOTL",
        "ON THE LOOP",
        "The system acts within scope. A human monitors and may intervene."
      ],
      [
        "HOOTL",
        "OUT OF THE LOOP",
        "The system executes its specified process without human intervention during execution."
      ]
    ],
    "foot": "Automatic approval by a person does not establish effective oversight.",
    "section": "THE ANSWERS",
    "video": "question",
    "links": [
      "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf"
    ],
    "note": "HITL يعني الإنسان يراجع قبل الإجراء. HOTL النظام بيشتغل في نطاق والإنسان بيراقب ويتدخل. HOOTL التنفيذ بيحصل من غير تدخل بشري أثناء العملية. مجرد إن حد بيدوس موافق تلقائيًا مش إشراف فعّال."
  },
  {
    "sourceSlide": 34,
    "heading": "EXECUTION.\nDIRECTION.",
    "layout": "comparison",
    "body": [
      [
        "USE AI TO",
        "Prepare",
        "Suggest",
        "Summarize"
      ],
      [
        "HUMAN RESPONSIBILITIES",
        "Listen",
        "Decide",
        "De-escalate"
      ]
    ],
    "question": "Tasks, prompting, orchestration and evaluation.",
    "foot": "A possible change in skills. It does not promise a new role for every displaced worker.",
    "section": "THE ANSWERS",
    "video": "question",
    "links": [],
    "note": "استخدم AI للتحضير والاقتراح والتلخيص. وفي خدمة العملاء، مهارات الاستماع والقرار وتهدئة الموقف بتفضل مهمة. ممكن الشغل يتحرك ناحية تنظيم الأدوات والتقييم، بس مش وعد إن كل حد اتأثر هيبقى AI director."
  },
  {
    "sourceSlide": 35,
    "heading": "WHY IS THE PILOT\nSTILL THERE?",
    "layout": "question",
    "body": [],
    "lead": "Reliability, permission, operating conditions and responsibility shape the level of autonomy.",
    "question": "Which part of the work will you own?",
    "foot": "The aviation analogy opens a question. It does not prove that every job must retain a human.",
    "section": "THE ANSWERS",
    "video": "cockpit",
    "links": [
      "https://www.faa.gov/aircraft/air_cert/step/safety_framework_aircraft_automation"
    ],
    "note": "نرجع للطيار. الموضوع مش بس هل الآلة قادرة تنفّذ. فيه الاعتمادية والصلاحيات وظروف التشغيل والمسؤولية. وكل مجال له شروطه. إنت عايز تملك أي جزء من سلسلة الشغل دي؟"
  }
];
