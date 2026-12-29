/**
 * Content for the second design (/v2), taken from the client's implementation
 * guides of September 2026:
 *
 *  - Tanvi IT Home Page Website Content - Implementation Guide.docx
 *  - Tanvi IT About Page Website Content Implementation Guide.docx
 *  - Tanvi IT Capabilities Solutions Landing Page - Implementation Guide.docx
 *  - NASA SEWP VI - Website Content- Tanvi IT - Final.docx
 *  - About Us - JV - TA Federal LLC.docx
 *  - Tanvi IT Solutions Inc - SEWP VI Category C Ordering Guide.pdf
 *
 * Headline and body copy are reproduced as written. The SEWP fair-opportunity
 * clause is contract language and is kept verbatim — do not edit it.
 *
 * The headquarters is Chantilly, VA per these documents; the earlier Reston
 * address has been retired from both designs.
 */

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?w=${width}&q=85&auto=format&fit=crop`;

/** A "tel:" link for a US phone number written as "(703) 260-6848". */
export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`;

export const v2Site = {
  name: "Tanvi IT Solutions",
  legalName: "Tanvi IT Solutions Inc.",
  tagline: "Mission-Focused. Technology-Driven. Results-Oriented.",
  founded: 2008,
  hq: "Chantilly, Virginia",
  phone: "(703) 864-7551",
  email: "info@tanviit.com",
};

export const homeHero = {
  headline: "Delivering Mission-Critical IT Solutions for Government and Enterprise",
  supporting:
    "Application modernization, data analytics, cloud engineering, cybersecurity, and digital transformation backed by experienced technology professionals and federal contracting vehicles.",
  statement:
    "Tanvi IT Solutions Inc. delivers secure, scalable technology and consulting solutions that help government and commercial organizations modernize mission-critical systems, transform data, strengthen technology operations, and accelerate digital outcomes.",
};

/** The four proof points under the homepage headline, in every hero option. */
export const heroFacts = [
  { value: "2008", label: "Serving clients since", count: false },
  { value: "7", label: "Certifications & appraisals", count: true },
  { value: "2", label: "Contract vehicles held", count: true },
  { value: "8(a)", label: "SBA certified", count: false },
];

/** The award each hero option leads with. */
export const heroAward = {
  label: "Newly awarded",
  name: "NASA SEWP VI — Category C",
  detail: "Contract 80TECH26D0642",
  href: "/contract-vehicles/sewp-vi",
};

export const valueProposition = [
  "Tanvi IT differentiates itself through a focus on value creation, mission outcomes, and long-term client success. Rather than simply delivering to the requirements of an individual engagement, we take the time to understand our clients' broader mission, operational priorities, and strategic objectives.",
  "As a trusted technology partner, Tanvi IT works alongside government and commercial organizations to provide objective expertise, innovative solutions, and practical guidance that drive meaningful results. Our collaborative approach combines technical excellence with a clear understanding of mission and business needs—helping organizations modernize operations, improve performance, strengthen capabilities, and achieve sustainable outcomes.",
];

/** The eight homepage capability cards. Each slug is a page in solutionAreas. */
export const capabilities = [
  {
    slug: "application-development-modernization",
    name: "Application Modernization",
    description:
      "Modernize legacy applications and platforms to improve performance, scalability, security, and mission agility.",
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    description:
      "Transform complex data into actionable insights through data integration, engineering, analytics, and intelligent reporting.",
  },
  {
    slug: "cloud-devsecops",
    name: "Cloud & DevSecOps",
    description:
      "Accelerate secure cloud adoption and software delivery through automation, continuous integration, and modern DevSecOps practices.",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    description:
      "Protect mission-critical systems, applications, and data through proactive cybersecurity, risk management, and security engineering.",
  },
  {
    slug: "enterprise-architecture",
    name: "Enterprise Architecture",
    description:
      "Align technology, systems, and infrastructure with organizational goals through scalable architecture and modernization strategies.",
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    description:
      "Design, develop, integrate, and maintain secure, reliable software solutions built around mission and business requirements.",
  },
  {
    slug: "quality-engineering",
    name: "Quality Engineering",
    description:
      "Improve solution reliability and performance through automated testing, quality assurance, continuous validation, and engineering excellence.",
  },
  {
    slug: "emerging-technologies",
    name: "Emerging Technologies",
    description:
      "Harness AI, automation, and other emerging technologies to solve complex challenges, enhance capabilities, and create measurable value.",
  },
];

export const capabilitiesHero = {
  eyebrow: "Capabilities / Solutions",
  headline: "Technology solutions built around your mission",
  supporting:
    "Tanvi IT helps organizations turn complex technology challenges into practical solutions that improve how they work, perform, and serve their missions. Our capabilities span application development and modernization, business intelligence, data analytics, DevOps, emerging technologies, enterprise architecture, independent verification and validation (IV&V), automation testing, and performance engineering.",
  statement:
    "We bring together experienced technology professionals, practical engineering, and a problem-solving mindset to design, develop, modernize, integrate, test, analyze, and continuously improve technology environments. From transforming legacy applications and making data more useful to automating software delivery, strengthening architecture, validating solutions, and improving system performance, Tanvi IT works alongside its clients to deliver technology solutions that create lasting value.",
};

/**
 * The eight solution areas, in the client's order. Overviews and core services
 * are reproduced as written in "Revised Content for Capability Section - Tanvi
 * IT.docx" (December 2026). That document has no one-line summary, so each
 * `description` is the client's own line from the homepage card.
 */
