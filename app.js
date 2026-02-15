// Simple hash-based router and job rendering for Job Notification Tracker shell

const routes = {
  "/": { viewId: "view-landing", navPath: null },
  "/dashboard": { viewId: "view-dashboard", navPath: "/dashboard" },
  "/saved": { viewId: "view-saved", navPath: "/saved" },
  "/digest": { viewId: "view-digest", navPath: "/digest" },
  "/settings": { viewId: "view-settings", navPath: "/settings" },
  "/proof": { viewId: "view-proof", navPath: "/proof" },
  "/jt/07-test": { viewId: "view-test", navPath: "/jt/07-test" },
  "/jt/08-ship": { viewId: "view-ship", navPath: "/jt/08-ship" },
};

// Local, realistic Indian tech job dataset
const JOBS = [
  {
    id: "job-1",
    title: "SDE Intern - Java Backend",
    company: "Infosys",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Spring Boot", "REST APIs", "MySQL", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.infosys.com/jobs/sde-intern-java-backend-bengaluru",
    description:
      "Work with the digital experience team to build and enhance internal microservices.\nPair with senior engineers to understand service design, error handling and observability.\nContribute to API endpoints, integration tests and deployment automation.\nIdeal for final-year students who are comfortable with Java and basic databases.",
  },
  {
    id: "job-2",
    title: "Graduate Engineer Trainee - Cloud & DevOps",
    company: "TCS",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Linux", "AWS", "Shell Scripting", "GitLab CI", "Networking"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "3–5 LPA",
    applyUrl: "https://ibegin.tcs.com/careers/graduate-engineer-trainee-cloud-hyderabad",
    description:
      "Join our cloud transformation unit to support migration projects for global clients.\nYou will assist in provisioning infrastructure, writing deployment scripts and monitoring workloads.\nExpect structured training on AWS foundations, automation and security basics.\nThis role is suited for graduates with strong fundamentals in OS and networking.",
  },
  {
    id: "job-3",
    title: "Frontend Intern - React",
    company: "Wipro",
    location: "Pune",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["JavaScript", "React", "HTML5", "CSS3", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.wipro.com/jobs/frontend-react-intern-pune",
    description:
      "Contribute to internal dashboards and client-facing portals built on React.\nYou will work on pixel-perfect UIs, basic state management and API integrations.\nDesign handoff, accessibility and performance will be part of your daily workflow.\nGreat fit for students who have built personal projects or hackathon apps in React.",
  },
  {
    id: "job-4",
    title: "Junior Backend Developer - Java & Spring",
    company: "Capgemini",
    location: "Bengaluru",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "Junit"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "3–5 LPA",
    applyUrl: "https://www.capgemini.com/in-en/jobs/junior-backend-developer-java-bengaluru",
    description:
      "Be part of a product engineering team modernising legacy platforms using Spring Boot.\nYou will implement business logic, write repository layers and participate in code reviews.\nExposure to agile ceremonies and production incident analysis is provided.\nIdeal for graduates who enjoy backend problem-solving and clean code practices.",
  },
  {
    id: "job-5",
    title: "SDE Intern - Payments Platform",
    company: "PhonePe",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Kotlin", "Microservices", "Kafka", "SQL"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.phonepe.com/jobs/sde-intern-payments-bangalore",
    description:
      "Work closely with the payments platform team to build reliable services at scale.\nYou will help in implementing features, writing integration tests and improving observability.\nExpect to learn about high-throughput systems, fault tolerance and secure coding.\nBest suited for interns comfortable with Java or Kotlin and eager to learn distributed systems.",
  },
  {
    id: "job-6",
    title: "Data Analyst Intern",
    company: "Swiggy",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["SQL", "Excel", "Python", "Tableau", "Statistics"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.swiggy.com/jobs/data-analyst-intern-bangalore",
    description:
      "Support the growth analytics team with onboarding, retention and funnel analysis.\nYou will write SQL queries, build simple dashboards and prepare weekly business reports.\nMentors will help you translate raw data into actionable product insights.\nIdeal for analytically strong students comfortable with basic statistics and SQL.",
  },
  {
    id: "job-7",
    title: "Python Developer - Fresher",
    company: "Cognizant",
    location: "Chennai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Python", "Django", "REST APIs", "Git", "RDBMS"],
    source: "Naukri",
    postedDaysAgo: 6,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.cognizant.com/jobs/python-developer-fresher-chennai",
    description:
      "Join our digital engineering track focusing on Python-based web applications.\nYou will work on CRUD modules, basic APIs and integration with third-party services.\nHands-on training will be provided on Django best practices and secure coding.\nPerfect for fresh graduates who have done Python projects or coursework.",
  },
  {
    id: "job-8",
    title: "Junior React Developer",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux", "REST APIs", "Testing Library"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.freshworks.com/jobs/junior-react-developer-chennai",
    description:
      "Work on the customer engagement platform, building responsive and accessible UIs.\nYou will own small features end-to-end, from design discussions to deployment.\nThe role involves close collaboration with designers, PMs and backend engineers.\nApplicants should be comfortable with modern React patterns and basic testing.",
  },
  {
    id: "job-9",
    title: "Java Developer - 0-1 Years",
    company: "Accenture",
    location: "Mumbai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring", "REST", "Oracle DB", "JUnit"],
    source: "Indeed",
    postedDaysAgo: 7,
    salaryRange: "3–5 LPA",
    applyUrl: "https://www.accenture.com/in-en/careers/jobdetails/java-developer-0-1-mumbai",
    description:
      "Support enterprise transformation projects using Java and Spring.\nResponsibilities include developing modules, fixing defects and writing basic unit tests.\nYou will be part of a structured training program on design patterns and secure coding.\nSuitable for engineers with strong CS fundamentals and good problem-solving skills.",
  },
  {
    id: "job-10",
    title: "Graduate Engineer Trainee - Full Stack",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "JavaScript", "SQL", "HTML", "CSS"],
    source: "Zoho Careers",
    postedDaysAgo: 3,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.zoho.com/jobs/graduate-engineer-trainee-fullstack",
    description:
      "Work on end-to-end product features across backend, frontend and databases.\nYou will be expected to debug issues, improve performance and participate in code reviews.\nThe role encourages curiosity, experimentation and shipping features incrementally.\nIdeal for generalist engineers who enjoy both UI and backend development.",
  },
  {
    id: "job-11",
    title: "QA Intern - Web & Mobile",
    company: "Razorpay",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Manual Testing", "API Testing", "Postman", "SQL", "Android/iOS Basics"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://razorpay.com/careers/jobs/qa-intern-bangalore",
    description:
      "Assist in validating payments experiences across web and mobile applications.\nYou will create test cases, execute regression suites and log detailed defects.\nExposure to API testing, automation pipelines and cross-browser validation is provided.\nGreat fit for detail-oriented students who enjoy breaking things thoughtfully.",
  },
  {
    id: "job-12",
    title: "SDE Intern - Frontend",
    company: "Amazon",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["JavaScript", "React", "TypeScript", "CSS", "Design Systems"],
    source: "Amazon Jobs",
    postedDaysAgo: 0,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://www.amazon.jobs/en/jobs/frontend-sde-intern-bangalore",
    description:
      "Build and refine customer-facing flows as part of a high-impact shopping team.\nYou will work on reusable components, accessibility and performance tuning.\nMentorship, code reviews and design discussions are part of the internship.\nApplicants should bring strong JS fundamentals and at least one React project.",
  },
  {
    id: "job-13",
    title: "Junior Backend Developer - Node.js",
    company: "Juspay",
    location: "Bengaluru",
    mode: "Remote",
    experience: "1-3",
    skills: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Microservices"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "6–10 LPA",
    applyUrl: "https://juspay.in/careers/junior-backend-node-developer",
    description:
      "Help build secure and reliable payments APIs used by millions of users daily.\nYou will implement services, write tests and participate in on-call rotations.\nThe role demands attention to latency, reliability and clean abstractions.\nBest suited for engineers who enjoy working close to systems and infrastructure.",
  },
  {
    id: "job-14",
    title: "React Developer - 1-3 Years",
    company: "CRED",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Next.js", "TypeScript", "SASS", "Performance Tuning"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "10–18 LPA",
    applyUrl: "https://careers.cred.club/jobs/react-developer-bangalore",
    description:
      "Work on consumer-grade interfaces for credit and rewards experiences.\nYou will ship highly polished UIs, experiment with A/B tests and optimise for speed.\nThe role involves close collaboration with designers to refine micro-interactions.\nIdeal for engineers with a strong visual sense and ownership mindset.",
  },
  {
    id: "job-15",
    title: "Data Analyst Intern",
    company: "Flipkart",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["SQL", "Python", "Excel", "Power BI", "A/B Testing"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://www.flipkartcareers.com/#!/job/data-analyst-intern",
    description:
      "Support category teams with pricing, inventory and campaign analytics.\nYou will work on queries, dashboards and clear data stories for business stakeholders.\nExpect to be part of review meetings where insights inform key decisions.\nGreat role for students who love combining numbers with narrative.",
  },
  {
    id: "job-16",
    title: "Junior Backend Developer - Java",
    company: "IBM",
    location: "Pune",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Java", "Spring Boot", "Docker", "Kubernetes", "REST"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.ibm.com/job/junior-java-backend-developer-pune",
    description:
      "Contribute to cloud-native services for enterprise clients across industries.\nYou will containerise services, wire configurations and support deployments.\nThe team emphasises observability, documentation and shared ownership.\nIdeal for engineers with some production experience in Java and containers.",
  },
  {
    id: "job-17",
    title: "SDE Intern - Data Platform",
    company: "Paytm",
    location: "Noida",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Spark", "Hadoop", "SQL", "Kafka"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://jobs.paytm.com/sde-intern-data-platform-noida",
    description:
      "Join the data platform team to build and maintain ingestion pipelines.\nYou will help write batch jobs, validate data quality and monitor workflows.\nMentors will introduce you to big data tooling and ecosystem components.\nPerfect for interns who enjoy working with large-scale datasets.",
  },
  {
    id: "job-18",
    title: "Frontend Intern - Design Systems",
    company: "Freshdesk Labs",
    location: "Chennai",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "Storybook", "CSS", "Figma", "Accessibility"],
    source: "Indeed",
    postedDaysAgo: 8,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.freshdesklabs.com/jobs/frontend-design-system-intern",
    description:
      "Help maintain and expand the internal design system used across products.\nYou will build components, write documentation and ensure accessibility standards.\nExpect to collaborate closely with designers on tokens, grids and motion.\nIdeal for interns with a strong eye for detail and clean UI.",
  },
  {
    id: "job-19",
    title: "Java Developer - 1-3 Years",
    company: "Oracle",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Java", "Spring", "Oracle DB", "REST", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 9,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.oracle.com/jobs/java-developer-1-3-hyderabad",
    description:
      "Be part of a team modernising core modules in a flagship enterprise product.\nResponsibilities include writing new features, triaging bugs and refactoring legacy code.\nYou will work with architects to understand design decisions and trade-offs.\nThis role suits engineers comfortable reading and improving existing systems.",
  },
  {
    id: "job-20",
    title: "Graduate Engineer Trainee - Data Engineering",
    company: "Dell",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "SQL", "ETL", "Airflow", "Data Modeling"],
    source: "Naukri",
    postedDaysAgo: 10,
    salaryRange: "3–5 LPA",
    applyUrl: "https://jobs.dell.com/job/graduate-engineer-trainee-data-bangalore",
    description:
      "Work with the analytics engineering team on data pipelines and curated datasets.\nYou will assist in building ETL workflows, validating data and documenting schemas.\nThe role offers exposure to modern tooling and cloud warehouses.\nIdeal for graduates who enjoy data structures, scripting and attention to detail.",
  },
  {
    id: "job-21",
    title: "React Developer - 1-3 Years",
    company: "SkyByte Labs",
    location: "Remote - India",
    mode: "Remote",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux Toolkit", "REST", "Jest"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "6–10 LPA",
    applyUrl: "https://skybytelabs.com/careers/react-developer-remote-india",
    description:
      "Work with a fully remote product team building analytics dashboards for fintech clients.\nYou will own UI modules, handle API integrations and improve performance.\nThe culture encourages asynchronous communication and deep work.\nPerfect for engineers who value flexibility and strong engineering practices.",
  },
  {
    id: "job-22",
    title: "Junior Backend Developer - Java",
    company: "PrismStack Technologies",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Java", "Spring Boot", "MySQL", "REST", "Docker"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "3–5 LPA",
    applyUrl: "https://prismstack.in/careers/junior-backend-java-hyderabad",
    description:
      "Join a startup-style team modernising logistics workflows for mid-sized enterprises.\nYou will help implement APIs, write migrations and support scheduled jobs.\nMentors will guide you on code reviews, logging and observability.\nGood fit for early-career developers with solid Java fundamentals.",
  },
  {
    id: "job-23",
    title: "SDE Intern - Full Stack",
    company: "CodeNest Systems",
    location: "Bengaluru",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://codenestsystems.com/jobs/sde-intern-fullstack",
    description:
      "Work closely with founders to ship customer-facing features for a SaaS product.\nYou will build CRUD flows, refine UI and handle end-to-end testing.\nThe internship offers exposure to product thinking and rapid experimentation.\nIdeal for students comfortable working in a fast-paced startup environment.",
  },
  {
    id: "job-24",
    title: "Data Analyst Intern",
    company: "MetricPath Analytics",
    location: "Pune",
    mode: "Remote",
    experience: "Fresher",
    skills: ["SQL", "Python", "Pandas", "Dashboards", "Storytelling"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://metricpath.in/careers/data-analyst-intern-remote",
    description:
      "Assist consultants with building client-facing dashboards and reports.\nYou will clean data, join tables and highlight trends that matter to decision makers.\nSenior analysts will review your work and offer feedback regularly.\nGreat starting point for a career at the intersection of data and business.",
  },
  {
    id: "job-25",
    title: "Java Developer - 0-1 Years",
    company: "NovaPay Solutions",
    location: "Gurugram",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring", "MySQL", "REST", "JUnit"],
    source: "Naukri",
    postedDaysAgo: 5,
    salaryRange: "3–5 LPA",
    applyUrl: "https://novapaysolutions.com/careers/java-developer-junior-gurugram",
    description:
      "Work on merchant onboarding and settlement modules for a payments gateway.\nYou will implement business rules, fix defects and help improve system reliability.\nThe role offers hands-on exposure to production deployments and monitoring.\nBest for developers who learn quickly and enjoy owning small modules end-to-end.",
  },
  {
    id: "job-26",
    title: "React Developer - Fresher",
    company: "PixelTrail Labs",
    location: "Bengaluru",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["React", "JavaScript", "HTML", "CSS", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "3–5 LPA",
    applyUrl: "https://pixeltraillabs.com/jobs/react-developer-fresher-bangalore",
    description:
      "Join a small product team building analytics dashboards for retail clients.\nYou will work on layouts, charts and integrating backend APIs.\nThe environment offers direct mentorship from senior engineers and designers.\nGood role for freshers confident with React basics and eager to learn.",
  },
  {
    id: "job-27",
    title: "QA Intern - Automation",
    company: "TestCraft Innovations",
    location: "Hyderabad",
    mode: "Remote",
    experience: "Fresher",
    skills: ["Selenium", "Java", "TestNG", "Git", "CI/CD Basics"],
    source: "LinkedIn",
    postedDaysAgo: 7,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://testcraft.io/careers/qa-automation-intern-remote",
    description:
      "Help design and maintain UI automation suites for web applications.\nYou will convert manual cases into scripts, debug flaky tests and analyse failures.\nTraining will be provided on framework design and best practices.\nPerfect for students who enjoy scripting and systematic testing.",
  },
  {
    id: "job-28",
    title: "Graduate Engineer Trainee - Java",
    company: "Infosys",
    location: "Mysuru",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "OOP", "SQL", "Data Structures", "Algorithms"],
    source: "Naukri",
    postedDaysAgo: 8,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.infosys.com/jobs/graduate-engineer-trainee-mysore",
    description:
      "Kickstart your career with comprehensive training on enterprise Java development.\nYou will rotate across modules, fix bugs and shadow senior developers.\nThe program emphasises fundamentals, reviews and continuous learning.\nIdeal for CS and IT graduates with strong problem-solving skills.",
  },
  {
    id: "job-29",
    title: "Python Developer - Fresher",
    company: "DataWeave Labs",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "APIs", "Web Scraping", "MongoDB", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 9,
    salaryRange: "3–5 LPA",
    applyUrl: "https://dataweavelabs.com/careers/python-developer-fresher",
    description:
      "Build data collection and enrichment tools for retail and e-commerce data.\nYou will implement scrapers, normalisation logic and simple analytics.\nEngineers will pair with you to improve code structure and reliability.\nSuitable for freshers who love Python and working with messy real-world data.",
  },
  {
    id: "job-30",
    title: "React Developer - 1-3 Years",
    company: "AuroraStack",
    location: "Pune",
    mode: "Remote",
    experience: "1-3",
    skills: ["React", "TypeScript", "GraphQL", "CSS Modules", "Testing"],
    source: "Indeed",
    postedDaysAgo: 10,
    salaryRange: "6–10 LPA",
    applyUrl: "https://aurorastack.io/jobs/react-developer-remote",
    description:
      "Contribute to a multi-tenant SaaS analytics platform for global customers.\nYou will build reusable components, wire GraphQL queries and handle state.\nThe team values thoughtful code reviews and clean abstractions.\nGreat for engineers who enjoy modern frontend stacks and product thinking.",
  },
  {
    id: "job-31",
    title: "SDE Intern - Java Backend",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "REST", "MySQL", "Git", "Data Structures"],
    source: "Zoho Careers",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.zoho.com/jobs/sde-intern-java-chennai",
    description:
      "Intern with a core product team working on multi-tenant SaaS modules.\nYou will analyse bugs, add small features and improve performance of existing flows.\nThe environment encourages curiosity, collaboration and learning from peers.\nPerfect for students who enjoy deep dives into backend behaviour.",
  },
  {
    id: "job-32",
    title: "Junior Backend Developer - Java",
    company: "Freshworks",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Docker"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.freshworks.com/jobs/junior-java-backend-hyderabad",
    description:
      "Join a platform team responsible for high-throughput messaging services.\nYou will help implement APIs, queues and background workers.\nExpect to work closely with SREs on reliability and incident handling.\nGood fit for developers who like performance and robustness challenges.",
  },
  {
    id: "job-33",
    title: "React Developer - 1-3 Years",
    company: "Paytm",
    location: "Noida",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Redux", "JavaScript", "CSS", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://jobs.paytm.com/react-developer-noida",
    description:
      "Build and maintain high-traffic user journeys across payments and offers.\nYou will collaborate with backend teams to deliver reliable and fast experiences.\nDesign reviews and experiments are a regular part of the workflow.\nIdeal for engineers who enjoy shipping iterative improvements quickly.",
  },
  {
    id: "job-34",
    title: "SDE Intern - Mobile & Web",
    company: "Razorpay",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["React", "React Native", "JavaScript", "APIs", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://razorpay.com/careers/jobs/sde-intern-mobile-web",
    description:
      "Contribute to merchant-facing experiences across web dashboards and mobile apps.\nYou will implement screens, refine flows and fix user-facing bugs.\nThe internship offers exposure to real-world release cycles and incident handling.\nBest for students comfortable working across both web and mobile stacks.",
  },
  {
    id: "job-35",
    title: "Graduate Engineer Trainee - QA",
    company: "Capgemini",
    location: "Mumbai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Manual Testing", "SQL", "API Testing", "JIRA", "Basics of Automation"],
    source: "Naukri",
    postedDaysAgo: 5,
    salaryRange: "3–5 LPA",
    applyUrl: "https://www.capgemini.com/in-en/jobs/graduate-engineer-trainee-qa-mumbai",
    description:
      "Start your QA career by validating business workflows for enterprise clients.\nYou will write test scenarios, execute regression suites and log defects.\nTraining will cover fundamentals, SQL checks and API validations.\nA good pick for detail-oriented graduates who care about stability and quality.",
  },
  {
    id: "job-36",
    title: "Java Developer - 3-5 Years",
    company: "TCS",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["Java", "Spring Boot", "Microservices", "Docker", "Kubernetes"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "10–18 LPA",
    applyUrl: "https://ibegin.tcs.com/careers/java-developer-microservices-hyderabad",
    description:
      "Lead feature modules in a microservices-based architecture for global clients.\nYou will design services, review code and mentor junior engineers.\nThe role includes performance tuning, capacity planning and stakeholder communication.\nIdeal for engineers ready to take more ownership and architectural responsibility.",
  },
  {
    id: "job-37",
    title: "React Developer - 3-5 Years",
    company: "Accenture",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "3-5",
    skills: ["React", "TypeScript", "Redux", "Webpack", "Testing"],
    source: "Indeed",
    postedDaysAgo: 7,
    salaryRange: "10–18 LPA",
    applyUrl: "https://www.accenture.com/in-en/careers/jobdetails/senior-react-developer-bangalore",
    description:
      "Own complex front-end modules for digital transformation projects.\nYou will work with global teams, aligning on patterns and technical decisions.\nThe role expects strong engineering discipline and mentoring abilities.\nGreat for experienced developers who want breadth across domains.",
  },
  {
    id: "job-38",
    title: "SDE Intern - Data & Analytics",
    company: "CRED",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "SQL", "Airflow", "Dashboards", "Statistics"],
    source: "LinkedIn",
    postedDaysAgo: 8,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.cred.club/jobs/data-sde-intern-bangalore",
    description:
      "Collaborate with the data team to build and monitor experimentation pipelines.\nYou will assist in ETL jobs, validation frameworks and experimentation dashboards.\nExposure to both engineering and product analytics is part of the role.\nBest for interns who enjoy combining code, data and business intuition.",
  },
  {
    id: "job-39",
    title: "Junior Backend Developer - Java",
    company: "IBM",
    location: "Noida",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Java", "Spring Boot", "REST", "SQL", "Git"],
    source: "Naukri",
    postedDaysAgo: 9,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.ibm.com/job/junior-java-developer-noida",
    description:
      "Contribute to feature development and maintenance for enterprise integrations.\nYou will work under senior developers to ship reliable and secure services.\nUnit tests, documentation and reviews will be part of your routine.\nSuitable for engineers who appreciate structured processes and global exposure.",
  },
  {
    id: "job-40",
    title: "React Developer - Fresher",
    company: "BrightBoard Studio",
    location: "Chennai",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "JavaScript", "CSS", "REST APIs", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 10,
    salaryRange: "3–5 LPA",
    applyUrl: "https://brightboard.studio/careers/react-developer-fresher-remote",
    description:
      "Build simple, elegant interfaces for a learning analytics platform.\nYou will translate Figma designs into responsive components and flows.\nThe team offers frequent feedback and pairing sessions for faster growth.\nBest for freshers with a strong portfolio of small React projects.",
  },
  {
    id: "job-41",
    title: "SDE Intern - Backend",
    company: "Amazon",
    location: "Hyderabad",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Distributed Systems", "Data Structures", "Algorithms", "SQL"],
    source: "Amazon Jobs",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://www.amazon.jobs/en/jobs/sde-intern-backend-hyderabad",
    description:
      "Join a backend team responsible for critical customer-facing services.\nYou will pair with senior engineers to design, implement and test core modules.\nThe role emphasises high availability, monitoring and operational excellence.\nIdeal for interns with strong CS fundamentals and coding skills.",
  },
  {
    id: "job-42",
    title: "Graduate Engineer Trainee - Frontend",
    company: "Wipro",
    location: "Bengaluru",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.wipro.com/jobs/get-frontend-bangalore",
    description:
      "Start your front-end engineering journey with structured training and real projects.\nYou will work alongside senior developers on enterprise-grade UIs and dashboards.\nExpect mentorship on performance, accessibility and testing.\nGreat opportunity for freshers transitioning from bootcamps or college projects.",
  },
  {
    id: "job-43",
    title: "Java Developer - 1-3 Years",
    company: "Cognizant",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Java", "Spring Boot", "REST", "Oracle DB", "Git"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.cognizant.com/jobs/java-developer-1-3-chennai",
    description:
      "Implement and enhance microservices for large-scale enterprise applications.\nYou will work in agile teams, participating in grooming, planning and retrospectives.\nThe role involves debugging production issues with guidance from seniors.\nSuitable for developers who value structure and predictable growth.",
  },
  {
    id: "job-44",
    title: "React Developer - 1-3 Years",
    company: "Swiggy",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "TypeScript", "Next.js", "SASS", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "10–18 LPA",
    applyUrl: "https://careers.swiggy.com/jobs/react-developer-1-3-bangalore",
    description:
      "Build and optimise storefront and partner-facing experiences at scale.\nYou will iterate rapidly on UI changes, experiments and performance improvements.\nClose collaboration with design and product is part of the role.\nIdeal for front-end engineers who enjoy working on high-traffic surfaces.",
  },
  {
    id: "job-45",
    title: "Data Analyst Intern",
    company: "PhonePe",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["SQL", "Python", "Excel", "Dashboards", "Business Metrics"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.phonepe.com/jobs/data-analyst-intern-bangalore",
    description:
      "Collaborate with product and marketing teams on growth and engagement metrics.\nYou will extract data, run analyses and translate findings into clear narratives.\nMentors will help you design experiments and interpret results.\nPerfect for analytically inclined students curious about fintech.",
  },
  {
    id: "job-46",
    title: "Junior Backend Developer - Java",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "SQL", "REST APIs", "Git", "Linux"],
    source: "Zoho Careers",
    postedDaysAgo: 6,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.zoho.com/jobs/junior-java-developer-chennai",
    description:
      "Work with a product team to maintain and extend backend modules.\nYou will fix issues, ship incremental enhancements and improve observability.\nPeer reviews and brown-bag sessions are part of the learning culture.\nBest for early-career developers who like solving practical problems.",
  },
  {
    id: "job-47",
    title: "React Developer - 1-3 Years",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux", "Testing Library", "REST"],
    source: "LinkedIn",
    postedDaysAgo: 7,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.freshworks.com/jobs/react-developer-1-3-chennai",
    description:
      "Join a cross-functional squad shipping features to thousands of customers.\nYou will build components, refine flows and improve test coverage.\nDesign collaboration and customer empathy are core to the team culture.\nGreat for engineers who enjoy working on polished SaaS products.",
  },
  {
    id: "job-48",
    title: "SDE Intern - Platform",
    company: "Razorpay",
    location: "Bengaluru",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Kotlin", "Microservices", "Kafka", "SQL"],
    source: "LinkedIn",
    postedDaysAgo: 8,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://razorpay.com/careers/jobs/sde-intern-platform",
    description:
      "Intern with the platform team handling core payment flows and risk systems.\nYou will work on services, monitoring dashboards and internal tooling.\nThe environment offers exposure to scale, resilience and compliance.\nIdeal for interns excited about systems engineering in fintech.",
  },
  {
    id: "job-49",
    title: "Graduate Engineer Trainee - Data",
    company: "Capgemini",
    location: "Pune",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["SQL", "ETL", "Python", "Data Warehousing", "Excel"],
    source: "Naukri",
    postedDaysAgo: 9,
    salaryRange: "3–5 LPA",
    applyUrl: "https://www.capgemini.com/in-en/jobs/get-data-engineer-pune",
    description:
      "Support BI and analytics teams in building and maintaining data pipelines.\nYou will help with transformations, validations and report generation.\nThe program includes formal learning modules on data engineering.\nGood for freshers who enjoy both technical and business conversations.",
  },
  {
    id: "job-50",
    title: "React Developer - Fresher",
    company: "AuroraStack",
    location: "Bengaluru",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "JavaScript", "CSS", "REST", "Git"],
    source: "Indeed",
    postedDaysAgo: 10,
    salaryRange: "3–5 LPA",
    applyUrl: "https://aurorastack.io/jobs/react-developer-fresher-remote",
    description:
      "Work on UI components and flows for a B2B analytics platform.\nYou will implement features, fix UI bugs and assist in QA.\nMentors will walk you through code reviews and deployment basics.\nGreat for freshers seeking remote-first SaaS experience.",
  },
  {
    id: "job-51",
    title: "SDE Intern - Java Backend",
    company: "Infosys",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "Spring", "REST", "SQL", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.infosys.com/jobs/sde-intern-java-hyderabad",
    description:
      "Intern on a client delivery team building APIs and services.\nYou will help with feature development, bug fixing and test writing.\nThe role combines structured learning with on-the-job exposure.\nPerfect for students serious about a Java backend career.",
  },
  {
    id: "job-52",
    title: "Java Developer - 0-1 Years",
    company: "TCS",
    location: "Kolkata",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring Boot", "REST", "RDBMS", "Git"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "3–5 LPA",
    applyUrl: "https://ibegin.tcs.com/careers/java-developer-0-1-kolkata",
    description:
      "Work on internal tools and client-facing modules leveraging Java and Spring Boot.\nYou will participate in agile ceremonies and follow coding guidelines.\nSenior engineers will guide you on design and review your code.\nSuitable for early-career developers with good fundamentals.",
  },
  {
    id: "job-53",
    title: "React Developer - 1-3 Years",
    company: "Infosys",
    location: "Pune",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux", "HTML", "CSS"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://careers.infosys.com/jobs/react-developer-1-3-pune",
    description:
      "Develop and maintain rich front-end experiences for global clients.\nYou will turn wireframes into reusable components and flows.\nAccessibility and cross-browser compatibility are core expectations.\nGreat role for front-end engineers who like structure and scale.",
  },
  {
    id: "job-54",
    title: "Data Analyst Intern",
    company: "NovaPay Solutions",
    location: "Gurugram",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["SQL", "Excel", "Power BI", "Python", "Business Metrics"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://novapaysolutions.com/careers/data-analyst-intern-gurugram",
    description:
      "Assist the risk and operations teams with reports and dashboards.\nYou will deep-dive into payments data to spot anomalies and trends.\nTraining will be provided on core fintech metrics and terminology.\nIdeal for detail-focused students who enjoy working with numbers.",
  },
  {
    id: "job-55",
    title: "Graduate Engineer Trainee - Java",
    company: "Wipro",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "OOP", "SQL", "Data Structures", "Git"],
    source: "Naukri",
    postedDaysAgo: 5,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.wipro.com/jobs/get-java-hyderabad",
    description:
      "Join a delivery unit working on modernisation projects for global enterprises.\nYou will fix bugs, support feature work and learn project workflows.\nThe program offers exposure to multiple domains over time.\nBest for graduates looking for breadth early in their careers.",
  },
  {
    id: "job-56",
    title: "React Developer - Fresher",
    company: "SkyByte Labs",
    location: "Remote - India",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "JavaScript", "CSS", "REST", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "3–5 LPA",
    applyUrl: "https://skybytelabs.com/careers/react-developer-fresher-remote",
    description:
      "Contribute to web apps for early-stage SaaS clients.\nYou will ship small features frequently and learn from fast feedback loops.\nThe environment values clear communication and autonomy.\nGreat fit for self-driven freshers comfortable working remotely.",
  },
  {
    id: "job-57",
    title: "Java Developer - 1-3 Years",
    company: "AuroraStack",
    location: "Bengaluru",
    mode: "Remote",
    experience: "1-3",
    skills: ["Java", "Spring Boot", "PostgreSQL", "Docker", "REST"],
    source: "Indeed",
    postedDaysAgo: 7,
    salaryRange: "6–10 LPA",
    applyUrl: "https://aurorastack.io/jobs/java-developer-1-3-remote",
    description:
      "Build and maintain APIs powering a B2B analytics platform.\nYou will work with PMs to translate requirements into robust services.\nPerformance tuning and monitoring are part of the responsibilities.\nIdeal for backend engineers who enjoy stable, remote-first teams.",
  },
  {
    id: "job-58",
    title: "Data Analyst Intern",
    company: "SkyByte Labs",
    location: "Remote - India",
    mode: "Remote",
    experience: "Fresher",
    skills: ["SQL", "Python", "Dashboards", "Excel", "Visualisation"],
    source: "LinkedIn",
    postedDaysAgo: 8,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://skybytelabs.com/careers/data-analyst-intern-remote",
    description:
      "Support product and marketing teams with key performance dashboards.\nYou will help define metrics, run analyses and summarise findings.\nMentors will review your queries and visualisations regularly.\nGood role for analytically strong students comfortable working independently.",
  },
  {
    id: "job-59",
    title: "QA Intern - Web",
    company: "BrightBoard Studio",
    location: "Chennai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Manual Testing", "Browser DevTools", "Basic SQL", "Bug Reporting"],
    source: "Indeed",
    postedDaysAgo: 9,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://brightboard.studio/careers/qa-intern-web-chennai",
    description:
      "Test web experiences for a learning analytics product.\nYou will run test cases, report issues and validate fixes.\nThe role offers visibility into design, engineering and customer success workflows.\nGreat stepping stone into QA and product roles.",
  },
  {
    id: "job-60",
    title: "React Developer - 1-3 Years",
    company: "NovaPay Solutions",
    location: "Gurugram",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux", "REST APIs", "SASS"],
    source: "LinkedIn",
    postedDaysAgo: 10,
    salaryRange: "6–10 LPA",
    applyUrl: "https://novapaysolutions.com/careers/react-developer-1-3-gurugram",
    description:
      "Build dashboards and merchant-facing tools for a payments platform.\nYou will iterate on UI, handle API integration and improve performance.\nPeer reviews and design feedback sessions are part of the culture.\nIdeal for engineers who enjoy frontend development in fintech.",
  },
];

