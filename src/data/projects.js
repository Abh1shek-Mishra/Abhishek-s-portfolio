// ============================================================
// PORTFOLIO PROJECT CONFIGURATION
// ============================================================
// Add a project = add an object to the projects array.
// Images: /public/projects/<image-name>
//
// Project Types:
// "web" | "automation" | "dashboard" | "analytics"
//
// Project Sources:
// "Professional" | "Freelance" | "Independent" | "Planned"
// ============================================================

export const CATEGORIES = [
  "Web Development",
  "Automation",
  "Dashboards & BI",
  "Data Analytics",
  "API Integration"
];


// ============================================================
// BASE PROJECT STRUCTURE
// ============================================================

const base = {
  image: "",
  gallery: [],
  liveUrl: "",
  githubUrl: "",

  overview: "",
  problem: "",
  clientRequirements: [],
  objective: "",

  contribution: [],
  implementation: [],

  features: [],
  plannedFeatures: [],

  challenges: [],
  outcome: [],
  learnings: [],

  dataSources: [],
  architecture: [],

  featured: false
};


// ============================================================
// PROJECTS
// ============================================================

export const projects = [

  // ==========================================================
  // 1. SALESFORCE CASE MANAGEMENT & PERFORMANCE DASHBOARD
  // ==========================================================

  {
    ...base,

    id: "salesforce-dashboard",
    slug: "salesforce-case-dashboard",

    title: "Salesforce Case Management & Performance Dashboard",

    description:
      "An operational analytics dashboard designed to centralize Salesforce case monitoring, evaluate agent productivity, track resolution performance, and provide management with actionable insights into customer support operations.",

    image: "/projects/case-automation/Case-automation.png",
    gallery: [
  "/projects/case-automation/case-automation-1.png",
  "/projects/case-automation/case-automation-2.png",
  "/projects/case-automation/case-automation-3.png",
],

    liveUrl: "https://caseautomation.netlify.app/overview",

    categories: [
      "Dashboards & BI",
      "API Integration",
      "Web Development"
    ],

    technologies: [
      "React",
      "JavaScript",
      "Salesforce REST API",
      "Google Apps Script",
      "Google Sheets",
      "Recharts",
      "Tailwind CSS",
      "Netlify"
    ],

    projectType: "dashboard",
    projectSource: "Professional",
    status: "Completed",
    featured: true,

    overview:
      "A centralized case management and performance monitoring platform designed to provide operational visibility into Salesforce customer support activities. The dashboard brings together case information, agent productivity metrics, resolution timelines, and case activity tracking through an interactive interface.",

    problem:
      "Monitoring Salesforce cases, evaluating agent productivity, and understanding resolution trends can become difficult when operational information is scattered across multiple records and reports. Management requires a consolidated view of case activity to identify performance trends, monitor workloads, and make informed operational decisions.",

    clientRequirements: [
      "Create a centralized dashboard for Salesforce case monitoring.",
      "Track daily case creation and closure trends.",
      "Monitor agent-wise productivity and performance.",
      "Analyze case resolution timelines.",
      "Identify and separately monitor reopened cases.",
      "Provide hourly productivity and activity reporting.",
      "Implement interactive date-based reporting filters.",
      "Allow management to access updated operational information."
    ],

    objective:
      "Develop an integrated operational dashboard that transforms Salesforce case information into meaningful performance metrics, improves visibility into support operations, and simplifies management-level monitoring and reporting.",

    contribution: [
      "Designed and developed the dashboard interface using React.",
      "Structured the dashboard into dedicated analytical and operational sections.",
      "Worked on Salesforce API integration requirements.",
      "Designed the Google Apps Script backend workflow for data retrieval and processing.",
      "Structured Google Sheets as the centralized data storage layer.",
      "Developed KPI cards, charts, tables, and interactive reporting components.",
      "Designed agent-wise performance and productivity reporting.",
      "Defined case tracking, resolution, and reopened-case monitoring requirements.",
      "Developed the dashboard's date filtering and reporting experience.",
      "Handled frontend deployment through Netlify."
    ],

    implementation: [
      "Identified operational reporting requirements and defined the key performance indicators.",
      "Designed the system architecture connecting Salesforce, Google Apps Script, and Google Sheets.",
      "Structured the frontend using React and JavaScript.",
      "Organized operational data into reporting-friendly structures.",
      "Developed interactive visualizations using Recharts.",
      "Created dedicated sections for overview, agent performance, hourly reports, and case analytics.",
      "Designed data refresh and synchronization workflows.",
      "Implemented the dashboard interface and deployed the frontend."
    ],

    features: [
      "Centralized Salesforce case overview",
      "Daily case creation and closure tracking",
      "Agent-wise performance monitoring",
      "Case resolution time analysis",
      "Reopened case identification and tracking",
      "Hourly productivity reporting",
      "Interactive date filters",
      "Case management interface",
      "Operational KPI visualizations"
    ],

    plannedFeatures: [
      "Advanced performance trend analysis",
      "Automated exception and inactivity alerts",
      "Advanced agent comparison reports",
      "Historical performance benchmarking",
      "Additional operational reporting capabilities"
    ],

    challenges: [
      "Data Consolidation: Structuring Salesforce case information into a centralized reporting format.",
      "Metric Definition: Establishing consistent definitions for case creation, closure, resolution, and reopened-case metrics.",
      "Performance Monitoring: Designing reporting structures that provide meaningful agent-level insights.",
      "Data Synchronization: Planning reliable data retrieval and synchronization between Salesforce and Google Sheets.",
      "Reporting Experience: Presenting complex operational information through an intuitive dashboard interface."
    ],

    outcome: [
      "Developed a centralized dashboard for operational case monitoring.",
      "Created a structured reporting experience for management.",
      "Established dedicated views for agent productivity and resolution analysis.",
      "Designed a scalable architecture using Salesforce API, Apps Script, and Google Sheets.",
      "Delivered a deployed dashboard interface for accessing operational reports."
    ],

    learnings: [
      "Salesforce REST API integration concepts",
      "Google Apps Script backend development",
      "Data structuring and synchronization",
      "Operational KPI design",
      "React dashboard development",
      "Business intelligence and data visualization",
      "System architecture and workflow planning"
    ],

    dataSources: [
      "Salesforce case records",
      "Salesforce case activity and Chatter information",
      "Salesforce email activity",
      "Google Sheets structured reporting data"
    ],

    architecture: [
      "Salesforce REST API",
      "Google Apps Script",
      "Google Sheets",
      "React Dashboard",
      "Recharts",
      "Netlify"
    ]
  },


  // ==========================================================
  // 2. SALESFORCE API TO GOOGLE SHEETS AUTOMATION
  // ==========================================================

  {
    ...base,

    id: "sf-sheets-automation",
    slug: "salesforce-api-to-google-sheets",

    title: "Salesforce API to Google Sheets Automation",

    description:
      "An automated data integration workflow built to extract Salesforce case information through REST APIs, process structured records, and synchronize operational data with Google Sheets for centralized storage and reporting.",

    image: "/projects/case-salesforce/case-salesforce.png",
    gallery: [],

    categories: [
      "Automation",
      "API Integration",
      "Data Analytics"
    ],

    technologies: [
      "Salesforce REST API",
      "Google Apps Script",
      "JavaScript",
      "Google Sheets",
      "JSON"
    ],

    projectType: "automation",
    projectSource: "Professional",
    status: "Completed",
    featured: true,

    overview:
      "A backend automation workflow designed to connect Salesforce with Google Sheets. The solution focuses on retrieving case information from Salesforce, processing API responses, and organizing records into a structured spreadsheet environment that can support downstream reporting and analysis.",

    problem:
      "Manually retrieving and organizing Salesforce case information can be time-consuming and difficult to maintain as operational data grows. A structured integration workflow is required to reduce repetitive data handling and make relevant information accessible for reporting.",

    clientRequirements: [
      "Retrieve case information directly from Salesforce.",
      "Automate data extraction through API integration.",
      "Store extracted information in Google Sheets.",
      "Maintain structured and organized records.",
      "Support recurring data synchronization.",
      "Prepare operational information for reporting and analysis."
    ],

    objective:
      "Build an automated Salesforce-to-Google-Sheets integration that reduces manual data handling, establishes a centralized data repository, and prepares operational information for further analysis.",

    contribution: [
      "Worked on Salesforce REST API integration.",
      "Developed Google Apps Script automation workflows.",
      "Implemented API request and response handling.",
      "Structured extracted Salesforce records into spreadsheet columns.",
      "Worked on data transformation and synchronization logic.",
      "Organized Google Sheets for structured data storage.",
      "Designed the workflow to support recurring data retrieval."
    ],

    implementation: [
      "Reviewed the Salesforce API documentation and available endpoints.",
      "Identified the required case fields and operational information.",
      "Established the connection between Salesforce API and Google Apps Script.",
      "Retrieved API responses in JSON format.",
      "Processed structured response data into spreadsheet-compatible records.",
      "Mapped Salesforce fields to Google Sheets columns.",
      "Designed synchronization workflows for maintaining updated records."
    ],

    features: [
      "Salesforce REST API integration",
      "Automated case data extraction",
      "JSON response processing",
      "Structured Google Sheets storage",
      "Field mapping and data organization",
      "Data synchronization workflow",
      "Reporting-ready data preparation"
    ],

    plannedFeatures: [
      "Automated scheduled synchronization",
      "Advanced duplicate detection",
      "Data validation and error logging",
      "Incremental data extraction",
      "Automated data quality monitoring",
      "Historical data archiving"
    ],

    challenges: [
      "API Integration: Understanding Salesforce authentication and REST API request structures.",
      "Data Mapping: Converting nested API responses into structured spreadsheet records.",
      "Data Consistency: Maintaining consistent field mapping between Salesforce and Google Sheets.",
      "Scalability: Designing spreadsheet structures that can accommodate increasing case volumes.",
      "Synchronization: Planning updates without unnecessarily duplicating existing records."
    ],

    outcome: [
      "Developed an integration workflow connecting Salesforce and Google Sheets.",
      "Established a structured approach to extracting operational case information.",
      "Reduced dependency on repetitive manual data organization.",
      "Created a foundation for centralized reporting and downstream analytics."
    ],

    learnings: [
      "REST API integration",
      "Salesforce API documentation",
      "Google Apps Script automation",
      "JSON data processing",
      "Spreadsheet-based data management",
      "Data transformation and field mapping",
      "Backend workflow development"
    ],

    dataSources: [
      "Salesforce REST API",
      "Salesforce case records",
      "Salesforce case-related fields",
      "Google Sheets"
    ],

    architecture: [
      "Salesforce REST API",
      "Google Apps Script",
      "JSON Processing",
      "Google Sheets"
    ]
  },


  // ==========================================================
  // 3. METABASE REFUND AUTOMATION
  // ==========================================================

  {
    ...base,

    id: "metabase-refund-automation",
    slug: "metabase-refund-automation",

    title: "Metabase Refund Reporting Automation",

    description:
      "A browser automation solution developed to streamline repetitive refund-related reporting workflows by automating Metabase interactions, processing input CSV files, and extracting relevant refund request records.",

    image: "/projects/case-power-query/case-power-query.png",
    gallery: [],

    categories: [
      "Automation",
      "Data Analytics"
    ],

    technologies: [
      "Python",
      "Playwright",
      "Pandas",
      "Metabase",
      "CSV",
      "Chrome Automation"
    ],

    projectType: "automation",
    projectSource: "Professional",
    status: "Completed",
    featured: true,

    overview:
      "An automated reporting workflow designed to simplify refund-related data extraction from Metabase. The solution combines browser automation and CSV processing to identify relevant refund requests and streamline repetitive reporting activities.",

    problem:
      "Repeatedly accessing reporting dashboards, applying filters, and extracting refund-related records creates unnecessary manual effort. Processing large input files manually also increases the possibility of inconsistencies and delays.",

    clientRequirements: [
      "Automate repetitive Metabase reporting activities.",
      "Identify refund-related records from input data.",
      "Filter records based on relevant case information.",
      "Simplify the refund reporting workflow.",
      "Reduce repetitive browser interactions.",
      "Improve consistency in data extraction."
    ],

    objective:
      "Develop a Python-based browser automation workflow that simplifies refund reporting, processes input CSV data, and reduces repetitive manual interactions with Metabase.",

    contribution: [
      "Designed and developed the automation workflow using Python.",
      "Implemented browser automation using Playwright.",
      "Automated navigation and interactions with Metabase.",
      "Developed CSV input processing using Pandas.",
      "Implemented filtering for Refund Request case records.",
      "Organized the extraction workflow around reporting requirements.",
      "Worked on browser session management and automation reliability."
    ],

    implementation: [
      "Reviewed the existing refund reporting workflow.",
      "Structured the input CSV processing logic.",
      "Used Pandas to read and filter relevant records.",
      "Identified records belonging to the Refund Request category.",
      "Configured Playwright for browser-based Metabase interaction.",
      "Automated navigation to the relevant reporting question.",
      "Implemented the required reporting workflow and data extraction steps.",
      "Validated the automation against the expected reporting requirements."
    ],

    features: [
      "Browser-based automation",
      "Metabase dashboard interaction",
      "Automated reporting navigation",
      "CSV file processing",
      "Refund Request filtering",
      "Pandas-based data manipulation",
      "Reduced repetitive manual operations"
    ],

    plannedFeatures: [
      "Automated scheduled execution",
      "Detailed execution logs",
      "Failure notifications",
      "Automated output validation",
      "Enhanced exception handling",
      "Additional refund-related reporting workflows"
    ],

    challenges: [
      "Browser Automation: Managing browser interactions reliably through Playwright.",
      "Data Filtering: Identifying the relevant refund records from input CSV files.",
      "Session Management: Maintaining a consistent browser session for reporting operations.",
      "Workflow Reliability: Structuring automation steps to reduce interruptions during execution.",
      "Repetitive Operations: Converting a manual reporting process into a repeatable automated workflow."
    ],

    outcome: [
      "Developed a browser automation solution for refund reporting.",
      "Simplified repetitive Metabase interactions.",
      "Established a structured CSV filtering workflow.",
      "Reduced manual effort involved in identifying relevant refund records.",
      "Created a reusable automation approach for reporting activities."
    ],

    learnings: [
      "Python automation",
      "Playwright browser automation",
      "Pandas data processing",
      "CSV manipulation",
      "Browser session management",
      "Workflow automation",
      "Exception handling and debugging"
    ],

    dataSources: [
      "Input CSV files",
      "Refund Request case records",
      "Metabase reporting dashboard"
    ],

    architecture: [
      "Input CSV",
      "Python",
      "Pandas",
      "Playwright",
      "Metabase",
      "Filtered Reporting Data"
    ]
  },


  // ==========================================================
  // 4. PLANTERRIO DESIGN STUDIO
  // ==========================================================

  {
    ...base,

    id: "Planterrio",
    slug: "freelance-website-1",

    title: "Planterrio Design Studio",

    client: "Planterrio Design Studio",

    description:
      "An end-to-end business website developed for Planterrio Design Studio, a Bengaluru-based landscaping company. The platform showcases completed landscaping projects, communicates the company's services, and enables prospective clients to submit project and pricing inquiries through an integrated contact form.",

    image: "/projects/Planterrio/planterrio.png",

    gallery: [
    "/projects/Planterrio/planterrio-1.png",
    "/projects/Planterrio/planterrio-2.png",
    "/projects/Planterrio/planterrio-3.png",
  ],

    liveUrl: "https://www.planterrio.com/",

    categories: [
      "Web Development"
    ],

    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Google Sheets"
    ],

    projectType: "web",
    projectSource: "Freelance",
    status: "Completed",

    overview:
      "A complete business website developed to establish Planterrio Design Studio's digital presence. The platform acts as a digital portfolio where visitors can explore completed landscaping projects, understand the company's services, and connect with the business through a dedicated inquiry form.",

    problem:
      "The business needed a professional online platform to showcase its landscaping work and provide potential customers with a convenient way to explore its services and enquire about project requirements and pricing.",

    clientRequirements: [
      "Develop a professional website for the landscaping business.",
      "Showcase completed landscaping projects.",
      "Present company services and capabilities.",
      "Create an engaging visual portfolio.",
      "Provide a dedicated client inquiry form.",
      "Enable prospective customers to submit pricing-related questions.",
      "Forward submitted inquiries directly to the company's email."
    ],

    objective:
      "Build a responsive and visually engaging website that strengthens the company's online presence, highlights its completed work, and establishes a direct communication channel with prospective customers.",

    contribution: [
      "Handled the complete website development lifecycle from planning to deployment.",
      "Designed the website structure and user interface.",
      "Developed responsive website pages and reusable components.",
      "Created project showcase sections for completed landscaping work.",
      "Structured service and business information sections.",
      "Developed the client inquiry form.",
      "Implemented the inquiry submission workflow.",
      "Configured the form-to-email communication process.",
      "Handled website testing and deployment."
    ],

    implementation: [
      "Gathered the business requirements and identified the website objectives.",
      "Planned the website structure and content hierarchy.",
      "Designed a visual experience aligned with the landscaping industry.",
      "Developed the interface using React and Tailwind CSS.",
      "Implemented project showcase and service sections.",
      "Created a responsive inquiry form.",
      "Integrated the form submission workflow with email communication.",
      "Tested the website across different screen sizes.",
      "Completed deployment and final functionality checks."
    ],

    features: [
      "Landscaping project portfolio",
      "Completed project showcase",
      "Company and service information",
      "Client inquiry form",
      "Pricing inquiry functionality",
      "Email-based inquiry notifications",
      "Responsive website layout",
      "User-friendly navigation"
    ],

    plannedFeatures: [
      "Dedicated project detail pages",
      "Project categorization and filtering",
      "Customer testimonials",
      "Advanced lead management",
      "Search engine optimization enhancements",
      "Additional inquiry tracking capabilities"
    ],

    challenges: [
      "Project Presentation: Organizing landscaping projects into an engaging visual portfolio.",
      "Lead Generation: Creating a simple inquiry process for prospective customers.",
      "Communication Workflow: Connecting customer form submissions with the company's email.",
      "Responsive Design: Maintaining a consistent browsing experience across devices."
    ],

    outcome: [
      "Delivered a complete business website for a landscaping company.",
      "Established a centralized digital portfolio for completed projects.",
      "Created a direct inquiry channel for potential customers.",
      "Improved the accessibility of company services and project information.",
      "Delivered the complete website from initial planning to deployment."
    ],

    learnings: [
      "End-to-end freelance website development",
      "Client requirement gathering",
      "React development",
      "Tailwind CSS",
      "Responsive web design",
      "Form integration and email workflows",
      "Website deployment and maintenance"
    ],

    dataSources: [
      "Company-provided project images",
      "Landscaping project information",
      "Company service and business information",
      "Customer inquiries submitted through the website"
    ],

    architecture: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Inquiry Form",
      "Email Integration",
      "Website Deployment"
    ]
  },


  // ==========================================================
  // 5. ELYSIAN BEAUTY
  // ==========================================================

  {
    ...base,

    id: "freelance-website-2",
    slug: "freelance-website-2",

    title: "Elysian Beauty",

    client: "Elysian Beauty",

    description:
      "An end-to-end website developed for Elysian Beauty, a cosmetics brand. The website focuses on establishing a professional digital presence, presenting the brand identity, and creating an engaging browsing experience aligned with the beauty and cosmetics industry.",

    image: "/projects/Elysian/elysian.png",
    gallery: [
      "/projects/Elysian/elysian-1.png",
      "/projects/Elysian/elysian-2.png",
      "/projects/Elysian/elysian-3.png",
    ],


    liveUrl: "https://elysianbeauty.co.in/home",

    categories: [
      "Web Development"
    ],

    technologies: [
      "React",
      "Tailwind CSS",
      "Angular"
    ],

    projectType: "web",
    projectSource: "Freelance",
    status: "Completed",

    overview:
      "A complete website developed for Elysian Beauty to represent its cosmetics brand through a dedicated digital platform. The project focuses on visual presentation, brand communication, content organization, and creating a user-friendly website experience.",

    problem:
      "The brand required a dedicated digital platform to communicate its identity and present its cosmetics-related offerings through a professional and visually consistent online experience.",

    clientRequirements: [
      "Develop a dedicated website for the cosmetics brand.",
      "Establish a professional online brand presence.",
      "Create a visually appealing website design.",
      "Present brand information and offerings.",
      "Maintain consistency with the beauty and cosmetics industry.",
      "Provide an accessible browsing experience across devices."
    ],

    objective:
      "Develop a complete brand-oriented website that strengthens Elysian Beauty's digital identity, presents its offerings effectively, and provides visitors with a smooth and engaging browsing experience.",

    contribution: [
      "Managed the complete website development lifecycle.",
      "Planned the website structure and content organization.",
      "Designed the user interface and visual presentation.",
      "Developed website pages and interactive sections.",
      "Structured brand and product-related content.",
      "Implemented responsive layouts.",
      "Focused on navigation and user experience.",
      "Conducted website testing and managed deployment."
    ],

    implementation: [
      "Reviewed the brand requirements and website objectives.",
      "Planned the website structure and navigation flow.",
      "Established a visual direction aligned with the cosmetics industry.",
      "Developed website layouts and reusable components.",
      "Organized brand information and content sections.",
      "Implemented responsive design principles.",
      "Tested website functionality and device compatibility.",
      "Completed final implementation and deployment."
    ],

    features: [
      "Brand-focused website design",
      "Cosmetics brand presentation",
      "Organized content sections",
      "Responsive website layouts",
      "User-friendly navigation",
      "Consistent visual presentation"
    ],

    plannedFeatures: [
      "Online product catalogue",
      "E-commerce functionality",
      "Secure shopping cart and checkout",
      "Customer registration and accounts",
      "Product reviews and ratings",
      "Product search and category filters",
      "Order tracking",
      "Beauty tips and editorial content"
    ],

    challenges: [
      "Brand Representation: Creating a visual experience that aligns with the cosmetics and beauty industry.",
      "Content Organization: Structuring website information for easy navigation.",
      "Visual Consistency: Maintaining a cohesive design language across website sections.",
      "Responsive Experience: Ensuring the website adapts to different screen sizes."
    ],

    outcome: [
      "Delivered a complete website for a cosmetics brand.",
      "Established a dedicated digital platform for brand representation.",
      "Created an organized and accessible browsing experience.",
      "Completed the website development process from planning to deployment."
    ],

    learnings: [
      "End-to-end freelance web development",
      "Brand-oriented interface design",
      "Responsive website development",
      "Frontend architecture",
      "Content organization",
      "Website testing and deployment",
      "Client requirement management"
    ],

    dataSources: [
      "Brand-provided information",
      "Cosmetics and product-related content",
      "Brand visual assets",
      "Website content and imagery"
    ],

    architecture: [
      "Frontend Development",
      "React",
      "Tailwind CSS",
      "Angular",
      "Responsive UI",
      "Website Deployment"
    ]
  },


  // ==========================================================
  // 6. CAN OF JUICE
  // ==========================================================

  {
    ...base,

    id: "freelance-website-3",
    slug: "freelance-website-3",

    title: "Can of Juice",

    client: "Can of Juice",

    description:
      "An end-to-end website developed for Can of Juice, a creative branding studio specializing in signage systems and execution. The platform establishes the studio's digital presence, communicates its creative capabilities, and provides a structured showcase of its branding and visual communication work.",

    image: "/projects/canofjuice/canofjuice.png",

gallery: [
  "/projects/canofjuice/canofjuice-1.png",
  "/projects/canofjuice/canofjuice-2.png",
  "/projects/canofjuice/canofjuice-3.png",
],

    liveUrl: "https://canofjuice.com/",

    categories: [
      "Web Development"
    ],

    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript"
    ],

    projectType: "web",
    projectSource: "Freelance",
    status: "Completed",

    overview:
      "A complete business website developed for Can of Juice, a branding studio working across signage systems and execution. The website acts as a digital representation of the studio, highlighting its creative capabilities, service offerings, and approach to branding and visual communication.",

    problem:
      "The branding studio required a professional digital platform to communicate its services, showcase its creative work, and establish a recognizable online presence that reflects its identity and capabilities.",

    clientRequirements: [
      "Develop a professional website for the branding studio.",
      "Establish a distinctive digital brand presence.",
      "Communicate branding and signage-related services.",
      "Showcase creative projects and execution capabilities.",
      "Create a visually engaging website experience.",
      "Organize information for easy navigation."
    ],

    objective:
      "Create a visually engaging and professionally structured website that communicates the studio's branding expertise, showcases its work, and strengthens its digital presence among prospective clients.",

    contribution: [
      "Managed the complete website development lifecycle.",
      "Planned the website structure and content hierarchy.",
      "Designed the user interface around the studio's creative identity.",
      "Developed responsive website pages and components.",
      "Structured service and project presentation sections.",
      "Focused on visual storytelling and content presentation.",
      "Implemented website interactions and navigation.",
      "Handled testing and final deployment."
    ],

    implementation: [
      "Reviewed the studio's business model and branding requirements.",
      "Planned the website structure around its services and capabilities.",
      "Established a visual direction aligned with branding and signage design.",
      "Developed the frontend using React and Tailwind CSS.",
      "Organized content and project presentation sections.",
      "Implemented responsive layouts and navigation.",
      "Tested the website across different devices.",
      "Completed the final website implementation and deployment."
    ],

    features: [
      "Creative branding studio presentation",
      "Signage systems and services showcase",
      "Visual project presentation",
      "Brand-focused website design",
      "Responsive page layouts",
      "Structured website navigation"
    ],

    plannedFeatures: [
      "Detailed project case studies",
      "Categorized branding portfolio",
      "Dedicated signage service pages",
      "Client testimonials",
      "Project inquiry functionality",
      "Branding insights and blog section"
    ],

    challenges: [
      "Creative Representation: Developing a website experience that reflects the studio's branding identity.",
      "Visual Storytelling: Structuring content to communicate creative work effectively.",
      "Service Presentation: Organizing branding and signage capabilities into accessible website sections.",
      "Design Consistency: Maintaining a cohesive visual language throughout the website.",
      "Responsive Development: Ensuring a consistent experience across different devices."
    ],

    outcome: [
      "Delivered a complete website for a creative branding studio.",
      "Established a dedicated digital platform for presenting its capabilities.",
      "Created a structured environment for showcasing branding and signage work.",
      "Completed the project from initial planning through development and deployment."
    ],

    learnings: [
      "End-to-end freelance website development",
      "Creative business website design",
      "Visual storytelling",
      "Brand identity representation",
      "React and Tailwind CSS",
      "Responsive frontend development",
      "Website deployment and testing"
    ],

    dataSources: [
      "Studio-provided branding information",
      "Signage and branding service information",
      "Project images and creative assets",
      "Business and company content"
    ],

    architecture: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Responsive Frontend",
      "Website Deployment"
    ]
  },

  {
  ...base,

  id: "NisargMitra",
  slug: "nisarg-mitra-ecommerce",

  title: "Nisarg Mitra – E-commerce Platform",

  client: "Nisarg Mitra",

  description:
    "An end-to-end e-commerce website developed for Nisarg Mitra, featuring product discovery, user authentication, shopping cart management, checkout functionality, payment integration, and order management. The platform provides customers with a complete online shopping experience while offering administrative capabilities for managing the store.",

  image: "/projects/nisarg/nisarg.png",
  gallery: [],

  liveUrl: "",
  githubUrl: "",

  categories: [
    "Web Development",
    "E-commerce"
  ],

  technologies: [
    "Python",
    "Django",
    "HTML",
    "CSS",
    "JavaScript"
  ],

  projectType: "web",
  projectSource: "Freelance",
  status: "Completed",

  overview:
    "A complete e-commerce solution developed for Nisarg Mitra to establish its online shopping platform. The website enables customers to browse products, create accounts, add items to their shopping carts, manage quantities, proceed through checkout, and complete purchases. It also includes administrative functionality for managing products and monitoring orders.",

  problem:
    "The client required a dedicated online shopping platform where customers could explore products and purchase them through a structured digital shopping experience. The platform needed essential e-commerce functionality, including customer accounts, product management, cart operations, checkout, payment processing, and order management.",

  clientRequirements: [
    "Develop a complete e-commerce website from scratch.",
    "Create an attractive and user-friendly storefront.",
    "Display products with relevant descriptions and pricing.",
    "Implement customer registration and login functionality.",
    "Provide add-to-cart functionality.",
    "Allow customers to increase or decrease product quantities.",
    "Calculate cart totals and order summaries.",
    "Develop a structured checkout process.",
    "Integrate online payment functionality.",
    "Enable customers to place and manage orders.",
    "Provide administrative functionality for product and order management.",
    "Ensure the website works across desktop and mobile devices."
  ],

  objective:
    "Develop a complete and responsive e-commerce platform that simplifies online shopping, provides a smooth purchasing journey, and enables the business to manage its products and customer orders through a centralized system.",

  contribution: [
    "Handled the end-to-end website development process.",
    "Developed the application using Django.",
    "Created the website structure and user interface.",
    "Implemented user registration and authentication.",
    "Developed product listing and product detail functionality.",
    "Implemented shopping cart functionality.",
    "Added cart quantity management.",
    "Developed checkout and order summary functionality.",
    "Worked on payment integration.",
    "Implemented order-related functionality.",
    "Developed administrative capabilities for managing products and orders.",
    "Handled responsive design, testing, and deployment preparation."
  ],

  implementation: [
    "Gathered client requirements and identified the essential e-commerce workflows.",
    "Planned the website architecture and application structure.",
    "Designed the storefront and product browsing experience.",
    "Developed the backend using Python and Django.",
    "Implemented customer authentication and account functionality.",
    "Created product listing and product detail pages.",
    "Developed cart operations, including adding products and updating quantities.",
    "Implemented cart calculations and order summaries.",
    "Created the checkout workflow.",
    "Worked on integrating online payment functionality.",
    "Developed order management and administrative functionality.",
    "Tested the major shopping workflows and user interactions.",
    "Worked on responsive layouts and overall application functionality."
  ],

  features: [
    "E-commerce storefront",
    "Product listing and product details",
    "Customer registration and login",
    "User authentication",
    "Add-to-cart functionality",
    "Cart quantity management",
    "Remove-from-cart functionality",
    "Dynamic cart calculations",
    "Order summary",
    "Checkout workflow",
    "Online payment integration",
    "Order placement",
    "Order management",
    "Product management",
    "Administrative dashboard",
    "Responsive user interface"
  ],

  plannedFeatures: [
    "Advanced product search and filtering",
    "Wishlist functionality",
    "Customer product reviews and ratings",
    "Order tracking enhancements",
    "Automated order confirmation notifications",
    "Discount codes and promotional offers",
    "Advanced sales and order analytics"
  ],

  challenges: [
    "Shopping Cart Management: Maintaining accurate product quantities and cart totals throughout the shopping process.",
    "Authentication: Developing a structured customer registration and login system.",
    "Checkout Workflow: Connecting cart information, customer details, and order summaries into a consistent purchasing process.",
    "Payment Integration: Incorporating online payment functionality into the checkout experience.",
    "Administrative Management: Providing functionality to manage products and customer orders.",
    "Responsive Experience: Maintaining usability across different screen sizes."
  ],

  outcome: [
    "Developed a complete e-commerce website for the client.",
    "Delivered an integrated product browsing and shopping cart experience.",
    "Implemented customer authentication and account functionality.",
    "Developed checkout and order management workflows.",
    "Worked on online payment integration.",
    "Created administrative functionality for managing the store.",
    "Completed the project through an end-to-end development process."
  ],

  learnings: [
    "End-to-end e-commerce development",
    "Client requirement gathering",
    "Python and Django development",
    "Backend application development",
    "Database-driven application design",
    "User authentication and authorization",
    "Shopping cart and checkout workflows",
    "Payment integration concepts",
    "Order and product management",
    "Responsive web development",
    "Application testing and deployment"
  ],

  dataSources: [
    "Product information",
    "Product pricing and inventory information",
    "Customer account information",
    "Shopping cart data",
    "Customer order information",
    "Payment transaction information"
  ],

  architecture: [
    "Frontend Interface",
    "Python",
    "Django",
    "Database",
    "User Authentication",
    "Shopping Cart",
    "Checkout Workflow",
    "Payment Integration",
    "Order Management",
    "Administrative Dashboard"
  ]
},