export const solutionAreas = [
  {
    slug: "application-development-modernization",
    name: "Application Development & Modernization",
    description:
      "Modernize legacy applications and platforms to improve performance, scalability, security, and mission agility.",
    overview: [
      "Tanvi IT delivers application development and modernization solutions that help government agencies and commercial organizations transform legacy systems, streamline business processes, and respond to evolving mission requirements.",
      "We support the full application lifecycle, from requirements analysis and solution design to development, integration, deployment, maintenance, and continuous enhancement. Our approach combines modern software development practices, scalable architectures, and secure engineering principles to build applications that are reliable, adaptable, and aligned with organizational objectives.",
      "Whether enhancing existing applications or developing new digital solutions, we focus on improving system performance, interoperability, maintainability, and the overall user experience while minimizing disruption to ongoing operations.",
    ],
    services: [
      {
        name: "Custom Application Development",
        description:
          "Design and development of business applications tailored to functional, operational, and mission-specific requirements.",
      },
      {
        name: "Legacy Application Modernization",
        description:
          "Assessment, enhancement, and transformation of legacy applications to improve performance, maintainability, scalability, and security.",
      },
      {
        name: "Application Re-engineering",
        description:
          "Refactoring, restructuring, and optimizing existing applications to address technical debt and evolving technology requirements.",
      },
      {
        name: "Application Integration",
        description:
          "Integration of enterprise applications, platforms, databases, and external systems to enable seamless information exchange.",
      },
      {
        name: "API Development & Integration",
        description:
          "Development and integration of APIs and services to support interoperability and connected digital environments.",
      },
      {
        name: "Application Maintenance & Support",
        description:
          "Ongoing application support, troubleshooting, performance optimization, enhancements, and lifecycle management.",
      },
      {
        name: "Agile Application Delivery",
        description:
          "Implementation of iterative development methodologies, continuous feedback, and incremental solution delivery.",
      },
    ],
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    description:
      "Transform complex data into actionable insights through data integration, engineering, analytics, and intelligent reporting.",
    overview: [
      "Tanvi IT helps organizations unlock the value of enterprise data through data engineering, business intelligence, analytics, and reporting solutions. We support the transformation of fragmented and complex data environments into structured, accessible, and actionable information that enables informed decision-making.",
      "Our capabilities span the data lifecycle, including data acquisition, integration, architecture, management, warehousing, analysis, and visualization. We help organizations improve data quality, establish consistent reporting practices, and develop analytical solutions that provide greater visibility into business operations and mission performance.",
      "By combining data management expertise with modern analytical approaches, Tanvi IT enables agencies and enterprises to make better use of their information assets.",
    ],
    services: [
      {
        name: "Data Engineering",
        description:
          "Design and implementation of data pipelines, processing workflows, and data transformation solutions.",
      },
      {
        name: "Data Integration",
        description:
          "Integration of data from multiple enterprise systems, applications, and disparate sources to establish unified information environments.",
      },
      {
        name: "Business Intelligence (BI)",
        description:
          "Development of business intelligence solutions that support operational monitoring, performance measurement, and management reporting.",
      },
      {
        name: "Data Analytics",
        description:
          "Analysis of structured and unstructured data to identify trends, patterns, operational insights, and opportunities for improvement.",
      },
      {
        name: "Data Warehousing",
        description:
          "Design, development, and optimization of data warehouses and centralized data repositories.",
      },
      {
        name: "Data Architecture & Management",
        description:
          "Development of data models, data structures, management practices, and architectures that support reliable information access.",
      },
      {
        name: "Dashboards & Visualization",
        description:
          "Development of interactive dashboards, visual reports, and analytical tools to communicate complex information effectively.",
      },
      {
        name: "Data Quality & Governance",
        description:
          "Support for data validation, consistency, integrity, and governance practices to improve trust in organizational data.",
      },
    ],
  },
  {
    slug: "cloud-devsecops",
    name: "Cloud & DevSecOps",
    description:
      "Accelerate secure cloud adoption and software delivery through automation, continuous integration, and modern DevSecOps practices.",
    overview: [
      "Tanvi IT supports organizations in modernizing technology infrastructure and accelerating software delivery through cloud engineering, DevOps automation, and integrated security practices.",
      "We help organizations improve the way applications are developed, tested, deployed, and maintained by implementing automated development and delivery workflows, infrastructure automation, and continuous integration and continuous delivery (CI/CD) practices.",
      "Our cloud and DevSecOps approach emphasizes scalability, operational resilience, security integration, and repeatable deployment processes. By embedding security and quality considerations throughout the development lifecycle, we help organizations establish efficient and reliable technology delivery environments.",
    ],
    services: [
      {
        name: "Cloud Adoption & Enablement",
        description:
          "Support for cloud readiness assessments, migration planning, cloud implementation, and modernization initiatives.",
      },
      {
        name: "Cloud Infrastructure Engineering",
        description:
          "Design, configuration, and optimization of scalable cloud infrastructure environments.",
      },
      {
        name: "DevOps Implementation",
        description:
          "Establishment of collaborative development and operations practices to improve software delivery and operational efficiency.",
      },
      {
        name: "CI/CD Pipeline Engineering",
        description:
          "Design and implementation of automated build, integration, testing, and deployment pipelines.",
      },
      {
        name: "Infrastructure as Code (IaC)",
        description:
          "Automation of infrastructure provisioning, configuration, and environment management.",
      },
      {
        name: "Containerization & Orchestration",
        description:
          "Support for container-based application deployment and orchestration environments.",
      },
      {
        name: "DevSecOps Integration",
        description:
          "Integration of security controls, automated security testing, and vulnerability management practices into software development and delivery pipelines.",
      },
      {
        name: "Configuration & Release Management",
        description:
          "Standardization and automation of application configuration, version control, deployment, and release processes.",
      },
      {
        name: "Cloud Operations & Optimization",
        description:
          "Support for cloud monitoring, performance optimization, resource utilization, and operational reliability.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    description:
      "Protect mission-critical systems, applications, and data through proactive cybersecurity, risk management, and security engineering.",
    overview: [
      "Tanvi IT supports organizations in protecting their information systems, applications, infrastructure, and digital assets through security-focused engineering, risk management, and cybersecurity support services.",
      "We help organizations identify security risks, strengthen technical safeguards, and integrate security considerations into enterprise technology environments and application development lifecycles. Our approach emphasizes proactive risk identification, secure system design, vulnerability management, and alignment with applicable security policies, standards, and regulatory requirements.",
      "By incorporating security into technology planning, implementation, and operations, Tanvi IT helps organizations improve their security posture and maintain the confidentiality, integrity, and availability of critical information systems.",
    ],
    services: [
      {
        name: "Cybersecurity Assessments",
        description:
          "Support for identifying security weaknesses, evaluating technology risks, and assessing existing security controls.",
      },
      {
        name: "Security Engineering",
        description:
          "Design and implementation support for security controls across applications, infrastructure, and enterprise environments.",
      },
      {
        name: "Vulnerability Management",
        description:
          "Identification, assessment, prioritization, and remediation support for system and application vulnerabilities.",
      },
      {
        name: "Application Security",
        description:
          "Integration of secure coding practices, application security testing, and security reviews throughout the software development lifecycle.",
      },
      {
        name: "Identity & Access Management (IAM)",
        description:
          "Support for identity governance, authentication, authorization, access controls, and privileged access management.",
      },
      {
        name: "Security Compliance & Risk Management",
        description:
          "Support for security documentation, control assessments, risk tracking, and alignment with applicable frameworks and organizational requirements.",
      },
      {
        name: "Security Monitoring & Incident Support",
        description:
          "Support for security event monitoring, incident analysis, response coordination, and continuous improvement of security operations.",
      },
      {
        name: "Infrastructure & Cloud Security",
        description:
          "Implementation support for secure configurations, access controls, network protection, and cloud security practices.",
      },
      {
        name: "DevSecOps & Security Automation",
        description:
          "Integration of automated security checks, vulnerability scanning, and security controls into CI/CD pipelines.",
      },
    ],
  },
  {
    slug: "enterprise-architecture",
    name: "Enterprise Architecture",
    description:
      "Align technology, systems, and infrastructure with organizational goals through scalable architecture and modernization strategies.",
    overview: [
      "Tanvi IT provides enterprise architecture and technology advisory services that help organizations align their IT environments with strategic priorities, business objectives, and mission requirements.",
      "We support the assessment, planning, and design of enterprise technology environments by examining how applications, data, infrastructure, platforms, and integration services work together. Our approach helps organizations establish scalable technology architectures, address system complexity, identify modernization opportunities, and develop practical roadmaps for future-state environments.",
      "Through architecture planning, technical assessments, and systems integration strategies, we help organizations make informed technology decisions while improving interoperability, reducing duplication, and supporting long-term technology sustainability.",
    ],
    services: [
      {
        name: "Enterprise Architecture",
        description:
          "Development and assessment of enterprise architecture models that align technology investments with organizational goals.",
      },
      {
        name: "Solution Architecture",
        description:
          "Design of scalable, secure, and interoperable technology solutions based on functional and technical requirements.",
      },
      {
        name: "Current-State & Future-State Assessments",
        description:
          "Evaluation of existing technology environments and definition of target architecture models.",
      },
      {
        name: "Technology Strategy & Roadmapping",
        description:
          "Development of technology roadmaps, modernization strategies, and implementation plans.",
      },
      {
        name: "Systems Integration Architecture",
        description:
          "Architectural planning and integration of applications, databases, infrastructure, and enterprise platforms.",
      },
      {
        name: "Application & Data Architecture",
        description:
          "Design and assessment of application structures, data models, integration patterns, and information flows.",
      },
      {
        name: "Infrastructure Architecture",
        description:
          "Planning and design support for enterprise infrastructure, cloud platforms, and technology environments.",
      },
      {
        name: "Technology Assessments & Optimization",
        description:
          "Evaluation of existing systems to identify performance gaps, technical risks, redundancies, and opportunities for improvement.",
      },
    ],
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    description:
      "Design, develop, integrate, and maintain secure, reliable software solutions built around mission and business requirements.",
    overview: [
      "Tanvi IT delivers software engineering services that support the design, development, integration, and continuous improvement of enterprise and mission-critical software solutions.",
      "Our engineering approach combines sound software design principles, structured development methodologies, secure coding practices, and collaborative delivery models to address complex technical and business requirements.",
      "From backend development and frontend engineering to API integration and software maintenance, we support the development of reliable, maintainable, and scalable software solutions throughout the application lifecycle. Our teams emphasize engineering discipline, code quality, interoperability, and alignment with evolving technology needs.",
    ],
    services: [
      {
        name: "Full-Stack Software Development",
        description:
          "Development of end-to-end software solutions across frontend, backend, and application layers.",
      },
      {
        name: "Backend Engineering",
        description:
          "Development of application services, business logic, databases, and server-side components.",
      },
      {
        name: "Frontend Development",
        description:
          "Design and development of responsive, accessible, and user-focused application interfaces.",
      },
      {
        name: "API & Microservices Development",
        description:
          "Engineering of APIs, reusable services, and modular application components to support interoperability and scalability.",
      },
      {
        name: "Database Engineering",
        description:
          "Design, development, optimization, and maintenance of database solutions.",
      },
      {
        name: "Systems Integration",
        description:
          "Integration of software applications, enterprise platforms, and third-party services.",
      },
      {
        name: "Secure Software Engineering",
        description:
          "Application of secure coding principles, code reviews, and security-focused development practices.",
      },
      {
        name: "Agile Software Development",
        description:
          "Iterative software engineering using collaborative development, continuous feedback, and incremental delivery.",
      },
      {
        name: "Software Maintenance & Enhancement",
        description:
          "Ongoing troubleshooting, defect resolution, performance improvements, and application enhancements.",
      },
    ],
  },
  {
    slug: "quality-engineering",
    name: "Quality Engineering",
    description:
      "Improve solution reliability and performance through automated testing, quality assurance, continuous validation, and engineering excellence.",
    overview: [
      "Tanvi IT provides quality engineering, independent verification and validation (IV&V), and software testing services to help organizations ensure that technology solutions meet defined functional, technical, performance, and operational requirements.",
      "We apply structured testing methodologies and quality assurance practices throughout the software development lifecycle to identify defects early, validate system behavior, and improve overall solution reliability.",
      "Our approach extends beyond traditional testing by incorporating test automation, performance engineering, continuous validation, and independent assessments. We help organizations establish measurable quality standards and deliver technology solutions that perform consistently under real-world operational conditions.",
    ],
    services: [
      {
        name: "Quality Assurance & Test Strategy",
        description:
          "Development of quality management approaches, test strategies, plans, and validation methodologies.",
      },
      {
        name: "Independent Verification & Validation (IV&V)",
        description:
          "Independent assessment of software products, development processes, and system performance against defined requirements.",
      },
      {
        name: "Functional & Regression Testing",
        description:
          "Validation of application functionality, business workflows, and system changes.",
      },
      {
        name: "Test Automation",
        description:
          "Design and implementation of automated testing frameworks and reusable test scripts.",
      },
      {
        name: "Performance & Load Testing",
        description:
          "Evaluation of application responsiveness, scalability, stability, and behavior under varying workloads.",
      },
      {
        name: "Performance Engineering",
        description:
          "Identification and resolution of performance bottlenecks to improve application efficiency and reliability.",
      },
      {
        name: "Integration & System Testing",
        description:
          "Validation of interfaces, system components, integrations, and end-to-end workflows.",
      },
      {
        name: "User Acceptance Testing (UAT) Support",
        description:
          "Support for business users in validating application functionality and readiness.",
      },
      {
        name: "Continuous Testing & Quality Monitoring",
        description:
          "Integration of automated testing and quality checkpoints into CI/CD pipelines and software delivery processes.",
      },
    ],
  },
  {
    slug: "emerging-technologies",
    name: "Emerging Technologies & Innovation",
    description:
      "Harness AI, automation, and other emerging technologies to solve complex challenges, enhance capabilities, and create measurable value.",
    overview: [
      "Tanvi IT helps organizations explore and adopt emerging technologies and innovative engineering approaches to address evolving mission requirements and complex business challenges.",
      "We support technology evaluation, research, prototyping, and proof-of-concept initiatives that enable organizations to assess new capabilities before making broader technology investments. Our focus is on identifying practical applications of emerging technologies, evaluating their feasibility, and translating innovation opportunities into solutions that deliver measurable organizational value.",
      "By combining technical expertise with a mission-focused approach, we help organizations explore new possibilities while considering integration requirements, security, scalability, governance, and long-term sustainability.",
    ],
    services: [
      {
        name: "Artificial Intelligence (AI) & Machine Learning (ML)",
        description:
          "Exploration and implementation support for AI/ML applications that enhance automation, analytics, and operational decision-making.",
      },
      {
        name: "Generative AI Solutions",
        description:
          "Evaluation and development support for responsible generative AI applications, including knowledge assistance, content processing, and intelligent information retrieval.",
      },
      {
        name: "Intelligent Automation",
        description:
          "Application of automation technologies to streamline repetitive workflows, improve productivity, and reduce manual effort.",
      },
      {
        name: "Robotic Process Automation (RPA)",
        description:
          "Automation of rule-based business processes and repetitive operational activities.",
      },
      {
        name: "Emerging Technology Assessments",
        description:
          "Evaluation of new technologies, platforms, and tools for applicability, feasibility, and organizational value.",
      },
      {
        name: "Research & Development",
        description:
          "Technical exploration and experimentation to identify innovative approaches to complex technology challenges.",
      },
      {
        name: "Proof of Concept (PoC) Development",
        description:
          "Development of prototypes and proof-of-concept solutions to validate technical feasibility and business value.",
      },
      {
        name: "Technology Prototyping & Integration",
        description:
          "Design and testing of innovative solutions and integration approaches within existing technology environments.",
      },
      {
        name: "Innovation Roadmaps",
        description:
          "Identification of technology opportunities and development of practical adoption strategies.",
      },
    ],
  },
];

export const outcomes = [
  { name: "Modernize", description: "Transform legacy applications and technology environments." },
  {
    name: "Optimize",
    description: "Improve performance, delivery, quality, and operational efficiency.",
  },
  { name: "Inform", description: "Turn complex data into actionable insight." },
  {
    name: "Innovate",
    description:
      "Evaluate emerging technologies and translate opportunities into practical solutions.",
  },
  {
    name: "Scale",
    description: "Build technology solutions that can evolve with changing requirements.",
  },
  {
    name: "Deliver with confidence",
    description: "Apply structured engineering and quality practices throughout the lifecycle.",
  },
];

export const howWeDeliver = [
  {
    step: "Understand",
    description:
      "Start with the mission, business need, technical environment, constraints, and desired outcome.",
  },
  {
    step: "Align",
    description: "Translate requirements into a practical technology and delivery approach.",
  },
  {
    step: "Engineer",
    description:
      "Apply experienced professionals, modern engineering practices, and fit-for-purpose technology.",
  },
  {
    step: "Validate",
    description:
      "Use testing, quality practices, and continuous feedback to improve solution reliability.",
  },
  {
    step: "Evolve",
    description:
      "Support continuous improvement as requirements, priorities, and technology change.",
  },
];

export const about = {
  hero: {
    eyebrow: "About Tanvi IT",
    headline: "Mission-Focused. Technology-Driven. Results-Oriented.",
    supporting:
      "Tanvi IT Solutions delivers mission-focused technology services that help government agencies and commercial enterprises modernize applications, strengthen digital infrastructure, harness data, and achieve measurable business and mission outcomes.",
    statement:
      "Tanvi IT Solutions Inc. is a technology and consulting company delivering innovative, scalable, and mission-focused IT solutions to government and commercial organizations. Since 2008, we have combined experienced professionals, technology expertise, and a commitment to trusted partnerships to help clients solve complex challenges and achieve meaningful outcomes.",
  },
  overview: [
    "Tanvi IT Solutions Inc. is a technology and consulting company headquartered in Chantilly, Virginia, serving government and commercial organizations with technology solutions designed around mission and business needs.",
    "Since our founding in 2008, Tanvi IT has focused on bringing together talented professionals, technology expertise, and innovative thinking to help organizations address complex IT challenges. Our capabilities span application modernization, data and analytics, cloud and DevSecOps, cybersecurity, enterprise architecture, software engineering, quality engineering, testing, and emerging technologies.",
    "Our approach goes beyond delivering technology. We seek to understand the broader mission, operational priorities, and strategic objectives of our clients so that the solutions we deliver create lasting value.",
  ],
  pullQuote:
    "We don't just deliver technology. We help clients turn technology into measurable outcomes.",
  approachIntro:
    "At Tanvi IT, we believe technology is most valuable when it solves real problems and advances the mission. We work collaboratively with our clients to understand their challenges, identify practical opportunities, and deliver solutions that improve performance, strengthen capabilities, and support long-term objectives.",
  approach: [
    {
      name: "Talent",
      description:
        "We bring together experienced professionals with the technical expertise, problem-solving mindset, and commitment required to deliver meaningful results.",
    },
    {
      name: "Technology",
      description:
        "We apply modern technologies, engineering practices, and innovative approaches to help organizations modernize, transform, and operate more effectively.",
    },
    {
      name: "Trust",
      description:
        "We build long-term relationships through transparency, accountability, responsiveness, and a commitment to our clients' success.",
    },
  ],
  whyTanvi: [
    {
      name: "Mission-focused",
      description:
        "We align technology solutions with the mission, operational priorities, and strategic objectives of our clients.",
    },
    {
      name: "Experienced professionals",
      description:
        "Our team brings technical expertise and practical experience across a broad range of IT disciplines.",
    },
    {
      name: "Innovation & agility",
      description:
        "We embrace modern technologies and adaptable delivery approaches to address evolving technology challenges.",
    },
    {
      name: "Long-term partnership",
      description:
        "We work alongside our clients as trusted advisors, focusing on sustainable value rather than short-term solutions.",
    },
  ],
  story: [
    "Tanvi IT was founded on a simple idea: technology should make a meaningful difference.",
    "Since 2008, we have continued to evolve our capabilities, strengthen our delivery practices, and invest in talented people who share our commitment to solving complex problems.",
    "What began with a focus on IT solutions and custom application development has grown into a broader technology and consulting capability supporting application modernization, data, cloud, DevSecOps, cybersecurity, enterprise architecture, software engineering, quality engineering, and emerging technologies.",
  ],
  promise: "The right people + the right technology + the right approach = better outcomes",
  closing: {
    headline:
      "Building Stronger Federal Partnerships Through Technology, Talent and Trusted Delivery.",
    body: "Whether you are modernizing a mission-critical application, transforming enterprise data, adopting cloud technologies, strengthening cybersecurity, or seeking a trusted technology partner, Tanvi IT brings the expertise and commitment to help move your mission forward.",
  },
};

export const leadershipIntro =
  "Tanvi IT is led by experienced technology and business professionals who bring decades of combined experience across technology, program delivery, business strategy, and organizational growth. Our leadership team provides the vision, expertise, and direction needed to deliver sustainable value to our clients and employees.";

export const leadership = [
  {
    name: "Nagoor Inaganti",
    role: "President",
    bio: "Nagoor Inaganti brings more than 20 years of professional experience across technology, project leadership, application development, testing, data analytics, GIS, networking, and security-related technologies. He holds a Master's degree in Computer Science and Entrepreneurship from Babson College, Massachusetts. As President of Tanvi IT Solutions, Nagoor provides strategic leadership and guides the company's growth, technology direction, and commitment to delivering high-quality outcomes for clients.",
    areas: [
      "Corporate Strategy",
      "Technology & Innovation",
      "Federal & Commercial IT",
      "Application Development",
      "Data & Analytics",
      "Program & Project Leadership",
    ],
  },
  {
    name: "Eswara Prasad Gatamaneni",
    role: "Vice President",
    bio: "Eswara Prasad Gatamaneni brings more than 25 years of IT experience spanning business strategy, technology delivery, sales, operations, and organizational growth. He holds a Bachelor's degree in Engineering from Madras University and plays a key role in shaping Tanvi IT's long-term business strategy and organizational direction. As Vice President, Prasad supports business development, delivery, operations, and the continued growth of Tanvi IT.",
    areas: [
      "Business Strategy",
      "Business Development",
      "Delivery & Operations",
      "Client Relationships",
      "Organizational Growth",
      "Technology Services",
    ],
  },
];

/**
 * Each credential carries its own icon key. The real certification marks are
 * copyrighted artwork we do not hold, so these stand in for them — but one
 * icon per credential, not the same tick seven times, because a reader should
 * be able to tell a security certificate from a socioeconomic one at a glance.
 *
 * NEEDS-CONTENT — the real badge artwork. The reference prints the issued
 * marks on each card and that is what gives their cards their weight. Add a
 * `badge` path here and the card renders the image instead of the icon; no
 * other change is needed.
 *
 * What to ask the client for, one PNG or SVG each, transparent background,
 * at least 400px on the long edge:
 *   ISO 9001:2015, ISO/IEC 20000-1:2018, ISO/IEC 27001:2013 — from the
 *     registrar that issued the certificate (BSI, DNV, TUV or similar); the
 *     mark is normally supplied with the certificate and carries the
 *     registrar's logo and the certificate number.
 *   CMMI-DEV Level 3, CMMI-SVC Level 3 — the appraisal badge from ISACA /
 *     the CMMI Institute, issued with the appraisal result.
 *   SBA 8(a) — the SBA program mark.
 *   SWaM — the Virginia DSBSD certificate mark.
 *
 * These are the certification bodies' trademarks, licensed to the holder for
 * the term of the certificate. Do not substitute lookalikes: a mark that is
 * not the issued one misrepresents the credential.
 */
export const v2Certifications = [
  { name: "ISO 9001:2015", detail: "Quality Management System", group: "Quality & process", icon: "quality" },
  { name: "ISO/IEC 20000-1:2018", detail: "IT Service Management", group: "Quality & process", icon: "service" },
  {
    name: "ISO/IEC 27001:2013",
    detail: "Information Security Management",
    group: "Quality & process",
    icon: "security",
  },
  { name: "CMMI-DEV Level 3", detail: "Development Process Maturity", group: "Quality & process", icon: "development" },
  { name: "CMMI-SVC Level 3", detail: "Services Process Maturity", group: "Quality & process", icon: "services" },
  { name: "SBA 8(a)", detail: "Small Business Development Program", group: "Federal / socioeconomic", icon: "federal" },
  {
    name: "SWaM Certified",
    detail: "Small, Women-Owned & Minority-Owned Business",
    group: "Federal / socioeconomic",
    icon: "ownership",
  },
];

export const certificationsIntro =
  "Tanvi IT maintains a commitment to disciplined processes, quality delivery, information security, and continuous improvement. Our certifications, appraisals, and socioeconomic credentials demonstrate our commitment to strong organizational and delivery practices.";

/** The About page's Joint Ventures section; each venture is a sub-section. */
export const jointVentures = {
  title: "Joint Ventures",
};

export const jointVenture = {
  id: "ta-federal",
  /** The client's wording for the sub-section and its menu link. */
  title: "TA Federal LLC and TA Federal 2 LLC SBA 8(a) Mentor-Protégé JV with AAC LLC",
  name: "TA Federal LLC and TA Federal 2 LLC",
  partners: "Tanvi IT Solutions Inc. + AAC LLC",
  url: "https://www.tafederal.com",
  body: [
    "TA Federal LLC and TA Federal 2 LLC both are an SBA-approved 8(a) Mentor–Protégé Joint Venture formed by Tanvi IT Solutions Inc. and AAC LLC. The partnership brings together complementary expertise in federal IT services, application development, modernization, and enterprise technology solutions to support the evolving needs of government customers.",
    "Through this collaboration, TA Federal combines Tanvi IT's strengths in application development and modernization with AAC's extensive experience in federal IT operations, infrastructure, and technology services. Together, the companies leverage their combined capabilities, technical expertise, and federal contracting experience to deliver mission-focused solutions to government agencies.",
    "As a joint venture, TA Federal is positioned to support federal customers with technology solutions that advance operational efficiency, strengthen IT capabilities, and help agencies achieve their mission objectives.",
  ],
};

/* ------------------------------------------------------------------ SEWP VI */

export const sewpVi = {
  overview:
    'The NASA SEWP (Solutions for Enterprise-Wide Procurement), pronounced "soup", provides the latest Information Technology, Communication, and Audio-Visual (ITC/AV) solutions and services for all Federal Agencies and their approved contractors. Created in 1993, SEWP I was the first Government-Wide Acquisition Contract (GWAC) in the federal acquisition space. Originally, the contract vehicle provided only technology products for NASA and all other agencies. SEWP has continually evolved over the past 30 years, expanding its scope to meet the requests of its customers. The SEWP vehicle represents acquisition innovation within the Federal Government. The program is self-funded through usage fees (0.34%) and provides all Federal agencies with acquisition support - more than 50,000 orders a year.',
  contract: [
    { term: "Contract number", detail: "80TECH26D0642" },
    { term: "Category", detail: "Category C — ITC/AV Mission-Based Services" },
    { term: "Category type", detail: "GWAC" },
    { term: "NAICS", detail: "541511 — Custom Computer Programming Services" },
    { term: "Period of performance", detail: "Nov 2026 – Oct 2036" },
    { term: "SEWP surcharge", detail: "0.34%" },
    { term: "UEI", detail: "VJHWCMQ1AVF5" },
  ],
  managers: [
    {
      role: "SEWP Program Manager",
      name: "Eswara Prasad Gatamaneni",
      phone: "(703) 574-2108",
      email: "prasad@tanviit.com",
    },
    {
      role: "SEWP Deputy Program Manager",
      name: "Nagoor Inaganti",
      phone: "(703) 260-6848",
      email: "nagoor@tanviit.com",
    },
    {
      role: "Quotes and Sales",
      name: "Nagoor Inaganti",
      phone: "(703) 260-6848",
      email: "nagoor@tanviit.com",
    },
    {
      role: "Warranty / Technical / Software / Post-Delivery Support",
      name: "Nagoor Inaganti",
      phone: "(703) 260-6848",
      email: "nagoor@tanviit.com",
    },
  ],
  /** Contract language — reproduce exactly, never paraphrase or reformat. */
  fairOpportunity: [
    "Contractors will be provided with a fair opportunity at the individual order level as appropriate per FAR Part 16.505(b), including the SEWP RFQ tools. No documentation for the order selection is required to be submitted with the order. All such documentation is to be maintained by The Issuing Procurement Office.",
    "The Contractor shall not market, quote or otherwise offer for sale, any IT Solution not listed under this contract, until the said solutions are included in the SEWP database of record, and available to all Government end-users. If the Government issues a Request For Information (RFI) as part of market research, the Contractor may provide items not yet listed on their SEWP contract as part of a market research quote if:",
    "1. all such items are clearly marked as not yet available on their SEWP contract; and",
    "2. the contractor submits a technology refreshment request to add those products to their contract If the Government issues a Request for Quote (RFQ) or a Market Research Request (MRR), the Contractor may only respond with items available on their Contract and the price of each item shall be the no greater than the price in Attachment F SEWP database of record at the time the quote is issued. If the Contractor has insufficient items on their contract to fully respond to the Formal RFQ, the Contractor must respond with a No Bid. Unless the RFQ Specifically allows for partial quote, the Contractor must respond fully to all the requirements specified in the RFQ.",
    "When submitting a quote to a government end-user, the contractor must clearly state the length of time the quote is valid. The contractor shall honor any order submitted within the stated time period of a quote.",
    "When responding to an RFI or RFQ issued from the NASA SEWP RFQ on-line quoting system, the Contractor must respond as outlined in Attachment C: Contract Holder User Manual (CHUM).",
    "Contract Holders are prohibited from using Government information posted on the NASA SEWP Contract Holder Only Page, such as RFQs, RFIs, etc., for purposes other than proposing on SEWP requirements. This includes Contract Holders providing third parties with SEWP information and requirements for the purpose of assisting companies that are not SEWP Contract Holders, with providing unsolicited proposals to meet agency requirements already posted to the NASA SEWP RFQ on-line quoting system.",
  ],
  scope: [
    "Tanvi IT's offerings are limited to services, labor categories, CLINs, pricing, and other offerings included in its executed contract and SEWP database of record.",
    "Product-only requirements are outside Category C. Hardware/software may be included only as ancillary supplies that are integral and necessary to the services solution.",
    "Category C order thresholds: up to $2M in Year 1 and $10M in Year 2, inclusive of options; restrictions are subject to removal beginning in Year 3 in accordance with the contract and NASA SEWP guidance.",
    "Agency Administrative Handling Fee is included in the total quoted prices and may not exceed 0.34%.",
    "Current NASA timing in this guide: anticipated ordering period November 1, 2026–October 31, 2036, subject to final NASA confirmation.",
    "Installation / Transition: Installation, configuration, integration, transition, and deployment are provided only when included in the applicable order and are coordinated with the ordering agency.",
    "Section 508 requirements are addressed as applicable to the solution and order deliverables.",
  ],
  ordering: [
    {
      step: "Define the requirement",
      description:
        "Objectives, users, locations, technical areas, deliverables, security/privacy, Section 508, period of performance, contract type, and evaluation criteria.",
    },
    {
      step: "Confirm Category C scope",
      description:
        "Ensure the requirement is mission/program-level and services-based; identify and justify any ancillary hardware/software and confirm the applicable threshold.",
    },
    {
      step: "Submit through NASA SEWP",
      description:
        "Use the NASA SEWP VI Quote Request Tool when applicable; select Category C / Group C1 and provide the SOW, instructions, evaluation factors, and attachments.",
    },
    {
      step: "Contact Tanvi IT",
      description:
        "For capability or scope discussions, contact the Program Manager or Deputy Program Manager. For an active request, provide the SEWP request number, due date, agency, scope, place of performance, contract type, security requirements, and submission instructions.",
    },
    {
      step: "Evaluate and award",
      description:
        "The ordering agency evaluates responses and issues the order under FAR 16.505 and agency procedures. Tanvi IT begins performance only after NASA SEWP PMO processing, SCN assignment, and transmission of the processed order.",
    },
  ],
  sewpContacts: [
    { label: "SEWP PMO hours", detail: "Mon–Fri, 7:30 AM – 6:00 PM (ET)" },
    { label: "Customer help desk", detail: "(301) 286-1478" },
    { label: "Email", detail: "help@sewp.nasa.gov" },
    { label: "Order submission", detail: "sewporders@sewp.nasa.gov" },
    { label: "Website", detail: "www.sewp.nasa.gov" },
  ],
  orderingGuide: {
    href: "/tanvi-it-sewp-vi-ordering-guide.pdf",
    version: "Version 1.0 | July 21, 2026",
  },
};

/* ------------------------------------------------------------- News, careers */

export const featuredNews = {
  title: "Tanvi IT Solutions Awarded NASA SEWP VI Category C Contract",
  dateline: "Chantilly, VA – June 22, 2026",
  body: [
    "Tanvi IT Solutions Inc. is pleased to announce that it has been awarded a contract under NASA's Solutions for Enterprise-Wide Procurement (SEWP) VI, Category C – IT Mission-Based Services.",
    "NASA SEWP VI is a government-wide acquisition vehicle designed to provide Federal agencies with streamlined access to innovative technology solutions and mission-focused IT services. Tanvi IT's Category C award expands its ability to support Federal customers with technology expertise and services aligned with evolving mission and operational requirements.",
    "The award represents an important milestone in Tanvi IT's continued growth as a Federal IT services provider and reinforces the company's commitment to delivering secure, scalable, innovative, and outcome-driven technology solutions.",
    "Through SEWP VI Category C, Tanvi IT Solutions is positioned to support Federal customers with IT mission-based services spanning application modernization, software engineering, cloud and DevSecOps, data and analytics, cybersecurity, enterprise architecture, quality engineering, and emerging technologies, consistent with the scope of its awarded contract.",
    "Tanvi IT looks forward to building on this achievement and partnering with Federal agencies to deliver technology solutions that strengthen mission capabilities, improve operational performance, and create lasting value.",
  ],
  quote: {
    text: "We are honored to be selected as a NASA SEWP VI Category C contract holder. This award reflects our team's commitment to technical excellence, collaborative delivery, and creating measurable value for our clients. We look forward to leveraging our capabilities and expertise to support Federal agencies in advancing their missions and achieving meaningful outcomes.",
    attribution: "Nagoor Inaganti, President of Tanvi IT Solutions",
  },
};

/**
 * Employee benefits, as supplied by the client for the Careers tab.
 *
 * The wording is theirs and deliberately hedged — "eligible employees",
 * "eligible dependents", and a 401(k) described as an opportunity to
 * contribute rather than a matched plan. Benefits copy is read as a promise,
 * so do not tighten it into something more definite than the source.
 *
 * NEEDS-CONTENT: the guide's icon list also names Employee Assistance
 * Programs, but no benefit of that name is described in the body, so it is
 * not published here. Send a description and it goes in.
 */
export const employeeBenefits = {
  headline: "Supporting our people at every stage",
  intro: [
    "At Tanvi IT Solutions, we recognize that our people are central to our success. We believe that supporting our employees means providing benefits that help them take care of their health, protect their families, and plan for their financial future.",
    "Our employee benefits program includes healthcare coverage, insurance protection, and retirement savings options designed to support employees and their eligible dependents.",
  ],
  items: [
    {
      name: "Medical insurance",
      icon: "medical",
      description:
        "Access medical coverage is designed to help employees manage healthcare needs and medical expenses.",
    },
    {
      name: "Dental insurance",
      icon: "dental",
      description:
        "Dental coverage helps employees maintain their oral health and access eligible dental care services.",
    },
    {
      name: "Vision insurance",
      icon: "vision",
      description: "Vision coverage to support routine eye care and eligible vision-related services.",
    },
    {
      name: "Disability insurance",
      icon: "disability",
      description:
        "Financial protection through disability insurance benefits in the event an eligible employee is unable to work due to a qualifying disability.",
    },
    {
      name: "Life insurance",
      icon: "life",
      description:
        "Life insurance coverage that provides financial protection for employees' designated beneficiaries.",
    },
    {
      name: "401(k) retirement plan",
      icon: "retirement",
      description:
        "An opportunity for eligible employees to contribute toward long-term retirement savings and build financial security for the future.",
    },
  ],
  investing: {
    heading: "Investing in our people",
    body: "At Tanvi IT, we value the contributions our employees make and recognize the importance of supporting them beyond their day-to-day responsibilities. Our benefits offerings are part of our commitment to creating a supportive workplace where employees can focus on their professional growth and personal well-being.",
  },
  closing: {
    heading: "Interested in joining Tanvi IT?",
    body: "Explore career opportunities and learn more about becoming part of our team.",
  },
} as const;

export const careers = {
  headline: "Build your future with Tanvi IT",
  body: "Great technology starts with great people. At Tanvi IT, we empower talented professionals to solve meaningful challenges, develop their skills, and contribute to solutions that make a difference. If you're driven by innovation, collaboration, and continuous growth, we'd love to have you on our team.",
  strapline: "Explore opportunities. Grow with us. Make an impact.",
};

/** Contact routes the homepage guide asks for. */
export const contactPaths = [
  {
    name: "Government",
    description:
      "Agency requirements, contract vehicle questions, SEWP VI and GSA MAS quotes, and capability discussions.",
  },
  {
    name: "Prime contractor",
    description: "Teaming, subcontracting and joint-venture opportunities through TA Federal.",
  },
  {
    name: "Commercial",
    description: "Technology consulting, modernization and delivery for commercial organizations.",
  },
];

/**
 * Customers. The homepage guide asks to retain the approved customer content
 * from the current website and to add relevant Federal customers and projects,
 * "including MHBE" — so MHBE leads the government group.
 *
 * NEEDS-CONFIRMATION: MHBE is read here as the Maryland Health Benefit
 * Exchange. Say otherwise and the label changes.
 */
export const customerGroups = [
  {
    heading: "Government & public sector",
    customers: [{ name: "MHBE", detail: "Maryland Health Benefit Exchange" }],
  },
  {
    heading: "Commercial & systems integrators",
    customers: [
      { name: "Deloitte", detail: "Deloitte Consulting LLP" },
      { name: "SWIFT", detail: "" },
      { name: "Leidos", detail: "" },
      { name: "Booz Allen Hamilton", detail: "" },
      { name: "PwC", detail: "" },
      { name: "TENEO", detail: "" },
      { name: "SAIC", detail: "" },
      { name: "Citi", detail: "" },
      { name: "KPMG", detail: "" },
      { name: "ManTech", detail: "" },
    ],
  },
];

/**
 * NAICS codes, each with the vehicle it sits on: 541511 from the SEWP VI
 * Category C ordering guide, 541519 from the GSA MAS contract.
 */
export const naicsCodes = [
  { code: "541511", title: "Custom Computer Programming Services", vehicle: "NASA SEWP VI" },
  { code: "541519", title: "Other Computer Related Services", vehicle: "GSA MAS" },
];

/**
 * Photographs used across the interior pages. Each was checked against the
 * section it illustrates before being assigned.
 */
export const v2Images = {
  team: {
    src: unsplash("photo-1522071820081-009f0129c71c"),
    alt: "Colleagues working together around a shared table",
  },
  people: {
    src: unsplash("photo-1521791136064-7986c2920216"),
    alt: "Colleagues shaking hands at the start of an engagement",
  },
  launch: {
    src: unsplash("photo-1457364887197-9150188c107b"),
    alt: "A rocket launch climbing through the sky",
  },
  capitol: {
    src: unsplash("photo-1483600516620-7254872369ae"),
    alt: "Classical columns of a federal building",
  },
  leaders: {
    src: unsplash("photo-1573496130141-209d200cebd8"),
    alt: "Two colleagues in a professional setting",
  },
  group: {
    src: unsplash("photo-1758691736975-9f7f643d178e"),
    alt: "A group of colleagues gathered together",
  },
  workstation: {
    src: unsplash("photo-1605379399642-870262d3d051"),
    alt: "A developer's workstation with code on screen",
  },
  security: {
    src: unsplash("photo-1558494949-ef010cbdcc31"),
    alt: "Rows of servers in a data center",
  },
  health: {
    src: unsplash("photo-1576091160550-2173dba999ef"),
    alt: "A clinician working at a laptop beside a stethoscope",
  },
  business: {
    src: unsplash("photo-1454165804606-c3d57bc86b40"),
    alt: "Colleagues reviewing figures together at a desk",
  },
};

/**
 * Who we serve, grouped into four sectors with a tab apiece — the structure
 * the reference uses for the same page, rather than one flat grid of ten
 * equal cards where nothing leads.
 *
 * Each tab names the industries it covers by slug; the page resolves them
 * against `industries` in site-content, so the industry names and summaries
 * stay written in exactly one place and the two sites cannot drift apart.
 */
export const sectorTabs = [
  {
    key: "government",
    tab: "Government",
    eyebrow: "Federal, state & local",
    title: "Modernizing the systems citizens rely on",
    lead:
      "Government agencies at every level are modernizing legacy systems while maintaining essential operations. We work within these operational constraints, modernizing systems where feasible while maintaining essential legacy capabilities and supporting agency ownership.",
    image: v2Images.capitol,
    industrySlugs: ["federal-government", "state-government", "local-government"],
  },
  {
    key: "defense",
    tab: "Defense & Intelligence",
    eyebrow: "National security",
    title: "Mission-critical delivery under real constraints",
    // NEEDS-CONFIRMATION: rewritten on 2 Dec 2026 in the plain style of the
    // client's other sector corrections; the client has not reviewed it yet.
    lead:
      "Defense and intelligence programs operate under strict security, accreditation and availability requirements. We deliver technology solutions designed to meet those requirements and support mission readiness.",
    image: v2Images.security,
    industrySlugs: ["defense-intelligence"],
  },
  {
    key: "health",
    tab: "Health",
    eyebrow: "Health & public benefit",
    title: "Secure, interoperable systems behind better care",
    lead:
      "Healthcare programs depend on secure and reliable information exchange across systems. We build the integrations, protections and interfaces that enable secure, interoperable information exchange across departments and healthcare providers.",
    image: v2Images.health,
    industrySlugs: ["healthcare"],
    // Customers shown as this sector's "Delivered for" evidence, by name
    // from customerGroups. Add others as the client confirms which sector
    // each engagement belongs to.
    customers: ["MHBE"],
  },
  {
    key: "commercial",
    tab: "Commercial",
    eyebrow: "Industry",
    title: "Delivery practices that travel beyond government",
    lead:
      "We apply disciplined engineering practices to regulated commercial environments where reliability, audit readiness and user experience are essential.",
    image: v2Images.business,
    industrySlugs: [
      "banking-financial-services",
      "education",
      "energy-utilities",
      "retail-ecommerce",
      "telecommunications",
    ],
  },
];

/**
 * Contract vehicle profiles. Tanvi IT holds exactly two vehicles: NASA SEWP VI
 * and GSA MAS. That is the client's written correction of Nov 2026, and it
 * replaces the earlier instruction that MAS had not been awarded.
 *
 * Deliberately absent, and not to be restored from an older deck:
 *   - OASIS+, Alliant 2, ITES-3S, SeaPort NxG, FAA eFAST and the cooperative
 *     routes (NASPO, OMNIA, Sourcewell, NCPA, HGACBuy). The client does not
 *     hold them.
 *   - 8(a) STARS III. Contract 47QTCB21D0382 belongs to TA Federal LLC, not
 *     to Tanvi IT Solutions Inc.
 *
 * `id` is the anchor on the contract vehicles page; `href` is the vehicle's
 * own page.
 */
export const vehicleProfiles = [
  {
    id: "sewp-vi",
    name: "NASA SEWP VI",
    kind: "Government-Wide Acquisition Contract (GWAC)",
    summary:
      "A multi-award GWAC for IT, communications and audio-visual solutions and services, open to every federal agency and their approved contractors. Tanvi IT holds Category C — IT mission-based services.",
    href: "/contract-vehicles/sewp-vi",
    facts: [
      { term: "Contract number", detail: "80TECH26D0642" },
      { term: "Category", detail: "Category C — ITC/AV Mission-Based Services" },
      { term: "Period of performance", detail: "Nov 2026 – Oct 2036" },
      { term: "NAICS", detail: "541511" },
      { term: "UEI", detail: "VJHWCMQ1AVF5" },
      { term: "Agency fee", detail: "0.34%" },
    ],
  },
  {
    id: "gsa-mas",
    name: "GSA MAS",
    kind: "GSA Multiple Award Schedule",
    // The client's own wording.
    summary:
      "Tanvi IT Solutions Inc. holds a GSA Multiple Award Schedule (MAS) contract, providing federal agencies and eligible state and local government entities with access to the company's IT services through the GSA procurement platform.",
    href: "/contract-vehicles/gsa-mas",
    facts: [
      { term: "Contract number", detail: "47QTCA27D0018" },
      { term: "Contract vehicle", detail: "GSA Multiple Award Schedule (MAS)" },
      { term: "Awarded SINs", detail: "541512 and 541611" },
      { term: "Pool", detail: "Small Business – MAS 8(a) Pool – Competitive" },
      { term: "NAICS", detail: "541519" },
      { term: "Current option period ends", detail: "October 28, 2031" },
      { term: "Ultimate contract end date", detail: "October 28, 2046" },
    ],
  },
];

/* ------------------------------------------------------------------ GSA MAS */

/**
 * The GSA MAS page, from the client's request of Dec 2026.
 *
 * SINs: the client asked (Dec 2026) for the IT SIN to read 541512, not
 * 54151S.
 */
export const gsaMas = {
  contract: [
    { term: "Contract number", detail: "47QTCA27D0018" },
    { term: "Contract vehicle", detail: "GSA Multiple Award Schedule (MAS)" },
    { term: "Awarded SINs", detail: "541512 and 541611" },
    { term: "Small business pool", detail: "Small Business – MAS 8(a) Pool – Competitive" },
    { term: "NAICS", detail: "541519 — Other Computer Related Services" },
    { term: "Current option period ends", detail: "October 28, 2031" },
    { term: "Ultimate contract end date", detail: "October 28, 2046" },
    { term: "UEI", detail: "VJHWCMQ1AVF5" },
  ],
  sins: [
    {
      code: "541512",
      title: "Information Technology Professional Services",
      offerings: [
        "Application development and modernization",
        "Systems integration",
        "Database design",
        "Network services",
        "Data management",
        "Software testing",
        "Quality assurance",
        "IT support",
      ],
    },
    {
      code: "541611",
      title:
        "Management and Financial Consulting, Acquisition and Grants Management Support, and Business Program and Project Management Services",
      offerings: [
        "Program and project management",
        "Business process improvement",
        "Management consulting",
        "Acquisition and grants management support",
        "Strategic planning",
        "Performance reporting",
      ],
    },
  ],
  quotes:
    "Contact Tanvi IT directly to discuss the requirements and request a quotation.",
  contact: {
    role: "GSA contact",
    name: "Nagoor Inaganti",
    phone: "(703) 260-6848",
    email: "nagoor@tanviit.com",
  },
  eLibrary: {
    label: "View Tanvi IT Solutions Inc. – GSA eLibrary Contractor Profile",
    href: "https://gsaelibrary.gsa.gov/ElibMain/contractorInfo.do?contractNumber=47QTCA27D0018&contractorName=TANVI+IT+SOLUTIONS+INC&executeQuery=YES",
  },
};

/** The contract number of each vehicle, for short listings. */
export const contractNumber = (vehicle: { facts: { term: string; detail: string }[] }) =>
  vehicle.facts.find((fact) => fact.term === "Contract number")?.detail ?? "";

/**
 * The client's wording for what the vehicles make possible. Kept as a claim of
 * possibility on purpose: an agency's own ordering rules still apply.
 */
export const vehiclesHeading = {
  title: "Access technology solutions through our contract vehicles",
  lead: "Agencies may be able to procure services through existing contract vehicles, subject to applicable ordering procedures.",
};

/** The identifiers a contracting officer asks for first. */
export const buyerSnapshot = [
  { term: "UEI", detail: "VJHWCMQ1AVF5" },
  { term: "NAICS", detail: "541511 · 541519" },
  { term: "Contract vehicles", detail: "NASA SEWP VI · GSA MAS" },
  { term: "Business status", detail: "Small business · SBA 8(a) certified" },
  { term: "Appraisals", detail: "CMMI-DEV L3 · CMMI-SVC L3" },
  { term: "Certifications", detail: "ISO 9001 · ISO/IEC 20000-1 · ISO/IEC 27001" },
];

/** How a requirement reaches award, whichever vehicle it travels on. */
export const howToBuy = [
  {
    step: "Define the requirement",
    description:
      "Objectives, users, technical areas, deliverables, security and Section 508 needs, period of performance and evaluation criteria.",
  },
  {
    step: "Pick the route",
    description:
      "NASA SEWP VI or GSA MAS. If you are not sure which fits, we will tell you which applies — and say so if neither does.",
  },
  {
    step: "Talk to us early",
    description:
      "Send the request number, due date, agency, scope and submission instructions. For SEWP VI, that goes to the program manager named on the ordering page.",
  },
  {
    step: "Evaluate and award",
    description:
      "Your office evaluates responses and issues the order under the vehicle's ordering procedures and your agency's own. Work starts once the processed order is transmitted.",
  },
];

/**
 * The story as milestones. Only points the supplied documents support: the
 * founding year, what the company began doing, how the capability widened,
 * the SEWP VI award with its announced date, and the GSA MAS contract.
 *
 * NEEDS-CONFIRMATION: the MAS entry is dated 2026 from its contract number:
 * the "27" in 47QTCA27D0018 is fiscal year 2027, which opened on 1 Oct 2026.
 *
 * NEEDS-CONTENT: further dated milestones — first federal award, each ISO and
 * CMMI appraisal, the TA Federal joint venture — would make this a fuller
 * timeline.
 */
export const storyMilestones = [
  {
    year: "2008",
    title: "Founded",
    detail:
      "Tanvi IT was founded on a simple idea: technology should make a meaningful difference.",
  },
  {
    year: "Early years",
    title: "IT solutions and custom applications",
    detail:
      "Our work began with IT solutions and custom application development for government and commercial clients.",
  },
  {
    year: "Since",
    title: "Our capabilities expand",
    detail:
      "Application modernization, data, cloud and DevSecOps, cybersecurity, enterprise architecture, software and quality engineering, and emerging technologies.",
  },
  {
    year: "2026",
    title: "NASA SEWP VI Category C",
    detail:
      "Awarded contract 80TECH26D0642 for IT mission-based services, opening a route for every federal agency.",
  },
  {
    year: "2026",
    title: "GSA Multiple Award Schedule (MAS) Award",
    detail:
      "Tanvi IT Solutions Inc. holds a GSA Multiple Award Schedule (MAS) contract, 47QTCA27D0018, providing federal agencies and eligible state and local government entities with access to the company's IT services through the GSA procurement platform.",
  },
];

/** Direct contacts for the leadership team, as published in the SEWP VI guide. */
export const leadershipContacts: Record<string, { email: string; phone: string }> = {
  "Nagoor Inaganti": { email: "nagoor@tanviit.com", phone: "(703) 260-6848" },
  "Eswara Prasad Gatamaneni": { email: "prasad@tanviit.com", phone: "(703) 574-2108" },
};