const STORAGE_KEY = "jobTracker.savedJobIds";
const STATUS_KEY = "jobTrackerStatus"; // Specific key required by user
const STATUS_DATES_KEY = "jobTrackerStatusDates";
const PREFS_KEY = "jobTrackerPreferences";
const CHECKLIST_KEY = "jobTracker.testChecklist";

const TEST_ITEMS = [
  { id: "persist-prefs", label: "Preferences persist after refresh", hint: "Change a setting, refresh the page, and confirm it remains." },
  { id: "match-score", label: "Match score calculates correctly", hint: "Verify top-right badge matches your skills and role keywords." },
  { id: "only-matches", label: '"Show only matches" toggle works', hint: "Enable the checkbox and verify only high-scoring jobs remain." },
  { id: "save-job", label: "Save job persists after refresh", hint: "Save a job, go to Saved tab, refresh, and verify it's still there." },
  { id: "apply-tab", label: "Apply opens in new tab", hint: "Click 'Apply' on any job card and confirm it opens a new browser tab." },
  { id: "status-persist", label: "Status update persists after refresh", hint: "Change job status (e.g. Applied), refresh, and verify the badge persists." },
  { id: "status-filter", label: "Status filter works correctly", hint: "Filter by 'Applied' and verify only those jobs are shown." },
  { id: "digest-score", label: "Digest generates top 10 by score", hint: "Check Digest tab and confirm jobs are ranked by match score." },
  { id: "digest-persist", label: "Digest persists for the day", hint: "Verify recent activity in Dashboard shows up in Digest activity feed." },
  { id: "console-errors", label: "No console errors on main pages", hint: "Open DevTools (F12) and confirm no red errors appear while navigating." },
];

