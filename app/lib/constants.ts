export const NAVBAR_DATA = {
  brandLabel: "N7",
  navItems: [
    { name: "Solutions", href: "#solutions" },
    { name: "Resources", href: "#insights" },
    { name: "About Us", href: "#contact" },
  ],
  ctaLabel: "Request Demo",
} as const;

export const HERO_DATA = {
  headline: "The new foundation of modern banking",
  subtext:
    "We drive innovation and growth, provide seamless customer experience and operational excellence",
  primaryCta: "Request Demo",
  secondaryCta: "Contact Us",
  trustedByLabel: "Trusted By:",
  appImage: "/assets/N7/Frame 114.png",
  appImageAlt: "Banking App Mockup",
  brandLogos: [
    { name: "SHELLS", src: "/assets/client/logo.png" },
    { name: "SmartFinder", src: "/assets/client/logo (2).png" },
    { name: "Zoomerr", src: "/assets/client/logo (3).png" },
    { name: "ArtVenue", src: "/assets/client/logo (4).png" },
    { name: "kontrastr", src: "/assets/client/logo (5).png" },
    { name: "WAVESMARATHON", src: "/assets/client/logo (1).png" },
  ],
} as const;

export const SOLUTIONS_SECTION_DATA = {
  title: "All of our solutions are tailor-made to your needs",
  ctaLabel: "Request Demo",
  items: [
    {
      id: 0,
      title: "Core Banking CB7",
      desc: "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
      nbfc: false,
      src: "/assets/solutions/cb7.png",
    },
    {
      id: 1,
      title: "Digital Banking N7",
      desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
      nbfc: false,
      src: "/assets/solutions/n7.png",
    },
    {
      id: 2,
      title: "Open Banking",
      desc: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
      nbfc: false,
      src: "/assets/solutions/open-banking.png",
    },
    {
      id: 3,
      title: "Loan Origination System",
      desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
      nbfc: true,
      src: "/assets/solutions/loan-origination.png",
    },
    {
      id: 4,
      title: "Loan Management System",
      desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
      nbfc: true,
      src: "/assets/solutions/loan-management.png",
    },
  ],
} as const;

export const CB7_SECTION_DATA = {
  bgText: "CB7",
  heroTitle: "A complete cloud-based core banking.",
  heroDescription:
    "Faster time to market with our cloud-based core banking services",
  heroImage: "/assets/images/corebanking.png",
  heroImageAlt: "CB7 AML Dashboard Mockup",
  heroPrimaryCta: "Request Demo",
  featureLinkLabel: "learn more",
  featureImage: "/assets/images/case_study.png",
  featureImageAlt: "CB7 KYC Dashboard Mockup",
  featureTitle:
    "Run a more efficient, flexible, and digitally connected corebanking system",
  featureSubtitle: "What you will get:",
  fintechCard: {
    title: "Take the full advantage of going paper-less now.",
    description:
      "Say CB7 to the new way of banking. Products built with focus to deliver ambient user experience and a customer-centric approach.",
  },
} as const;

