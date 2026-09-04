// ---------- CONTENT DATA ----------

const PROFILE = {
  name: "Ishrar Islam",
  title: "Software Engineer — Full-Stack Developer",
  location: "Mirpur, Dhaka, Bangladesh",
  bio: "I'm a performance-driven software engineer and full-stack developer focused on building scalable enterprise architectures, robust RESTful APIs, and intelligent machine learning pipelines. Working across C#, ASP.NET Core, React, TypeScript, Python, and PyTorch, I turn complex domain logic into high-performance, production-ready systems.",
  bio2: "I'm a Computer Science and Engineering student at AIUB with a focus on clean system design, normalized relational architecture, and bridging modern web platforms with data-driven intelligence — the same instinct that carries into the research papers, small game engines, and side experiments below.",
  cv: "https://drive.google.com/file/d/1yPUFWU2S6BmMVdjOSqkpQu9mTj-Q9Sgj/view?usp=drivesdk",
  email: "ishrar.islam11@gmail.com",
  phone: "+8801784401836",
};

const SOCIALS = {
  github: "https://github.com/Ishrar436",
  linkedin: "https://www.linkedin.com/in/ishrar-islam-03bb273a7",
  discord: "https://discord.com/users/ishrarisl",
  facebook: "https://www.facebook.com/share/1ErAanK2UB/",
};

const SKILLS = [
  { group: "Programming Languages", items: ["C++", "C#", "Java", "Python", "TypeScript", "JavaScript", "PHP", "SQL", "HTML/CSS", "R"] },
  { group: "Frameworks & Web", items: ["React", "Node.js", "ASP.NET Core", "Django", "RESTful APIs", "MVC Architecture"] },
  { group: "Databases, Tools & Concepts", items: ["MySQL", "Git", "Database Normalization", "Relational Schema Design", "OOP"] },
  { group: "ML & Analytics", items: ["PyTorch", "OpenCV", "Deep Learning", "CNN", "Time-Series Forecasting", "Scikit-Learn"] },
];

const LANGUAGES = [
  { name: "Bengali — Native", level: 100 },
  { name: "English — Advanced", level: 88 },
];

const EDUCATION = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    major: "Major: Information Systems",
    institution: "American International University of Bangladesh",
    short: "AIUB",
    duration: "Sept 2022 — Present",
    score: "CGPA 3.92 / 4.00",
    link: "https://www.aiub.edu/",
    logo: "assets/images/institutions/aiub-logo.jpg",
  },
  {
    degree: "Higher Secondary Certificate",
    major: "Major: Science",
    institution: "Dhaka Commerce College",
    short: "DCC",
    duration: "2019 — 2021",
    score: "GPA 5.00 / 5.00",
    link: "https://www.dcc.edu.bd/",
    logo: "assets/images/institutions/dcc-logo.jpg",
  },
  {
    degree: "Secondary School Certificate",
    major: "Major: Science",
    institution: "Monipur High School and College",
    short: "Monipur",
    duration: "2009 — 2019",
    score: "GPA 4.67 / 5.00",
    link: "https://mubc.edu.bd/",
    logo: "assets/images/institutions/monipur-logo.jpg",
  },
];

// Categories, in the order they should appear as tabs
const CATEGORIES = [
  { key: "csharp", label: "C# Projects", icon: "fa-hashtag" },
  { key: "dotnet", label: ".NET & REST APIs", icon: "fa-server" },
  { key: "fullstack", label: "Full-Stack", icon: "fa-layer-group" },
  { key: "games", label: "Games", icon: "fa-gamepad" },
  { key: "ml", label: "ML & Vision", icon: "fa-brain" },
  { key: "others", label: "Others", icon: "fa-shapes" },
];