const filters = {
  keyword: "",
  location: "all",
  mode: "all",
  experience: "all",
  source: "all",
  status: "all", // New filter
  sort: "latest",
  onlyMatches: false,
};

let savedJobIds = [];
let jobTrackerStatus = {}; // Map of jobId -> status_string
let jobTrackerStatusDates = {}; // Map of jobId -> timestamp
let preferences = null;
let testChecklist = {};

// Utility helpers
function normalizePath(hash) {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw || raw === "") return "/";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

function loadSavedJobs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSavedJobs() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedJobIds));
  } catch {
    // ignore
  }
}

// Status Persistence
function loadJobStatuses() {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) || {};
    // Migration & Sanitization
    const result = {};
    for (const id in parsed) {
      if (typeof parsed[id] === 'object' && parsed[id].status) {
        result[id] = parsed[id].status;
        if (parsed[id].timestamp) {
          jobTrackerStatusDates[id] = parsed[id].timestamp;
        }
      } else {
        result[id] = String(parsed[id]);
      }
    }
    return result;
  } catch {
    return {};
  }
}

function loadJobStatusDates() {
  try {
    const raw = localStorage.getItem(STATUS_DATES_KEY);
    if (!raw) return jobTrackerStatusDates;
    return { ...jobTrackerStatusDates, ...JSON.parse(raw) };
  } catch {
    return jobTrackerStatusDates;
  }
}