{
  ...base,

  id: "TinyTreasure",
  slug: "tiny-treasure-ecommerce",

  title: "Tiny Treasure – E-commerce Website",

  client: "Tiny Treasure",

  description:
    "An end-to-end e-commerce website developed for Tiny Treasure, featuring product browsing, customer accounts, shopping cart functionality, checkout, payment integration, and order management. The platform provides customers with a convenient online shopping experience through a responsive and user-friendly interface.",

  image: "/projects/tiny-treasure/tiny-treasure.png",
  gallery: [],

  liveUrl: "",
  githubUrl: "",

  categories: [
    "Web Development",
    "E-commerce"
  ],

  technologies: [],

  projectType: "web",
  projectSource: "Freelance",
  status: "Completed",

  overview:
    "A complete e-commerce website developed for Tiny Treasure to establish its online shopping presence. The platform is designed to support the complete customer purchasing journey, from browsing available products and adding items to the shopping cart to completing checkout and placing orders.",

  problem:
    "The client required an online shopping platform that could showcase products and allow customers to purchase them conveniently. The website needed essential e-commerce capabilities, including product browsing, customer authentication, shopping cart management, checkout, payment processing, and order handling.",

  clientRequirements: [
    "Develop a complete e-commerce website from scratch.",
    "Create a visually appealing online storefront.",
    "Display products with images, descriptions, and pricing.",
    "Provide product browsing and detail pages.",
    "Implement customer registration and login.",
    "Develop add-to-cart functionality.",
    "Allow customers to update product quantities and remove items.",
    "Display cart totals and order summaries.",
    "Create a structured checkout process.",
    "Integrate online payment functionality.",
    "Enable customers to place orders.",
    "Provide order management capabilities.",
    "Ensure a responsive experience across devices."
  ],

  objective:
    "Build a complete online shopping platform that enables customers to explore products, manage their shopping carts, and complete purchases through a smooth checkout experience while providing the business with the essential functionality required to operate an e-commerce website.",

  contribution: [
    "Handled the end-to-end website development process.",
    "Worked on the overall website structure and interface.",
    "Developed the online storefront and product presentation.",
    "Implemented product browsing functionality.",
    "Developed customer account and authentication functionality.",
    "Implemented add-to-cart and cart management features.",
    "Worked on product quantity updates and cart calculations.",
    "Developed the checkout and order summary experience.",
    "Worked on payment integration.",
    "Implemented order-related functionality.",
    "Worked on responsive website layouts.",
    "Handled application testing and development improvements."
  ],

  implementation: [
    "Identified the client's business requirements and website objectives.",
    "Planned the e-commerce website structure and customer journey.",
    "Designed the storefront and product browsing experience.",
    "Developed the product listing and product detail sections.",
    "Implemented customer registration and login functionality.",
    "Developed shopping cart operations.",
    "Added functionality to update product quantities and remove cart items.",
    "Implemented cart totals and order summary calculations.",
    "Developed the checkout workflow.",
    "Worked on integrating online payment functionality.",
    "Implemented order placement and related order workflows.",
    "Tested the primary e-commerce user journeys.",
    "Optimized the website layout for different screen sizes."
  ],

  features: [
    "Online product storefront",
    "Product listing pages",
    "Product detail pages",
    "Product images and descriptions",
    "Customer registration and login",
    "User authentication",
    "Add-to-cart functionality",
    "Shopping cart management",
    "Product quantity updates",
    "Remove-from-cart functionality",
    "Dynamic cart totals",
    "Order summary",
    "Checkout functionality",
    "Online payment integration",
    "Order placement",
    "Order management",
    "Responsive website design",
    "User-friendly navigation"
  ],

  plannedFeatures: [
    "Advanced product search",
    "Product category filtering",
    "Wishlist functionality",
    "Customer reviews and ratings",
    "Order tracking",
    "Automated order notifications",
    "Discount codes and promotional campaigns",
    "Customer purchase history",
    "Advanced sales reporting"
  ],

  challenges: [
    "Product Presentation: Creating an organized and engaging shopping experience for customers.",
    "Cart Functionality: Managing product quantities, cart updates, and accurate order totals.",
    "Customer Experience: Structuring a smooth journey from product discovery to checkout.",
    "Payment Integration: Incorporating payment functionality into the purchasing workflow.",
    "Order Management: Connecting customer purchases with the relevant order information.",
    "Responsive Design: Ensuring the website remains accessible and usable across devices."
  ],

  outcome: [
    "Developed an end-to-end e-commerce website for Tiny Treasure.",
    "Created a structured online storefront for product discovery.",
    "Implemented essential shopping cart functionality.",
    "Developed the checkout and order summary experience.",
    "Worked on online payment integration.",
    "Delivered a responsive online shopping experience.",
    "Completed the website development process based on the client's requirements."
  ],

  learnings: [
    "End-to-end e-commerce website development",
    "Client requirement analysis",
    "Frontend development",
    "Backend application workflows",
    "User authentication",
    "Product and catalog management",
    "Shopping cart implementation",
    "Checkout and payment workflows",
    "Order management",
    "Responsive web design",
    "Website testing and deployment"
  ],

  dataSources: [
    "Product catalog information",
    "Product images and descriptions",
    "Product pricing information",
    "Customer account information",
    "Shopping cart data",
    "Customer order information",
    "Payment transaction information"
  ],

  architecture: [
    "Frontend Interface",
    "Backend Application",
    "Database",
    "User Authentication",
    "Product Management",
    "Shopping Cart",
    "Checkout Workflow",
    "Payment Integration",
    "Order Management",
    "Website Deployment"
  ]
},

 // ==========================================================
  // 7. BUSINESS PERFORMANCE & SALES ANALYTICS
  // ==========================================================

  {
    ...base,

    id: "sales-analytics",
    slug: "business-performance-sales-analytics",

    title: "Business Performance & Sales Analytics",

    description:
      "A planned business intelligence project focused on analyzing sales performance, identifying revenue trends, and transforming business data into meaningful insights through interactive reporting and visualization.",

    categories: [
      "Data Analytics",
      "Dashboards & BI"
    ],

    technologies: [
      "SQL",
      "Microsoft Excel",
      "Power BI",
      "DAX",
      "Power Query"
    ],

    projectType: "analytics",
    projectSource: "Planned",
    status: "Planned",

    overview:
      "A planned analytics solution intended to provide a consolidated view of business and sales performance. The project will focus on exploring sales trends, evaluating revenue performance, identifying high-performing products, and supporting data-driven business decisions.",

    problem:
      "Business performance data often contains valuable insights that are difficult to identify through raw spreadsheets and disconnected reports. A structured analytics solution can help transform transactional data into meaningful business intelligence.",

    clientRequirements: [
      "Analyze overall sales performance.",
      "Monitor revenue trends over time.",
      "Identify top-performing products and categories.",
      "Evaluate regional and customer-level performance.",
      "Create interactive business performance reports."
    ],

    objective:
      "Develop an interactive business intelligence dashboard that transforms raw sales data into actionable insights and provides a comprehensive view of business performance.",

    contribution: [
      "Project planning and analytical requirement definition.",
      "Identification of relevant business performance KPIs.",
      "Planned data preparation and transformation workflows.",
      "Planned SQL-based data analysis.",
      "Planned interactive dashboard development using Power BI."
    ],

    implementation: [
      "Identify and prepare a suitable sales dataset.",
      "Perform data cleaning and validation.",
      "Explore sales trends using SQL.",
      "Transform and prepare data using Power Query.",
      "Develop analytical measures using DAX.",
      "Create interactive Power BI reports.",
      "Evaluate sales performance across different business dimensions."
    ],

    features: [],

    plannedFeatures: [
      "Total revenue and sales KPIs",
      "Monthly and yearly sales trends",
      "Product and category performance",
      "Regional sales analysis",
      "Customer segmentation",
      "Profitability analysis",
      "Interactive date filters",
      "Dynamic business performance reports"
    ],

    challenges: [],

    outcome: [],

    learnings: [
      "Business KPI identification",
      "SQL-based data analysis",
      "Excel data preparation",
      "Power Query transformations",
      "DAX calculations",
      "Business intelligence reporting",
      "Data visualization and storytelling"
    ],

    dataSources: [
      "Planned transactional sales dataset",
      "Product and category information",
      "Customer information",
      "Regional sales records"
    ],

    architecture: [
      "Sales Dataset",
      "SQL",
      "Microsoft Excel",
      "Power Query",
      "Power BI",
      "Interactive Dashboard"
    ]
  },

];