import {
  BarChart3,
  LayoutDashboard,
  Workflow,
  Plug,
  Globe,
  FileSpreadsheet,
  Database,
  Code2,
  ShoppingCart,
  BriefcaseBusiness,
  Search,
  Settings,
} from 'lucide-react'

export const services = [

  // 1. DATA ANALYTICS
  {
    id: "analytics",
    icon: BarChart3,
    title: "Data Analytics",
    category: "Data Analytics",
    span: "md:col-span-2",

    description:
      "Turn raw and unstructured data into meaningful insights through systematic analysis, data preparation, and interpretation.",

    capabilities: [
      "Data Cleaning & Preparation",
      "Exploratory Data Analysis (EDA)",
      "Data Transformation",
      "Data Wrangling",
      "Data Validation",
      "Data Filtering & Manipulation",
      "Statistical Analysis",
      "Trend & Pattern Analysis",
      "Root Cause Analysis",
      "KPI Analysis",
      "Business Performance Analysis",
      "Actionable Business Insights"
    ]
  },


  // 2. DASHBOARD DEVELOPMENT
  {
    id: "dashboards",
    icon: LayoutDashboard,
    title: "Dashboard Development",
    category: "Dashboards & BI",
    span: "md:col-span-2",

    description:
      "Build interactive dashboards and reporting systems that help businesses monitor performance, understand trends, and make data-driven decisions.",

    capabilities: [
      "Power BI Dashboard Development",
      "Tableau Dashboards",
      "Metabase Reporting",
      "Interactive Visualizations",
      "KPI Monitoring",
      "Operational Dashboards",
      "Agent Performance Dashboards",
      "Business Performance Reporting",
      "Data Modeling",
      "DAX Calculations",
      "Dashboard Optimization",
      "Automated Reporting"
    ]
  },


  // 3. EXCEL & SPREADSHEET SOLUTIONS
  {
    id: "excel",
    icon: FileSpreadsheet,
    title: "Excel & Spreadsheet Solutions",
    category: "Excel & Reporting",
    span: "md:col-span-2",

    description:
      "Simplify data management and reporting with advanced Excel techniques, structured spreadsheets, and automated reporting solutions.",

    capabilities: [
      "Advanced Excel Solutions",
      "Data Cleaning & Formatting",
      "XLOOKUP & VLOOKUP",
      "INDEX & MATCH",
      "Pivot Tables & Pivot Charts",
      "Power Query",
      "Conditional Formatting",
      "Dynamic Array Formulas",
      "SUMIFS & COUNTIFS",
      "Data Validation",
      "Automated Excel Reports",
      "Google Sheets Solutions",
      "Spreadsheet Optimization"
    ]
  },


  // 4. BUSINESS PROCESS AUTOMATION
  {
    id: "automation",
    icon: Workflow,
    title: "Business Process Automation",
    category: "Automation",
    span: "md:col-span-2",

    description:
      "Eliminate repetitive manual work through practical automation solutions that improve productivity, accuracy, and operational efficiency.",

    capabilities: [
      "Python Automation",
      "Browser Automation",
      "Playwright Automation",
      "Web Scraping & Data Extraction",
      "Reporting Automation",
      "Excel Automation",
      "Google Apps Script",
      "Workflow Automation",
      "Automated Data Processing",
      "CSV Processing",
      "Task Automation",
      "Business Process Optimization"
    ]
  },


  // 5. CRM & API INTEGRATION
  {
    id: "api",
    icon: Plug,
    title: "CRM & API Integration",
    category: "API Integration",
    span: "md:col-span-2",

    description:
      "Connect business applications, retrieve information from external systems, and build automated data synchronization workflows.",

    capabilities: [
      "Salesforce Integration",
      "Salesforce REST API",
      "REST API Integration",
      "API Data Extraction",
      "API Testing with Postman",
      "JSON Data Processing",
      "API Authentication",
      "Google Sheets Integration",
      "Data Synchronization",
      "Third-Party Integrations",
      "Automated Data Pipelines",
      "System Integration"
    ]
  },


  // 6. SQL & DATABASE SOLUTIONS
  {
    id: "database",
    icon: Database,
    title: "SQL & Database Management",
    category: "Database Management",
    span: "md:col-span-2",

    description:
      "Work with structured datasets, retrieve relevant information, organize business data, and prepare databases for analysis and reporting.",

    capabilities: [
      "SQL Query Writing",
      "Data Extraction",
      "Data Filtering & Sorting",
      "SQL Joins",
      "Aggregate Functions",
      "Subqueries",
      "Data Manipulation",
      "Database Design Fundamentals",
      "MySQL",
      "Relational Database Concepts",
      "Data Organization",
      "Database Integration"
    ]
  },


  // 7. WEB DEVELOPMENT
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    category: "Web Development",
    span: "md:col-span-2",

    description:
      "Design and develop modern, responsive websites that establish a professional digital presence and deliver functional user experiences.",

    capabilities: [
      "Business Website Development",
      "Portfolio Websites",
      "Landing Page Development",
      "React Development",
      "JavaScript Development",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
      "Reusable UI Components",
      "Frontend Development",
      "Website Redesign",
      "Website Deployment"
    ]
  },


  // 8. E-COMMERCE DEVELOPMENT
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Development",
    category: "Web Development",
    span: "md:col-span-2",

    description:
      "Develop end-to-end e-commerce platforms with essential shopping, checkout, payment, and order management functionality.",

    capabilities: [
      "E-commerce Website Development",
      "Product Catalog Development",
      "Product Listing & Detail Pages",
      "Shopping Cart Implementation",
      "Add-to-Cart Functionality",
      "Cart Quantity Management",
      "Customer Authentication",
      "Checkout Workflow",
      "Payment Gateway Integration",
      "Order Management",
      "Admin Dashboard Development",
      "Database Integration"
    ]
  },


  // 9. BACKEND DEVELOPMENT
  {
    id: "backend",
    icon: Code2,
    title: "Backend Development & Integration",
    category: "Web Development",
    span: "md:col-span-2",

    description:
      "Build application functionality, connect databases, and develop backend workflows that support modern websites and web applications.",

    capabilities: [
      "Python Development",
      "Django Development",
      "Backend Application Logic",
      "REST API Integration",
      "CRUD Operations",
      "User Authentication",
      "Database Connectivity",
      "Form Processing",
      "Email Integration",
      "Application Integration",
      "Frontend-Backend Connectivity",
      "Backend Workflow Development"
    ]
  },


  // 10. BUSINESS & OPERATIONS ANALYSIS
  {
    id: "business-analysis",
    icon: BriefcaseBusiness,
    title: "Business & Operations Analysis",
    category: "Business Analysis",
    span: "md:col-span-2",

    description:
      "Understand business requirements, evaluate operational workflows, identify inefficiencies, and translate business problems into practical solutions.",

    capabilities: [
      "Business Requirements Analysis",
      "Operational Analysis",
      "Process Mapping",
      "Workflow Analysis",
      "Process Improvement",
      "KPI Identification",
      "Performance Monitoring",
      "Operational Reporting",
      "Root Cause Identification",
      "Requirement Documentation",
      "Stakeholder Coordination",
      "Data-Driven Decision Support"
    ]
  },


  // 11. DATA EXTRACTION & REPORTING
  {
    id: "data-extraction",
    icon: Search,
    title: "Data Extraction & Reporting",
    category: "Data Analytics",
    span: "md:col-span-2",

    description:
      "Collect, extract, structure, and prepare information from multiple sources to create reliable datasets and meaningful business reports.",

    capabilities: [
      "API-Based Data Extraction",
      "Web Data Extraction",
      "CSV & Excel Processing",
      "Data Consolidation",
      "Multi-Source Data Integration",
      "Data Formatting",
      "Data Quality Checks",
      "Report Generation",
      "Automated Data Collection",
      "Structured Data Preparation",
      "Operational Reporting",
      "Data Export & Synchronization"
    ]
  },


  // 12. TECHNICAL CONSULTING & SOLUTIONS
  {
    id: "technical-solutions",
    icon: Settings,
    title: "Technical Solutions & Optimization",
    category: "Technical Solutions",
    span: "md:col-span-2",

    description:
      "Identify practical ways to improve existing digital workflows, optimize applications, and implement technology solutions that address business requirements.",

    capabilities: [
      "Workflow Optimization",
      "Application Enhancement",
      "Technical Requirement Analysis",
      "Process Digitization",
      "Reporting System Improvements",
      "Frontend Optimization",
      "Automation Opportunities",
      "System Integration",
      "Website Maintenance",
      "Debugging & Troubleshooting",
      "Technical Documentation",
      "Solution Implementation"
    ]
  }

]