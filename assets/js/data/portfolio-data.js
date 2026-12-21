/**
 * ============================================================================
 * PORTFOLIO-DATA.JS
 * Updated with Omnichannel CRM role, skills & latest LinkedIn profile details.
 * ============================================================================
 */
window.PortfolioData = {
  profile: {
    shortName: "Rizqi Maulana",
    fullName: "Muhammad Rizqi Maulana",
    role: "IT Support & Development · Omnichannel CRM · Web & Mobile Developer",
    statusText: "IT Support & Omnichannel CRM at TCID",
    avatar: "assets/images/profile/avatar.jpeg",
    about:
      "I work in IT Support & Development at Transcosmos Indonesia (TCID), handling an Omnichannel CRM platform integrated with Facebook, Instagram, Google Business, WhatsApp Business, and other channels. I hold a Bachelor of Applied Engineering (Diploma IV) in Software Engineering from Politeknik Negeri Indramayu, and also build web apps with PHP Laravel alongside mobile apps with Dart & Flutter. Adaptable working independently or in a team, I focus on keeping systems practical and dependable.",
    location: "Mampang Prapatan, South Jakarta",
    company: "Transcosmos Indonesia (TCID)",
    email: "akikimaul354@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/muhammad-rizqi-maulana-3a0942222/",
    stats: [
      { value: "3+ Yrs", label: "IT & Dev Experience" },
      { value: "5+", label: "Completed Projects" },
    ],
  },

  experiences: [
    {
      period: "February 2023 – Present",
      role: "IT Support & Development (Full-time)",
      company: "Transcosmos Indonesia (TCID)",
      location: "South Jakarta, Indonesia",
      description:
        "Manage and support an Omnichannel CRM application that centralizes customer communications across Facebook, Instagram, Google Business, WhatsApp Business, and other connected channels into one unified workflow. Handle daily operations, channel integrations, and technical troubleshooting to keep messaging reliable.",
    },
    {
      period: "October 2022 – January 2023",
      role: "Mobile Developer (Freelance)",
      company: "Indramayu Health Office (Dinas Kesehatan Indramayu)",
      location: "Indramayu, West Java (Remote)",
      description:
        "Designed and built cross-platform mobile applications using Flutter and Dart (including DigiPosyandu), covering REST API integration, state management, and interactive data visualization.",
    },
    {
      period: "July 2021 – December 2021",
      role: "Web Developer Intern & Web Design Mentor",
      company: "PT. Global Eushanosoft",
      location: "Bantul, Special Region of Yogyakarta",
      description:
        "Developed modules for a Hospital Management Information System (Medikasoft) using PHP Laravel and mentored trainees in user interface design and web programming.",
    },
    {
      period: "2016",
      role: "Industrial Internship — Web Developer",
      company: "PT. PLN APP Cirebon",
      location: "Cirebon, West Java",
      description:
        "Contributed to internal web application development and operational database structure management.",
    },
  ],

  education: [
    {
      period: "2018 – 2022",
      degree: "Diploma IV in Informatics Engineering (Bachelor of Applied Engineering)",
      major: "Software Engineering Study Program",
      institution: "Politeknik Negeri Indramayu",
    },
    {
      period: "2013 – 2016",
      degree: "Vocational High School (SMK)",
      major: "Software Engineering",
      institution: "SMK Negeri 1 Kota Cirebon",
    },
  ],

  certificates: [
    {
      year: "2020",
      title: "Competency Certification in Basic Application Programming",
      issuer: "Professional Certification Body (LSP)",
    },
    {
      year: "2019",
      title: "SKKNI-Based Competency Certification in Junior Programming",
      issuer: "National Professional Certification Agency (BNSP)",
    },
  ],

  skills: [
    {
      category: "Omnichannel CRM & Integration",
      items: [
        "CRM Omnichannel",
        "WhatsApp Business",
        "Facebook & Instagram",
        "Google Business",
        "Channel Integration",
        "Troubleshooting & Support",
      ],
    },
    {
      category: "Web & Full-Stack Development",
      items: ["Full-Stack Development", "PHP", "Laravel", "HTML5", "CSS3", "JavaScript", "REST API"],
    },
    {
      category: "Mobile Software Development",
      items: ["Dart", "Flutter", "Android Development", "Responsive Mobile UI", "Data Visualization"],
    },
    {
      category: "IT Support, Database & Tools",
      items: ["IT Support & Operations", "MySQL & PostgreSQL", "Database Design", "Git", "Clean Architecture"],
    },
  ],

  projects: [
    {
      id: "digiposyandu",
      title: "Digital Posyandu Information System (DigiPosyandu)",
      category: "Mobile App",
      client: "Bappeda Indramayu Regency / Health Office / Jatibarang Community Health Center",
      summary:
        "A Flutter-based mobile application assisting the Health Office and local health units (UPTD) in recording and monitoring stunting data across villages.",
      description:
        "DigiPosyandu digitizes village-level stunting recording and indicator monitoring (such as Sukalila Village, Jatibarang Health Center). Equipped with annual average percentage analytics charts to support data-driven decision-making.",
      techStack: ["Flutter", "Dart", "REST API", "Bar & Line Chart"],
      features: [
        "UPTD user authentication and staff account management",
        "Dynamic stunting monitoring filters by Village and Year",
        "Annual average comparison visualizations using Bar & Line Charts",
        "Health indicator tables for adolescent girls, prospective brides, and pregnant women",
      ],
      images: [
        {
          src: "assets/images/projects/digiposyandu-dashboard.png",
          caption: "Jatibarang Health Center UPTD Dashboard — Village & Year Filter",
        },
        {
          src: "assets/images/projects/digiposyandu-login.png",
          caption: "DigiPosyandu Application Login Screen",
        },
        {
          src: "assets/images/projects/digiposyandu-chart.png",
          caption: "Stunting Indicator Percentage Chart & Indicator List",
        },
      ],
    },
    {
      id: "sidiva-keperawatan",
      title: "SIDIVA Nursing (Diagnosis, Intervention & Evaluation)",
      category: "Mobile App",
      client: "Clinical Nursing Application (SDKI)",
      summary:
        "A mobile nursing diagnosis application based on the Indonesian Nursing Diagnosis Standards (SDKI) to help nurses diagnose patients accurately.",
      description:
        "SIDIVA Nursing streamlines clinical workflow by enabling nurses to match patient signs and symptoms against the Indonesian Nursing Diagnosis Standards (SDKI), complete with automatic diagnosis match percentage calculations.",
      techStack: ["Flutter", "Dart", "SDKI Standard", "Mobile UI/UX"],
      features: [
        "Search and multi-select interface for clinical signs and symptoms",
        "Automated nursing diagnosis match percentage calculation",
        "Prioritized diagnosis list (Acute Pain, Airway Clearance, Anxiety, etc.)",
        "Fast and intuitive mobile interface designed for clinical shifts",
      ],
      images: [
        {
          src: "assets/images/projects/sidiva-diagnosis.png",
          caption: "Symptom Selection Screen & Diagnosis Match Percentage",
        },
        {
          src: "assets/images/projects/sidiva-splash.jpg",
          caption: "SIDIVA Nursing Splash Screen",
        },
      ],
    },
    {
      id: "medikasoft",
      title: "Hospital Management Information System (Medikasoft)",
      category: "Web App",
      client: "PT. Global Eushanosoft",
      summary:
        "A web-based hospital operational management system covering Medical Records, Outpatient, Inpatient, Surgery, Billing, and BPJS modules.",
      description:
        "Medikasoft is an integrated Hospital Management Information System (SIMRS) built with PHP Laravel to manage medical service workflows, patient administration, accounting, and hospital reporting.",
      techStack: ["PHP", "Laravel", "MySQL", "Bootstrap"],
      features: [
        "Integrated service modules: Medical Records, Outpatient, Inpatient, & Surgery",
        "Billing, Accounting, Management Reports, and BPJS module integration",
        "Database configuration settings and multi-level user access control",
      ],
      images: [
        {
          src: "assets/images/projects/medikasoft-dashboard.png",
          caption: "Main Interface of Medikasoft Hospital Management Information System",
        },
      ],
    },
    {
      id: "outsourcing-osr",
      title: "Outsourcing Information System (OSR)",
      category: "Web App",
      client: "Indramayu Regency",
      summary:
        "A third-party workforce (outsourcing) platform connecting job seekers, outsourcing agencies, and client companies in Indramayu.",
      description:
        "A web-based platform facilitating the outsourcing workforce ecosystem in Indramayu Regency, featuring a public service information portal and a Super Admin dashboard for operational data management.",
      techStack: ["PHP", "Laravel", "MySQL", "Web Portal"],
      features: [
        "Third-party workforce service information portal and account registration",
        "Job search for candidates & service request submission for client companies",
        "Super Admin dashboard to manage Admins, Customers, Agencies, Service Types, & Areas",
      ],
      images: [
        {
          src: "assets/images/projects/osr-landing.png",
          caption: "Main Portal Landing Page for Outsourcing Workforce Services (OSR)",
        },
        {
          src: "assets/images/projects/osr-dashboard.png",
          caption: "Super Admin Dashboard for Account & Service Type Management",
        },
      ],
    },
    {
      id: "wisata-kuningan",
      title: "Kuningan Tourism Information System",
      category: "Web App",
      client: "Kuningan Regency Tourism",
      summary:
        "An online tourism ticket booking and venue rental web application for Kuningan Regency built with PHP Laravel.",
      description:
        "A digital reservation system for tourist destinations in Kuningan Regency that enables visitors to book tickets online, complete payments, and allows administrators to monitor transactions via an admin dashboard.",
      techStack: ["PHP", "Laravel", "MySQL", "Online Booking"],
      features: [
        "Public storefront for online ticket booking, destination gallery, and user accounts",
        "End-to-end ticket booking flow, payment confirmation, and e-ticket issuance",
        "Super Admin dashboard to manage Tourist Attractions, Venues, Facilities, & Payments",
      ],
      images: [
        {
          src: "assets/images/projects/wisata-kuningan-landing.png",
          caption: "Kuningan Tourism Online Ticket Booking Landing Page",
        },
        {
          src: "assets/images/projects/wisata-kuningan-dashboard.png",
          caption: "Kuningan Tourism Super Admin Dashboard",
        },
      ],
    },
  ],
};
