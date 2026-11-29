/*
 * Site content for askverma.com
 * ------------------------------------------------------------
 * Edit this file to add or change experience, projects and skills.
 * The layout (index.html / app.js) reads everything from here.
 *
 * Any string that starts with "TODO" is treated as a gap: it is
 * NOT shown on the page, but stays here so you can fill it in.
 *
 * Project categories (used by the filter row):
 *   "Architecture", "Data/Streaming", "AI", "Automation"
 */

var SITE_DATA = {
  // Used for search-engine structured data (JSON-LD).
  profile: {
    name: "Ashish Kumar Verma",
    alternateNames: ["Ashish Verma"],
    jobTitle: "Solutions Architect & Engineering Leader",
    description: "Solutions Architect and engineering leader with 13+ years building enterprise Java systems: cloud migration and modernization on GCP and AWS, microservices, event-driven architecture with Kafka, and AI/LLM systems.",
    url: "https://askverma.com/",
    email: "contact@askverma.com",
    image: "https://askverma.com/og-image.png",
    sameAs: [
      "https://www.linkedin.com/in/ashishverma786",
      "https://github.com/kumarvashish"
    ]
  },

  experience: [
    {
      company: "Sabre Corporation",
      role: "Senior Technical Lead",
      start: "Feb 2022",
      end: "Present",
      bullets: [
        "Defined the target cloud-native architecture and migration path for Fares Manager, a core airline pricing and fare-filing platform, moving from an on-prem monolith to GCP; led a team of 6.",
        "Delivered a 60% cloud cost reduction through GCP-native cost controls, right-sized provisioning and Terraform-based infrastructure as code.",
        "Upgraded the platform from Java 8 to Java 17 and sequenced migration module by module to avoid disruption to live pricing operations."
      ]
    },
    {
      company: "Mitsubishi UFJ Financial Group (MUFG) / GE",
      role: "Senior Development Lead",
      start: "Nov 2016",
      end: "Feb 2022",
      bullets: [
        "Led 9 engineers on MUFG's global trade finance platform (TPS), delivering invoice-financing workflows that paid ~90 North American suppliers early, processing up to $10M per day.",
        "Designed a modular Jenkins CI/CD pipeline that reduced manual release intervention by 80%.",
        "Introduced Splunk-based logging and proactive instrumentation, cutting defect leakage by 30%."
      ]
    },
    {
      company: "Infosys (client: Cisco)",
      role: "Senior Systems Engineer",
      start: "Oct 2015",
      end: "Nov 2016",
      bullets: [
        "Designed and built the advanced contract search module for Cisco's Enterprise Contract Lifecycle Management system, improving response time and accuracy on high-volume data.",
        "Built the REST APIs behind search and integrated them with the contract dashboard."
      ]
    },
    {
      company: "IGATE Global Solutions (client: GE)",
      role: "Senior Software Engineer",
      start: "May 2013",
      end: "Oct 2015",
      bullets: [
        "Developed AutoCAT, a turbine outage calculation and tracking platform for GE Power Generation Services (Core Java, Spring, JSP, Oracle).",
        "Owned monthly release deployments, enhancements and automation of key application workflows."
      ]
    }
  ],

  projects: [
    /* ---------------- Professional ---------------- */
    {
      title: "Fares Manager Migration & Modernization",
      context: "Sabre Corporation",
      categories: ["Architecture"],
      problem: "A core, global airline pricing application ran as an expensive on-prem Java monolith that was hard to scale and evolve.",
      details: [
        "Started discovery-first: mapped modules, dependencies and data flows before committing to a target design.",
        "Defined a cloud-native target architecture on GCP (Spring Boot microservices, Spring Cloud, Kubernetes) and a module-by-module roadmap ordered from low to high complexity.",
        "Provisioned infrastructure with Terraform and upgraded the codebase from Java 8 to Java 17."
      ],
      stack: ["Java 17", "Spring Boot", "Spring Cloud", "GCP", "Terraform", "Kubernetes", "Docker", "Apache Camel", "MongoDB", "Oracle"],
      role: "Senior Technical Lead; owned target architecture and modernization roadmap (team of 6)",
      outcome: "60% cost reduction; migration with minimal disruption to live pricing operations.",
      links: []
    },
    {
      title: "TPS Web / TPS Funding",
      context: "MUFG",
      categories: ["Architecture", "Data/Streaming"],
      problem: "Supplier payments across geographies needed an automated, end-to-end lifecycle integrated with downstream banking systems.",
      details: [
        "Delivered payment lifecycle and disbursement workflows, including invoice financing that pays suppliers early on approved invoices (ahead of 30/60/90-day terms).",
        "Integrated with banking systems through secure REST APIs and Kafka-based asynchronous events.",
        "Built a modular Jenkins CI/CD pipeline and Splunk-based observability."
      ],
      stack: ["Java", "Spring Boot", "Spring Batch", "Spring Cloud", "Hibernate", "Kafka", "AWS", "Jenkins", "Splunk"],
      role: "Software Development Lead; led 9 engineers and owned design through deployment",
      outcome: "~90 suppliers paid early, up to $10M/day; 80% less manual release work; 30% lower defect leakage.",
      links: []
    },
    {
      title: "ECLM Nextgen: Contract Search",
      context: "Infosys for Cisco",
      categories: ["Architecture"],
      problem: "Searching a high-volume contract repository was slow and returned imprecise results.",
      details: [
        "Designed and implemented the advanced contract search module.",
        "Exposed search through REST APIs consumed by the contract dashboard."
      ],
      stack: ["Java", "Spring MVC", "Hibernate", "REST"],
      role: "Developer; designed the search module",
      outcome: "Faster response times and more accurate results on high-volume datasets.",
      links: []
    },

    /* ---------------- Personal / hands-on labs ---------------- */
    {
      title: "Contract Manager DR Drill",
      context: "Disaster recovery",
      categories: ["Architecture"],
      problem: "Prove that a business-critical application can fail over to a second GCP region with its data intact.",
      details: [
        "Primary deployment in GCP us-central1 with a warm secondary in us-east4.",
        "Oracle GoldenGate replicates the Oracle database from the primary to the secondary region.",
        "Drill covers failover to us-east4, application and data validation, and failback to the primary region."
      ],
      stack: ["GCP", "Oracle", "Oracle GoldenGate", "Multi-region DR"],
      role: "TODO: your role (e.g. designed and ran the drill)",
      outcome: "TODO: drill result (e.g. achieved RTO / RPO)",
      links: []
    },
    {
      title: "NetFare Load Balancing",
      context: "Scalability",
      categories: ["Architecture"],
      problem: "A single Linux backend was a single point of failure and a capacity ceiling.",
      details: [
        "Scaled the backend horizontally from one Linux host to two VMs.",
        "Placed both VMs behind a load balancer with health checks so traffic is shared and an unhealthy node is taken out of rotation."
      ],
      stack: ["Linux", "Load balancer", "VMs", "Health checks"],
      role: "TODO: your role",
      outcome: "TODO: measured outcome (e.g. throughput, availability)",
      links: []
    },
    {
      title: "SQL Server to MongoDB Migration",
      context: "Data migration",
      categories: ["Data/Streaming"],
      problem: "Move a relational SQL Server data model to MongoDB without losing data or breaking consumers.",
      details: [
        "Redesigned relational tables as document models shaped around the application's access patterns.",
        "Built extract, transform and load steps from SQL Server into MongoDB collections.",
        "Validated migrated data against the source before cut-over."
      ],
      stack: ["SQL Server", "MongoDB", "Java"],
      role: "TODO: your role",
      outcome: "TODO: outcome (e.g. data volume migrated, performance change)",
      links: []
    },
    {
      title: "Apache Camel Data Load Module",
      context: "Integration",
      categories: ["Data/Streaming", "Automation"],
      problem: "Incoming data files needed to be picked up and processed by the right handler automatically.",
      details: [
        "Camel file route polls an inbound directory for new files.",
        "Header-based routing (content-based router) dispatches each file to the matching Java handler.",
        "New file types are supported by adding a handler and a routing rule, not by changing the pipeline."
      ],
      stack: ["Apache Camel", "Java", "Spring Boot"],
      role: "TODO: your role",
      outcome: "TODO: outcome",
      links: []
    },
    {
      title: "Kafka Streaming Pipelines",
      context: "Real-time data",
      categories: ["Data/Streaming"],
      problem: "Ingest and process live, high-frequency external data feeds reliably.",
      details: [
        "Ship tracking: consumes live vessel position (AIS) messages from AISStream and publishes them to Kafka topics for downstream consumers.",
        "Stock prices: streams live market ticks from Zerodha into Kafka for processing and analysis.",
        "Producers and consumers are decoupled by topics, so new consumers can be added without touching ingestion."
      ],
      stack: ["Apache Kafka", "Java", "AISStream", "Zerodha API"],
      role: "Designer and builder (personal project)",
      outcome: "TODO: outcome (e.g. messages/sec, what you built on top)",
      links: ["TODO: GitHub repo URL"]
    },
    {
      title: "Local Private RAG System",
      context: "AI / LLM",
      categories: ["AI"],
      problem: "Ask questions over private documents without sending any data to a third-party cloud service.",
      details: [
        "Runs entirely on a Mac Mini M4: local LLM, local embeddings and a local vector store.",
        "Documents are chunked, embedded and indexed; answers are generated from retrieved passages.",
        "No document content leaves the machine."
      ],
      stack: ["RAG", "Local LLM", "Embeddings", "Vector store", "Mac Mini M4"],
      role: "Designer and builder (personal project)",
      outcome: "TODO: outcome (e.g. models used, document volume)",
      links: ["TODO: GitHub repo URL"]
    },
    {
      title: "LinkedIn Job Scraper Automation",
      context: "Workflow automation",
      categories: ["Automation"],
      problem: "Tracking relevant job postings by hand across LinkedIn is slow and easy to miss.",
      details: [
        "n8n workflow triggers Apify actors to collect LinkedIn job postings for saved searches.",
        "Results are cleaned and written to a Notion database and a Google Sheet for tracking."
      ],
      stack: ["n8n", "Apify", "Notion", "Google Sheets"],
      role: "Designer and builder (personal project)",
      outcome: "TODO: outcome (e.g. postings tracked, time saved)",
      links: []
    }
  ],

  skills: [
    {
      group: "Architecture & Cloud",
      items: ["Solution Architecture", "Cloud Migration & Modernization", "Microservices", "Event-driven Architecture", "REST API Design", "Disaster Recovery", "GCP", "AWS"]
    },
    {
      group: "Backend (Java, Spring)",
      items: ["Java 8–17", "Spring Boot", "Spring MVC", "Spring Batch", "Spring Cloud", "Hibernate", "Apache Camel", "JUnit", "Mockito", "Maven"]
    },
    {
      group: "Data & Messaging",
      items: ["Apache Kafka", "MongoDB", "Oracle", "SQL Server", "Oracle GoldenGate"]
    },
    {
      group: "AI / LLM",
      items: ["RAG", "Local LLMs", "GitHub Copilot", "ChatGPT", "Gemini", "NotebookLM"]
    },
    {
      group: "DevOps",
      items: ["Terraform", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Groovy", "Armada", "Git", "Bitbucket", "Splunk", "Cloud Logging", "n8n"]
    },
    {
      group: "Leadership",
      items: ["Leading teams of 6–10 engineers", "Architecture & design reviews", "Code quality standards", "Requirements to technical design", "Partnering with Product Owners & BAs", "Code reviews & technical guidance"]
    }
  ],

  certifications: [
    /* TODO: add certifications, e.g. { name: "", issuer: "", year: "" } */
  ],

  education: [
    { degree: "B.Tech, Computer Science", school: "Amity University, Lucknow Campus" }
  ]
};

if (typeof window !== "undefined") window.SITE_DATA = SITE_DATA;
if (typeof module !== "undefined") module.exports = SITE_DATA;