function persistJobStatuses() {
  try {
    localStorage.setItem(STATUS_KEY, JSON.stringify(jobTrackerStatus));
    localStorage.setItem(STATUS_DATES_KEY, JSON.stringify(jobTrackerStatusDates));
  } catch {
    // ignore
  }
}

function getJobStatus(id) {
  return jobTrackerStatus[id] || "Not Applied";
}

function updateJobStatus(id, newStatus) {
  jobTrackerStatus[id] = newStatus;
  jobTrackerStatusDates[id] = Date.now();
  persistJobStatuses();

  if (newStatus !== "Not Applied") {
    showToast(`Status updated: ${newStatus}`);
  }

  // Re-render to show updates
  const path = normalizePath(window.location.hash);
  if (path === "/dashboard" || path === "/saved" || path === "/") { // Landing technically doesn't show jobs
    renderDashboard(); // Re-render logic handles whether it shows or not
    renderSaved();
  } else if (path === "/digest") {
    renderDigest();
  }
}

function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (typeof parsed.minMatchScore !== "number") {
      parsed.minMatchScore = 40;
    }
    return parsed;
  } catch {
    return null;
  }
}

function persistPreferences() {
  if (!preferences) return;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
  } catch {
    // ignore
  }
}

function findJobById(id) {
  return JOBS.find((job) => job.id === id) || null;
}