// ─── CB7 Features ──────────────────────────────────────────────────────────────
export const CB7_FEATURES = [
  "Customer-On Boarding",
  "CRM Activities",
  "Managing deposits and withdrawals",
  "Configuring New Banking Products",
  "Transaction management",
  "Loan disbursal and Loan management",
  "Interest Calculation",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

export const N7_SECTION_DATA = {
  fintechCard: {
    bgText: "N7",
    title: "Take the full advantage of going paper-less now.",
    description:
      "Say N7 to the new way of banking. Products built with focus to deliver ambient user experience and a customer-centric approach.",
  },
  showcase: {
    introTitle: "Digital banking out-of-the-box",
    introDescription:
      "N7 helps your financial institution improve the client experience, automate and optimize procedures",
    introPrimaryCta: "Request Demo",
    introLinkLabel: "learn more",
    panels: [
      {
        phone: "/assets/N7/iPhone 13 Pro.png",
        title: "Fully compliant with regulatory requirement",
        description:
          "The governance of risk management regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.",
        bullets: [
          "Pre-integrated Security System",
          "Fully Compliant With Regulatory Requirement",
          "Digitally Connected Core",
        ],
      },
      {
        phone: "/assets/N7/iPhone 13 Pro-1.png",
        title: "No legacy IT systems",
        description:
          "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
        bullets: [
          "Adaptive & Intelligent API monetization",
          "Ambient User Experience",
          "Cloud-native With lower TCO",
        ],
      },
      {
        phone: "/assets/N7/iPhone 13 Pro-2.png",
        title: "No traditional branches",
        description:
          "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimizing operational costs for a seamless branchless experience.",
        bullets: [
          "Branchless & Paperless Banking",
          "Digital Transformation Capability",
          "Optimized, Adaptable and Scalable",
        ],
      },
    ],
  },
} as const;

export const INSIGHTS_SECTION_DATA = {
  sectionTitle:
    "Get yourself up-to-speed on all the things happening in fintech",
  badgeLabel: "INSIGHTS",
  readMoreLabel: "READ MORE",
  readAllLabel: "READ ALL INSIGHTS",
  featured: {
    tag: "GETTING STARTED",
    title: "How to transition from a traditional to a digital bank",
    author: "David Grohl",
    date: "17/08/24",
    image: "/assets/images/inisght.png",
  },
  cards: [
    {
      id: "i2",
      tag: "GETTING STARTED",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
    },
    {
      id: "i3",
      tag: "GETTING STARTED",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
    },
  ],
} as const;

export const CASE_STUDIES_SECTION_DATA = {
  sectionTitle: "Our Case Studies",
  readMoreLabel: "READ MORE",
  viewAllLabel: "VIEW ALL",
  items: [
    {
      id: "c1",
      tag: "GETTING STARTED",
      brand: "Zoomerr",
      title: "How we help brand reach out to more people",
      image: "/assets/images/inisght.png",
      logo: "/assets/client/logo (3).png",
    },
    {
      id: "c2",
      tag: "GETTING STARTED",
      brand: "SmartFinder",
      title: "How we help brand reach out to more people",
      image: "/assets/images/inisght.png",
      logo: "/assets/client/logo (2).png",
    },
    {
      id: "c3",
      tag: "GETTING STARTED",
      brand: "ArtVenue",
      title: "How we help brand reach out to more people",
      image: "/assets/images/inisght.png",
      logo: "/assets/client/logo (4).png",
    },
  ],
} as const;

export const CONTACT_SECTION_DATA = {
  title: "Take the full advantage of going paper-less now.",
  description:
    "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations and reduce operational costs.",
} as const;

export const OFFICES = [
  { city: "London", address: "Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom." },
  { city: "Dubai", address: "Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates." },
  { city: "Pune", address: "Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India." },
 ] as const;

export const FOOTER_LINKS = {
  Solutions: [
    { label: "Core Banking CB7", href: "#cb7" },
    { label: "Digital Banking N7", href: "#n7" },
    { label: "Open Banking", href: "#solutions" },
    { label: "Loan Origination System", href: "#solutions" },
    { label: "Loan Management System", href: "#solutions" },
    { label: "Digital Transformation", href: "#solutions" },
  ],
  "N7 Banking": [
    { label: "About Us", href: "#about" },
    { label: "Solutions", href: "#solutions" },
    { label: "Contact", href: "#contact" },
    { label: "Careers", href: "#about" },
    { label: "Insights", href: "#insights" },
    { label: "Core Team", href: "#about" },
    { label: "Brand Center", href: "#about" },
  ],
  "Our Socials": [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
  ],
} as const;

export const FOOTER_SECTION_DATA = {
  brandLabel: "N7",
  copyright:
    "Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]",
} as const;