const PROJECTS = [
  // ---- C# Projects ----
  {
    cat: "csharp",
    name: "Tempest Car Wash",
    tech: ["C#", "OOP"],
    blurb: "A desktop management system for a car wash business — handling service bookings, staff scheduling, and billing behind a straightforward C# interface.",
    link: "https://github.com/Ishrar436/Tempest_Car_Wash-CSHARP",
    icon: "fa-car",
  },
  {
    cat: "csharp",
    name: "NightBite",
    tech: ["C#", "OOP"],
    blurb: "A food management application built to track menus, orders, and inventory for a small food business, with an emphasis on clean class design.",
    link: "https://github.com/Ishrar436/NightBite_CSHARP",
    icon: "fa-utensils",
  },
  {
    cat: "csharp",
    name: "C# Mini Games Collection",
    tech: ["C#"],
    blurb: "A bundle of small arcade-style games written in pure C#, used as a personal playground for game loops, collision logic, and state machines.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES",
    icon: "fa-dice",
  },
  {
    cat: "csharp",
    name: "E Pharmacy",
    tech: ["C#"],
    blurb: "An online pharmacy platform for browsing medicines, placing orders, and tracking prescriptions, built around a straightforward C# backend.",
    link: "https://github.com/Ishrar436/EPharma",
    image: "Epharma.png",
    icon: "fa-prescription-bottle-medical",
  },

  // ---- .NET & REST APIs ----
  {
    cat: "dotnet",
    name: "ZeroHunger",
    tech: [".NET", "REST API", "SQL"],
    blurb: "An NGO food distribution management platform that coordinates donors, volunteers, and distribution points through a REST API built on .NET.",
    link: "https://github.com/Ishrar436/ZeroHunger_NGO_Food_Distribution_Management_System",
    icon: "fa-hand-holding-heart",
  },
  {
    cat: "dotnet",
    name: "University Management System",
    tech: [".NET", "REST API", "SQL"],
    blurb: "A course and enrollment management system for universities, exposing student, faculty, and course data through a normalized relational backend.",
    link: "https://github.com/Ishrar436/University_Management_System",
    icon: "fa-graduation-cap",
  },
  {
    cat: "dotnet",
    name: "Blood Donation Management System",
    tech: [".NET", "SQL"],
    blurb: "A donor–recipient matching system that tracks blood availability, donor eligibility, and donation history across a relational database.",
    link: "https://github.com/Ishrar436/Blood_Donation_Management_System",
    icon: "fa-droplet",
  },
  {
    cat: "dotnet",
    name: "Restaurant Management System",
    tech: ["C#"],
    blurb: "An end-to-end restaurant operations tool covering table management, order tracking, and billing, structured around reusable C# classes.",
    link: "https://github.com/Ishrar436/Restaurent_Management_System",
    icon: "fa-store",
  },

  // ---- Full Stack ----
  {
    cat: "fullstack",
    name: "Pet Gallery",
    tech: ["PHP", "JavaScript", "HTML", "CSS"],
    blurb: "A pet shelter management site where listings, adoption requests, and shelter records are handled through a PHP backend with a browsable gallery UI.",
    link: "https://github.com/Ishrar436/Pet_Gallery",
    icon: "fa-paw",
  },
  {
    cat: "fullstack",
    name: "Health Care Web App",
    tech: ["TypeScript", "HTML", "CSS"],
    blurb: "A patient-facing healthcare interface for browsing services and managing appointments, built with a typed front end for reliability.",
    link: "https://github.com/Ishrar436/Health_Care_Web_Appp",
    icon: "fa-notes-medical",
  },
  {
    cat: "fullstack",
    name: "Valentine",
    tech: ["JavaScript", "HTML", "CSS"],
    blurb: "A small, animation-heavy interactive web page built as a lighthearted front-end experiment in motion and playful UI micro-interactions.",
    link: "https://github.com/Ishrar436/Valentine",
    icon: "fa-heart",
  },
  {
    cat: "fullstack",
    name: "CGPA Calculator",
    tech: ["JavaScript", "TypeScript", "HTML", "CSS"],
    blurb: "A lightweight academic tool that computes and projects CGPA from per-course grades, built to help students plan out their semesters.",
    link: "https://github.com/Ishrar436/CGPA_Calculator",
    icon: "fa-calculator",
  },
  {
    cat: "fullstack",
    name: "WBT Fall 2025-26",
    tech: ["PHP", "JavaScript", "HTML", "CSS"],
    blurb: "A set of small web pages built as coursework, exploring layout fundamentals, form handling, and light PHP scripting.",
    link: "https://github.com/Ishrar436/wbt-fall-2025-26",
    icon: "fa-code",
  },

  // ---- Games ----
  {
    cat: "games",
    name: "Guardian of Milkyway",
    tech: ["C++", "OpenGL"],
    blurb: "A space-themed arcade game rendered with raw OpenGL, built from scratch to explore 2D graphics pipelines and real-time input handling in C++.",
    link: "https://github.com/Ishrar436/Gurdian_Of_Milkiway",
    icon: "fa-meteor",
  },
  {
    cat: "games",
    name: "Aether Vanguard",
    tech: ["C++", "OpenGL"],
    blurb: "An action-arcade game built on OpenGL primitives, focused on sprite movement, collision detection, and simple particle-style effects.",
    link: "https://github.com/Ishrar436/Aether-Vanguard",
    icon: "fa-rocket",
  },
  {
    cat: "games",
    name: "Fappy Birds",
    tech: ["C#"],
    blurb: "A Flappy-Bird-style side-scroller written in C#, built to practice gravity simulation, procedural obstacles, and score tracking.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES/tree/main/FappyBirds",
    icon: "fa-dove",
  },
  {
    cat: "games",
    name: "Ping Pong",
    tech: ["C#"],
    blurb: "A classic two-paddle Pong clone, used to work through basic physics, collision response, and simple AI opponent behaviour.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES/tree/main/PingPong",
    icon: "fa-table-tennis-paddle-ball",
  },
  {
    cat: "games",
    name: "Snake Game",
    tech: ["C#"],
    blurb: "A grid-based Snake implementation with growing-body logic and self-collision detection, built as a data-structures exercise in disguise.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES/tree/main/SnakeGame",
    icon: "fa-worm",
  },
  {
    cat: "games",
    name: "Space Shoot",
    tech: ["C#"],
    blurb: "A top-down space shooter with wave-based enemy spawning and projectile collision, exploring simple game-state management in C#.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES/tree/main/SpaceShoot",
    icon: "fa-jet-fighter-up",
  },
  {
    cat: "games",
    name: "Trex Runner",
    tech: ["C#"],
    blurb: "A recreation of the offline-browser dinosaur runner, rebuilt in C# to practice endless-runner mechanics and obstacle timing.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES/tree/main/TrexRunner",
    icon: "fa-shoe-prints",
  },
  {
    cat: "games",
    name: "Zombie Shoot",
    tech: ["C#"],
    blurb: "A survival-style shooter with wave-based zombie spawns, built to explore enemy AI patterns and hit-detection in a C# game loop.",
    link: "https://github.com/Ishrar436/CSHARP_MINI_GAMES/tree/main/ZombieShoot",
    icon: "fa-crosshairs",
  },

  // ---- ML & Vision ----
  {
    cat: "ml",
    name: "Crop Price Prediction Model",
    tech: ["Python", "Jupyter"],
    blurb: "A regression-based model that forecasts crop prices from historical agricultural data, built to support planning decisions for farmers.",
    link: "https://github.com/Ishrar436/Crop-Prediction-Model",
    icon: "fa-seedling",
  },
  {
    cat: "ml",
    name: "Road Sign Detection (YOLO)",
    tech: ["Python", "CNN", "OpenCV"],
    blurb: "A YOLO-based computer vision pipeline trained to detect and classify road signs and small objects in real time from image and video input.",
    link: "https://github.com/Ishrar436/Road_Sign_detection_YOLO_Computer_Vision",
    icon: "fa-traffic-light",
  },
  {
    cat: "ml",
    name: "Paddy Disease Detection",
    tech: ["Python", "CNN", "OpenCV"],
    blurb: "A convolutional model that identifies disease patterns in paddy crop images, aimed at early detection to reduce agricultural yield loss.",
    link: "https://github.com/Ishrar436/CVPR",
    icon: "fa-leaf",
  },
  {
    cat: "ml",
    name: "NASA Weather Prediction",
    tech: ["Python", "API"],
    blurb: "A forecasting model built on NASA's open weather datasets, pulling live data through their public API to predict short-term conditions.",
    link: "https://github.com/Ishrar436/Nasa_Weather_prediction",
    icon: "fa-cloud-sun-rain",
  },
  {
    cat: "ml",
    name: "Multimodal Ensemble — Rice, Wheat, Maize",
    tech: ["Python", "Deep Learning"],
    blurb: "An ensemble of deep learning models combining multiple data sources to forecast rice, wheat, and maize prices with tighter error margins than a single model.",
    link: "https://github.com/Ishrar436/Multimodel_Ensembel_Rice-Wheat-maize_prediction",
    icon: "fa-wheat-awn",
  },
  {
    cat: "ml",
    name: "House Price Prediction",
    tech: ["R"],
    blurb: "A statistical model built in R that estimates house prices from structural and location features using classic regression techniques.",
    link: "https://github.com/Ishrar436/Data_Science_R",
    icon: "fa-house-chimney",
  },
  {
    cat: "ml",
    name: "Dengue Prediction Model",
    tech: ["Python", "ML"],
    blurb: "A predictive model that flags likely dengue red-zones for the upcoming week, using historical case data and environmental signals to support early public health response.",
    link: "https://github.com/Ishrar436/Dengu_prediction_model",
    image: "denu.jpg",
    icon: "fa-mosquito",
  },

  // ---- Others ----
  {
    cat: "others",
    name: "Apotex",
    tech: ["Java"],
    blurb: "A pharmacy management system built in Java to track medicine stock, sales, and expiry dates for a small pharmacy counter.",
    link: "https://github.com/Ishrar436/Apotex_JAVA",
    icon: "fa-pills",
  },
  {
    cat: "others",
    name: "Love Story Scenarios",
    tech: ["C++", "OpenGL"],
    blurb: "A sequence of hand-drawn computer-graphics scenes built with OpenGL primitives, used as a study in 2D shape composition and animation.",
    link: "https://github.com/Ishrar436/Computer-Graphics-Project",
    icon: "fa-shapes",
  },
  {
    cat: "others",
    name: "OpenGL Mini Projects",
    tech: ["C++", "OpenGL"],
    blurb: "A set of small OpenGL sketches — geometric scenes and transformations built while learning the fundamentals of computer graphics.",
    link: "https://github.com/Ishrar436/Opengl_mini_projects",
    icon: "fa-cube",
  },
];

const PUBLICATIONS = [
  {
    status: "published",
    statusLabel: "Published — IEEE",
    title: "An Ensemble Learning-Based Early-Warning System for Predicting Global Food Price Surges Using Multimodal Data",
    venue: "IEEE 3rd International Conference on Computing Applications and Systems · Paper ID 81",
  },
  {
    status: "review",
    statusLabel: "Under Review",
    title: "Attention Placement Matters: A CBAM-Augmented YOLO26s Ablation Study for Small Traffic Sign Detection on TT100K",
    venue: "Currently under peer review",
  },
  {
    status: "review",
    statusLabel: "Under Review",
    title: "Value-Aware and Cost-Sensitive Telecom Churn Prediction for Retention Prioritization",
    venue: "Currently under peer review",
  },
];