function isJobSaved(id) {
  return savedJobIds.includes(id);
}

function formatPostedLabel(days) {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

function hasPreferences() {
  return !!preferences;
}

function getMinMatchThreshold() {
  if (!preferences || typeof preferences.minMatchScore !== "number") {
    return 40;
  }
  const value = preferences.minMatchScore;
  if (value < 0) return 0;
  if (value > 100) return 100;
  return value;
}

function normalizeArrayFromCommaSeparated(raw) {
  if (!raw) return [];
  return raw
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function parseSalaryValue(salaryRange) {
  if (!salaryRange) return 0;
  const match = salaryRange.replace(/,/g, "").match(/(\d+)/);
  if (!match) return 0;
  return Number(match[1]) || 0;
}

// Match scoring
function computeMatchScore(job) {
  let score = 0;

  const prefs = preferences || {};
  const roleKeywords = Array.isArray(prefs.roleKeywords) ? prefs.roleKeywords : [];
  const prefLocations = Array.isArray(prefs.preferredLocations)
    ? prefs.preferredLocations
    : [];
  const prefModes = Array.isArray(prefs.preferredModes) ? prefs.preferredModes : [];
  const prefSkills = Array.isArray(prefs.skills) ? prefs.skills : [];
  const experienceLevel = prefs.experienceLevel || "";

  const titleLower = job.title.toLowerCase();
  const descLower = job.description.toLowerCase();

  if (roleKeywords.length) {
    const hasTitleMatch = roleKeywords.some((kw) =>
      kw ? titleLower.includes(kw.toLowerCase()) : false
    );
    if (hasTitleMatch) {
      score += 25;
    }

    const hasDescMatch = roleKeywords.some((kw) =>
      kw ? descLower.includes(kw.toLowerCase()) : false
    );
    if (hasDescMatch) {
      score += 15;
    }
  }

  if (prefLocations.length && prefLocations.includes(job.location)) {
    score += 15;
  }

  if (prefModes.length && prefModes.includes(job.mode)) {
    score += 10;
  }

  if (experienceLevel && job.experience === experienceLevel) {
    score += 10;
  }

  if (prefSkills.length && Array.isArray(job.skills)) {
    const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
    const hasSkillOverlap = prefSkills.some((skill) =>
      skill ? jobSkillsLower.includes(skill.toLowerCase()) : false
    );
    if (hasSkillOverlap) {
      score += 15;
    }
  }

  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  if (job.source === "LinkedIn") {
    score += 5;
  }

  if (score > 100) {
    return 100;
  }
  if (score < 0) {
    return 0;
  }
  return score;
}

function getMatchBadgeClass(score) {
  if (score >= 80) return "match-badge match-badge--high";
  if (score >= 60) return "match-badge match-badge--medium";
  if (score >= 40) return "match-badge match-badge--low";
  return "match-badge match-badge--faint";
}

// View + navigation helpers
function showView(viewId) {
  const views = document.querySelectorAll(".route-view");
  views.forEach((view) => {
    if (view.id === viewId) {
      view.removeAttribute("hidden");
    } else {
      view.setAttribute("hidden", "true");
    }
  });
}

function updateActiveNav(path) {
  const route = routes[path] ?? routes["/"];
  const navPath = route.navPath;
  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    if (navPath && link.dataset.path === navPath) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Toast Notification
function showToast(message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;

  container.appendChild(toast);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Filtering and rendering
function getFilteredJobs() {
  // Attach deterministic matchScore for current preferences
  let jobs = JOBS.map((job) => ({
    ...job,
    matchScore: computeMatchScore(job),
    status: getJobStatus(job.id), // Attach status for filtering
  }));

  if (filters.keyword) {
    const kw = filters.keyword.toLowerCase();
    jobs = jobs.filter((job) => {
      return (
        job.title.toLowerCase().includes(kw) ||
        job.company.toLowerCase().includes(kw)
      );
    });
  }

  if (filters.location !== "all") {
    jobs = jobs.filter((job) => job.location === filters.location);
  }

  if (filters.mode !== "all") {
    jobs = jobs.filter((job) => job.mode === filters.mode);
  }

  if (filters.experience !== "all") {
    jobs = jobs.filter((job) => job.experience === filters.experience);
  }

  if (filters.source !== "all") {
    jobs = jobs.filter((job) => job.source === filters.source);
  }

  // Status Filter
  if (filters.status && filters.status !== "all") {
    jobs = jobs.filter((job) => job.status === filters.status);
  }

  if (filters.onlyMatches) {
    const threshold = getMinMatchThreshold();
    jobs = jobs.filter((job) => job.matchScore >= threshold);
  }

  jobs.sort((a, b) => {
    if (filters.sort === "score") {
      return b.matchScore - a.matchScore;
    }
    if (filters.sort === "salary") {
      return parseSalaryValue(b.salaryRange) - parseSalaryValue(a.salaryRange);
    }
    if (filters.sort === "oldest") {
      return b.postedDaysAgo - a.postedDaysAgo;
    }
    // latest first (smaller daysAgo is newer)
    return a.postedDaysAgo - b.postedDaysAgo;
  });

  return jobs;
}

function renderStatusButtons(jobId) {
  const currentStatus = getJobStatus(jobId);
  const statuses = ["Not Applied", "Applied", "Rejected", "Selected"];

  return `
    <div class="status-actions">
      ${statuses.map(status => `
        <button 
          type="button" 
          class="status-btn ${status === currentStatus ? 'active' : ''}" 
          data-action="status-change" 
          data-id="${jobId}" 
          data-status="${status}"
        >
          ${status}
        </button>
      `).join('')}
    </div>
  `;
}

function renderDashboard() {
  const container = document.getElementById("dashboard-jobs");
  const emptyEl = document.getElementById("dashboard-empty");
  const prefsBanner = document.getElementById("prefs-banner");
  if (!container || !emptyEl) return;

  if (prefsBanner) {
    prefsBanner.hidden = hasPreferences();
  }

  const jobs = getFilteredJobs();

  if (!jobs.length) {
    container.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  container.innerHTML = jobs
    .map((job) => {
      const postedLabel = formatPostedLabel(job.postedDaysAgo);
      const saved = isJobSaved(job.id);
      const saveLabel = saved ? "Saved" : "Save";
      const score = job.matchScore ?? 0;
      const badgeClass = getMatchBadgeClass(score);

      return `
        <article class="job-card">
          <div class="job-header">
            <div>
              <h2 class="job-title">${job.title}</h2>
              <p class="job-company">${job.company}</p>
            </div>
            <div class="job-badges">
              <span class="${badgeClass}">${score}</span>
              <span class="status-badge status-badge--${job.status.toLowerCase().replace(' ', '-')}">${job.status}</span>
              <span class="badge-source">${job.source}</span>
              <span class="badge-posted">${postedLabel}</span>
            </div>
          </div>

          <div class="job-meta-row">
            <span class="job-meta-pill">
              <span class="job-meta-label">Location</span>
              <span>${job.location}</span>
            </span>
            <span class="job-meta-pill">
              <span class="job-meta-label">Mode</span>
              <span>${job.mode}</span>
            </span>
            <span class="job-meta-pill">
              <span class="job-meta-label">Experience</span>
              <span>${job.experience}</span>
            </span>
            <span class="job-meta-pill">
              <span class="job-meta-label">Salary</span>
              <span>${job.salaryRange}</span>
            </span>
          </div>

          ${renderStatusButtons(job.id)}

          <div class="job-actions">
            <button
              type="button"
              class="job-btn"
              data-action="view"
              data-id="${job.id}"
            >
              View
            </button>
            <button
              type="button"
              class="job-btn save ${saved ? "saved" : ""}"
              data-action="save"
              data-id="${job.id}"
              ${saved ? "disabled" : ""}
            >
              ${saveLabel}
            </button>
            <button
              type="button"
              class="job-btn primary"
              data-action="apply"
              data-id="${job.id}"
            >
              Apply
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSaved() {
  const container = document.getElementById("saved-jobs");
  const emptyEl = document.getElementById("saved-empty");
  if (!container || !emptyEl) return;

  const jobs = JOBS.filter((job) => isJobSaved(job.id)).map((job) => ({
    ...job,
    matchScore: computeMatchScore(job),
  }));

  if (!jobs.length) {
    container.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  container.innerHTML = jobs
    .map((job) => {
      const postedLabel = formatPostedLabel(job.postedDaysAgo);
      const score = job.matchScore ?? 0;
      const badgeClass = getMatchBadgeClass(score);
      return `
        <article class="job-card">
          <div class="job-header">
            <div>
              <h2 class="job-title">${job.title}</h2>
              <p class="job-company">${job.company}</p>
            </div>
            <div class="job-badges">
              <span class="${badgeClass}">${score}</span>
              <span class="status-badge status-badge--${getJobStatus(job.id).toLowerCase().replace(' ', '-')}">${getJobStatus(job.id)}</span>
              <span class="badge-source">${job.source}</span>
              <span class="badge-posted">${postedLabel}</span>
            </div>
          </div>

          <div class="job-meta-row">
            <span class="job-meta-pill">
              <span class="job-meta-label">Location</span>
              <span>${job.location}</span>
            </span>
            <span class="job-meta-pill">
              <span class="job-meta-label">Mode</span>
              <span>${job.mode}</span>
            </span>
            <span class="job-meta-pill">
              <span class="job-meta-label">Experience</span>
              <span>${job.experience}</span>
            </span>
            <span class="job-meta-pill">
              <span class="job-meta-label">Salary</span>
              <span>${job.salaryRange}</span>
            </span>
          </div>

          ${renderStatusButtons(job.id)}

          <div class="job-actions">
            <button
              type="button"
              class="job-btn"
              data-action="view"
              data-id="${job.id}"
            >
              View
            </button>
            <button
              type="button"
              class="job-btn primary"
              data-action="apply"
              data-id="${job.id}"
            >
              Apply
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

// Checklist Logic
function loadChecklist() {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
}

function persistChecklist() {
  try {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(testChecklist));
  } catch {
    // ignore
  }
}

function renderChecklist() {
  const summaryEl = document.getElementById("test-summary");
  const checklistEl = document.getElementById("test-checklist");
  if (!summaryEl || !checklistEl) return;

  const completedCount = Object.values(testChecklist).filter(Boolean).length;
  const allPassed = completedCount === TEST_ITEMS.length;

  summaryEl.innerHTML = `
    <div class="test-results">
        <span class="results-label">Tests Passed: ${completedCount} / ${TEST_ITEMS.length}</span>
        ${!allPassed
      ? '<p class="results-warning">Resolve all issues before shipping.</p>'
      : '<p class="results-success">System ready to ship. <a href="#/jt/08-ship" class="ship-link">Launch now →</a></p>'}
    </div>
  `;

  checklistEl.innerHTML = TEST_ITEMS.map(item => {
    const checked = testChecklist[item.id] || false;
    return `
      <div class="checklist-item">
        <label class="checklist-label">
          <input type="checkbox" class="test-checkbox" data-id="${item.id}" ${checked ? 'checked' : ''}>
          <span class="checklist-text">${item.label}</span>
        </label>
        <div class="tooltip-container">
          <button class="tooltip-trigger" aria-label="How to test">?</button>
          <div class="tooltip-content">${item.hint}</div>
        </div>
      </div>
    `;
  }).join("");

  // Add event listeners to checkboxes
  checklistEl.querySelectorAll(".test-checkbox").forEach(cb => {
    cb.addEventListener("change", (e) => {
      const id = e.target.dataset.id;
      testChecklist[id] = e.target.checked;
      persistChecklist();
      renderChecklist();
    });
  });
}

function resetTests() {
  testChecklist = {};
  persistChecklist();
  renderChecklist();
}

// Digest View
function renderDigest() {
  const container = document.getElementById("view-digest");
  if (!container) return;

  // Top 10 by match score
  const topJobs = JOBS.map(job => ({
    ...job,
    matchScore: computeMatchScore(job)
  }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 10);

  // Recent status updates
  const recentUpdates = Object.entries(jobTrackerStatus)
    .map(([id, status]) => ({
      id,
      status,
      timestamp: jobTrackerStatusDates[id] || 0,
      job: findJobById(id)
    }))
    .filter(item => item.job && item.status !== "Not Applied")
    .sort((a, b) => b.timestamp - a.timestamp);

  let html = `
    <h1 class="page-heading">Digest</h1>
    <p class="page-subtext">Precision briefing based on your targets.</p>
    
    <section class="digest-section">
      <h2 class="section-heading">Top 10 Matches Today</h2>
      <div class="digest-list">
        ${topJobs.map((job, index) => `
          <div class="digest-item">
            <div class="digest-info">
              <span class="digest-rank">#${index + 1}</span>
              <div class="digest-job-text">
                <h3>${job.title}</h3>
                <p>${job.company} · ${job.location}</p>
              </div>
            </div>
            <div class="digest-score-badge ${getMatchBadgeClass(job.matchScore)}">
              ${job.matchScore}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;

  if (recentUpdates.length > 0) {
    html += `
      <section class="digest-section" style="margin-top: 2.5rem;">
        <h2 class="section-heading">Recent Status Updates</h2>
        <div class="digest-list">
          ${recentUpdates.map(update => `
            <div class="digest-item">
              <div class="digest-info">
                <div class="digest-job-text">
                  <h3>${update.job.title}</h3>
                  <p>${update.job.company} · ${new Date(update.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
              <span class="digest-status ${update.status.toLowerCase().replace(' ', '-')}">${update.status}</span>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  container.innerHTML = html;
}

function saveJob(id) {
  if (isJobSaved(id)) return;
  savedJobIds.push(id);
  persistSavedJobs();
  renderDashboard();
  renderSaved();
}

// Modal logic
let modalEl;
let modalTitleEl;
let modalCompanyEl;
let modalMetaEl;
let modalDescriptionEl;
let modalSkillsEl;
let modalApplyEl;

function openJobModal(job) {
  if (
    !modalEl ||
    !modalTitleEl ||
    !modalCompanyEl ||
    !modalMetaEl ||
    !modalDescriptionEl ||
    !modalSkillsEl ||
    !modalApplyEl
  ) {
    return;
  }

  modalTitleEl.textContent = job.title;
  modalCompanyEl.textContent = `${job.company} · ${job.location} · ${job.mode}`;
  modalMetaEl.textContent = `${job.experience} · ${job.salaryRange} · ${formatPostedLabel(
    job.postedDaysAgo
  )}`;

  const lines = job.description.split("\n").map((line) => line.trim());
  modalDescriptionEl.innerHTML = lines.join("<br />");

  modalSkillsEl.innerHTML = job.skills
    .map((skill) => `<span class="skill-chip">${skill}</span>`)
    .join("");

  modalApplyEl.href = job.applyUrl;

  modalEl.removeAttribute("hidden");
}

function closeJobModal() {
  if (!modalEl) return;
  modalEl.setAttribute("hidden", "true");
}

function handleJobListClick(event) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const button = target.closest("button");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (!id || !action) return;

  if (action === "status-change") {
    const newStatus = button.dataset.status;
    if (newStatus) {
      updateJobStatus(id, newStatus);
    }
    return;
  }

  const job = findJobById(id);
  if (!job) return;

  if (action === "view") {
    openJobModal(job);
  } else if (action === "save") {
    saveJob(job.id);
  } else if (action === "apply") {
    window.open(job.applyUrl, "_blank", "noopener");
  }
}

// Routing
function renderRoute() {
  const path = normalizePath(window.location.hash);

  // Ship logic lockdown
  if (path === "/jt/08-ship") {
    const completedCount = Object.values(testChecklist).filter(Boolean).length;
    if (completedCount < TEST_ITEMS.length) {
      window.location.hash = "#/jt/07-test";
      showToast("Ship route locked: Complete all tests first.");
      return;
    }
  }

  const route = routes[path] ?? routes["/"];

  showView(route.viewId);
  updateActiveNav(path);

  if (route.viewId === "view-dashboard") {
    renderDashboard();
  } else if (route.viewId === "view-saved") {
    renderSaved();
  } else if (route.viewId === "view-digest") {
    renderDigest();
  } else if (route.viewId === "view-test") {
    renderChecklist();
  }
}


// Nav + filter wiring
function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close menu when a nav link is clicked (mobile)
  nav.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.classList.contains("nav-link")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function setupFilters() {
  const keywordInput = document.getElementById("filter-keyword");
  const locationSelect = document.getElementById("filter-location");
  const modeSelect = document.getElementById("filter-mode");
  const expSelect = document.getElementById("filter-experience");
  const sourceSelect = document.getElementById("filter-source");
  const sortSelect = document.getElementById("filter-sort");
  const onlyMatchesToggle = document.getElementById("filter-only-matches");

  if (keywordInput) {
    keywordInput.addEventListener("input", (event) => {
      const value = event.target.value || "";
      filters.keyword = value.trim();
      renderDashboard();
    });
  }

  if (locationSelect) {
    locationSelect.addEventListener("change", (event) => {
      filters.location = event.target.value || "all";
      renderDashboard();
    });
  }

  if (modeSelect) {
    modeSelect.addEventListener("change", (event) => {
      filters.mode = event.target.value || "all";
      renderDashboard();
    });
  }

  if (expSelect) {
    expSelect.addEventListener("change", (event) => {
      filters.experience = event.target.value || "all";
      renderDashboard();
    });
  }

  if (sourceSelect) {
    sourceSelect.addEventListener("change", (event) => {
      filters.source = event.target.value || "all";
      renderDashboard();
    });
  }

  const statusSelect = document.getElementById("filter-status");
  if (statusSelect) {
    statusSelect.addEventListener("change", (event) => {
      filters.status = event.target.value || "all";
      renderDashboard();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (event) => {
      filters.sort = event.target.value || "latest";
      renderDashboard();
    });
  }

  if (onlyMatchesToggle) {
    onlyMatchesToggle.addEventListener("change", (event) => {
      filters.onlyMatches = !!event.target.checked;
      renderDashboard();
    });
  }
}

function setupJobInteractions() {
  const dashboardJobs = document.getElementById("dashboard-jobs");
  const savedJobs = document.getElementById("saved-jobs");

  if (dashboardJobs) {
    dashboardJobs.addEventListener("click", handleJobListClick);
  }

  if (savedJobs) {
    savedJobs.addEventListener("click", handleJobListClick);
  }

  const resetBtn = document.getElementById("reset-tests");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetTests);
  }
}

function setupModal() {
  modalEl = document.getElementById("job-modal");
  if (!modalEl) return;

  modalTitleEl = modalEl.querySelector(".modal-title");
  modalCompanyEl = modalEl.querySelector(".modal-company");
  modalMetaEl = modalEl.querySelector(".modal-meta");
  modalDescriptionEl = modalEl.querySelector(".modal-description");
  modalSkillsEl = modalEl.querySelector(".modal-skills");
  modalApplyEl = modalEl.querySelector(".modal-apply");

  const closeButton = modalEl.querySelector(".modal-close");
  const closeAction = modalEl.querySelector("[data-modal-close='true']");

  if (closeButton) {
    closeButton.addEventListener("click", () => closeJobModal());
  }
  if (closeAction) {
    closeAction.addEventListener("click", () => closeJobModal());
  }

  modalEl.addEventListener("click", (event) => {
    if (event.target === modalEl) {
      closeJobModal();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeJobModal();
    }
  });
}

function setupSettingsForm() {
  const roleInput = document.getElementById("field-role-keywords");
  const locationsSelect = document.getElementById("field-preferred-locations");
  const modeCheckboxes = document.querySelectorAll("input[name='preferred-mode']");
  const experienceSelect = document.getElementById("field-experience-level");
  const skillsInput = document.getElementById("field-skills");
  const minScoreSlider = document.getElementById("field-min-score");
  const minScoreValue = document.getElementById("field-min-score-value");
  const saveBtn = document.getElementById("save-preferences");
  const savedNote = document.getElementById("preferences-saved-note");

  // Prefill from existing preferences
  if (preferences) {
    if (roleInput && Array.isArray(preferences.roleKeywords)) {
      roleInput.value = preferences.roleKeywords.join(", ");
    }

    if (locationsSelect && Array.isArray(preferences.preferredLocations)) {
      Array.from(locationsSelect.options).forEach((opt) => {
        opt.selected = preferences.preferredLocations.includes(opt.value);
      });
    }

    if (modeCheckboxes && Array.isArray(preferences.preferredModes)) {
      modeCheckboxes.forEach((box) => {
        box.checked = preferences.preferredModes.includes(box.value);
      });
    }

    if (experienceSelect && preferences.experienceLevel) {
      experienceSelect.value = preferences.experienceLevel;
    }

    if (skillsInput && Array.isArray(preferences.skills)) {
      skillsInput.value = preferences.skills.join(", ");
    }

    if (minScoreSlider && typeof preferences.minMatchScore === "number") {
      const v = getMinMatchThreshold();
      minScoreSlider.value = String(v);
      if (minScoreValue) {
        minScoreValue.textContent = String(v);
      }
    }
  }

  if (minScoreSlider && minScoreValue) {
    minScoreSlider.addEventListener("input", (event) => {
      const value = Number(event.target.value || 0);
      minScoreValue.textContent = String(value);
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const roleKeywords = roleInput ? normalizeArrayFromCommaSeparated(roleInput.value) : [];
      const skills = skillsInput ? normalizeArrayFromCommaSeparated(skillsInput.value) : [];

      const preferredLocations = [];
      if (locationsSelect) {
        Array.from(locationsSelect.selectedOptions).forEach((opt) => {
          preferredLocations.push(opt.value);
        });
      }

      const preferredModes = [];
      if (modeCheckboxes) {
        modeCheckboxes.forEach((box) => {
          if (box.checked) {
            preferredModes.push(box.value);
          }
        });
      }

      const experienceLevel = experienceSelect ? experienceSelect.value : "";
      const minMatchScore = minScoreSlider ? Number(minScoreSlider.value || 40) : 40;

      preferences = {
        roleKeywords,
        preferredLocations,
        preferredModes,
        experienceLevel,
        skills,
        minMatchScore,
      };

      persistPreferences();

      if (savedNote) {
        savedNote.textContent = "Preferences saved.";
        setTimeout(() => {
          savedNote.textContent = "";
        }, 2000);
      }
    });
  }
}

window.addEventListener("hashchange", renderRoute);
window.addEventListener("DOMContentLoaded", () => {
  savedJobIds = loadSavedJobs();
  jobTrackerStatus = loadJobStatuses();
  jobTrackerStatusDates = loadJobStatusDates();
  testChecklist = loadChecklist();
  preferences = loadPreferences();
  setupNavToggle();
  setupFilters();
  setupJobInteractions();
  setupModal();
  setupSettingsForm();
  renderRoute();
});

