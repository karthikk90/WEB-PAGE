import React, { useEffect, useState } from "react";

const resumeUrl = "/Karthik_Kovvada_2026_Resume.docx";

const experience = [
  {
    company: "Align Technology",
    role: "Senior DevOps Engineer",
    dates: "Jul 2025 – Oct 2026",
    summary:
      "Owned CIAM infrastructure engineering, security governance and production operations across Ping Identity Services, Auth0 and WSO2. Led cloud modernization, cost optimization, secure CI/CD and AI-assisted engineering initiatives.",
  },
  {
    company: "OWIT Global Services Pvt. Ltd.",
    role: "Senior DevOps Lead",
    dates: "Aug 2024 – Oct 2024",
    summary:
      "Led infrastructure automation and DevSecOps initiatives across AWS and Microsoft Azure, standardizing provisioning, deployment and security controls while mentoring engineers.",
  },
  {
    company: "Nityo Infotech",
    role: "Senior DevOps Consultant",
    dates: "Feb 2024 – Jul 2024",
    summary:
      "Client: Infosys · End client: HSBC · WPB-GCM-UAE. Engineered secure cloud infrastructure and embedded DevSecOps controls into enterprise delivery workflows.",
  },
  {
    company: "EnSoftek Solutions India Pvt. Ltd.",
    role: "DevOps Manager",
    dates: "Mar 2023 – Dec 2023",
    summary:
      "Managed engineering delivery, container image lifecycle, registry administration and secure release standardization; mentored engineers and standardized cloud security practices.",
  },
  {
    company: "IINFOCOMM IT SERVICES",
    role: "DevOps Engineer",
    dates: "Jan 2017 – Mar 2023",
    summary:
      "Automated AWS and Azure infrastructure provisioning, configuration management and CI/CD with Jenkins, Git and Ansible. Worked with Agile teams to resolve deployment bottlenecks and maintain reliability.",
  },
  {
    company: "Lakshmi Chemtech",
    role: "Maintenance Engineer",
    dates: "Aug 2013 – Sep 2016",
    summary:
      "Administered Windows and Linux systems, security patching, monitoring and maintenance; supported IBM Db2 and WebSphere and developed system recovery and business continuity procedures.",
  },
];

const projects = [
  {
    name: "Ping Identity Services (Ping IS)",
    client: "Align Technology",
    dates: "Dec 2025 – Oct 2026",
    category: "Identity",
    tags: ["AWS EKS", "Bamboo", "SonarQube", "Ping Identity"],
    intro: "Built the platform foundation and enabled business-unit onboarding.",
    details: [
      "Owned infrastructure from scratch through production onboarding on AWS EKS hybrid clusters, including provisioning, configuration, image-builder repositories and platform integration.",
      "Configured Ping Identity authentication and standardized Bamboo CI/CD workflows with SonarQube quality gates.",
    ],
  },
  {
    name: "Auth0 CIAM Platform",
    client: "Align Technology",
    category: "Identity",
    tags: ["Auth0", "AWS EKS", "Terraform", "Terragrunt", "AWS WAF"],
    intro: "Managed CIAM infrastructure, security controls and production reliability.",
    details: [
      "Managed AWS EKS environments and Terraform/Terragrunt modules for S3, CloudFront, Route 53, Lambda and DynamoDB; implemented Bamboo dry-run validation.",
      "Expanded AWS WAF managed-rule coverage and monitored a COUNT-mode rollout; validated blocking of 74 of 74 test paths across two domains.",
      "Diagnosed production OOMKilled incidents involving 32 container restarts and addressed resource requests, limits and HPA configuration.",
      "Decommissioned six unused Route 53 hosted zones after DNS query analysis; investigated Wiz findings and hardened ECR permissions.",
    ],
  },
  {
    name: "WSO2 Identity Platform",
    client: "Align Technology",
    category: "Identity",
    tags: ["WSO2", "Terraform", "AWS China", "WAF"],
    intro: "Supported identity infrastructure, security hardening and migration work.",
    details: [
      "Supported WSO2 infrastructure provisioning and security hardening, including Terraform modules for bastion hosts and Auto Scaling groups in AWS China environments.",
      "Analyzed seven WSO2 custom WAF rules for Auth0 protection and supported WSO2-to-Ping migration initiatives.",
    ],
  },
  {
    name: "AWS Graviton Migration",
    client: "Align Technology",
    dates: "Oct 2025 – Feb 2026",
    category: "Cloud",
    tags: ["AWS Graviton", "ARM64", "AMD64", "Karpenter", "Docker"],
    intro: "Advanced ARM-based compute adoption across application workloads.",
    details: [
      "Collaborated with AWS engineers on ARM-based compute adoption, Karpenter provisioning and hybrid node groups.",
      "Built ARM64/AMD64 Docker images for 50+ applications; Karpenter evaluation reported 27% cost savings.",
    ],
  },
  {
    name: "AI-Driven DevOps Transformation",
    client: "Align Technology",
    dates: "Jul 2025 – Oct 2026",
    category: "Automation",
    tags: ["Claude Code", "Cursor", "Kiro", "Agentic AI"],
    intro: "Led an engineering team adopting AI-assisted SDLC automation.",
    details: [
      "Led a 12-member engineering team in adopting Claude Code, Cursor, Kiro and agentic AI for SDLC automation.",
      "Engineered and deployed six internal applications to streamline workflows and reduce manual intervention.",
    ],
  },
  {
    name: "Bitbucket-to-GitHub Migration",
    client: "Align Technology",
    dates: "Jul 2025 – Oct 2025",
    category: "Automation",
    tags: ["Bitbucket", "GitHub", "Bamboo", "SonarQube"],
    intro: "Modernized repository workflows and CI/CD practices.",
    details: [
      "Rationalized and migrated repositories, configured cross-repository service connections and engineered Bamboo pipelines with SonarQube analysis.",
      "Mentored engineers on source control and CI/CD best practices.",
    ],
  },
  {
    name: "Identity Management (IDM) Platform",
    client: "Allied World & SENECA",
    dates: "Aug 2024 – Oct 2024",
    category: "Identity",
    tags: ["AWS ECS", "Terraform", "Python", "Jenkins"],
    intro: "Led secure AWS infrastructure and repeatable release automation.",
    details: [
      "Led secure AWS infrastructure using ECS, EFS, Lambda, NLB and Route 53; automated provisioning with Terraform and Python.",
      "Designed Jenkins pipelines for standardized builds, deployments and release management.",
    ],
  },
  {
    name: "WPB-GCM-UAE Cloud & DevSecOps",
    client: "HSBC",
    dates: "Feb 2024 – Jul 2024",
    category: "Cloud",
    tags: ["AWS", "IAM", "Lambda", "VPC", "Terraform"],
    intro: "Engineered secure cloud infrastructure and integrated delivery controls.",
    details: [
      "Engineered AWS infrastructure with IAM, Lambda and VPC security controls; automated provisioning using Terraform.",
      "Integrated security scanning and compliance validation into CI/CD workflows.",
    ],
  },
  {
    name: "Enterprise CI/CD Automation",
    client: "DrCloud EHR",
    dates: "Mar 2023 – Dec 2023",
    category: "Automation",
    tags: ["Jenkins", "Ansible", "Docker", "SonarQube", "Checkmarx"],
    intro: "Standardized application delivery across development, QA and production.",
    details: [
      "Redesigned Git branching and automated development, QA and production deployments using Jenkins and Ansible.",
      "Containerized applications with Docker and integrated SonarQube and Checkmarx quality and security controls.",
    ],
  },
  {
    name: "Cloud-Native Deployment Automation",
    client: "Alef",
    dates: "Apr 2021 – Feb 2023",
    category: "Cloud",
    tags: ["Jenkins", "Ansible", "Docker", "Kubernetes", "AWS Lambda"],
    intro: "Automated provisioning, Kubernetes deployment and operations.",
    details: [
      "Engineered Jenkins pipelines, automated server provisioning with Ansible and Docker, and orchestrated Kubernetes deployments.",
      "Implemented event-driven operational automation using AWS Lambda.",
    ],
  },
  {
    name: "Application Delivery & Containerization",
    client: "Florish",
    dates: "Aug 2020 – Mar 2021",
    category: "Automation",
    tags: ["Git", "Jenkins", "Ansible", "Docker"],
    intro: "Built application delivery pipelines and containerized workloads.",
    details: [
      "Built Git, Jenkins and Ansible delivery pipelines; containerized applications with Docker and integrated security tooling.",
    ],
  },
  {
    name: "Voter Management System",
    client: "Client: Rahul Chanti",
    dates: "Nov 2019 – Jul 2020",
    category: "Cloud",
    tags: ["Jenkins", "Docker", "GCP"],
    intro: "Supported deployment workflows and cloud integrations.",
    details: [
      "Maintained Jenkins pipelines and Docker deployments; supported GCP integrations and deployment troubleshooting.",
    ],
  },
  {
    name: "Bright House Financial",
    client: "Cloud Infrastructure & Operations",
    dates: "Apr 2018 – Oct 2019",
    category: "Cloud",
    tags: ["Linux", "AWS EC2", "Amazon S3"],
    intro: "Managed Linux infrastructure and AWS resource provisioning.",
    details: [
      "Managed Linux infrastructure, automated build and deployment workflows, and provisioned AWS EC2 and S3 resources.",
    ],
  },
];

const skillGroups = [
  {
    title: "Cloud & infrastructure",
    items:
      "AWS, Microsoft Azure, GCP, EC2, S3, VPC, IAM, Lambda, DynamoDB, CloudFront, Route 53, ALB/NLB, Transit Gateway, Azure VMs, VNet, NSG, Azure Firewall, Application Gateway, Storage, Azure Policy",
  },
  {
    title: "DevOps & automation",
    items:
      "Terraform, Terragrunt, Ansible, ARM Templates, Bicep, Bamboo, Jenkins, GitHub Actions, Azure DevOps Pipelines, Git, Bitbucket",
  },
  {
    title: "Containers & Kubernetes",
    items:
      "Amazon EKS, Azure AKS, Kubernetes, Docker, Helm, Karpenter, HPA, KEDA, ECS, Amazon ECR, Azure ACR",
  },
  {
    title: "Identity & security",
    items:
      "Ping Identity Services (Ping IS), Auth0, WSO2, Microsoft Entra ID, Azure AD B2C, OAuth 2.0, OIDC, SAML, JWT, SSO, MFA, AWS WAF, Wiz, TLS, SonarQube, Checkmarx, Key Vault",
  },
  {
    title: "Observability & SRE",
    items:
      "Splunk, Dynatrace, SignalFx, Prometheus, Grafana, CloudWatch, Azure Monitor, Log Analytics, incident management, RCA, DR/BCP",
  },
  {
    title: "Programming, scripting & image engineering",
    items:
      "Python, Bash, PowerShell, Groovy, YAML, Claude Code, Cursor, Kiro, agentic AI, AWS EC2 Image Builder, Azure VM Image Builder, Azure Compute Gallery, Packer, Graviton, ARM64, AMD64",
  },
];

const achievements = [
  {
    metric: "74 / 74",
    label: "WAF test paths validated",
    note: "Blocking validated across two domains during an AWS WAF COUNT-mode rollout.",
  },
  {
    metric: "50+",
    label: "Applications with multi-architecture images",
    note: "Built ARM64/AMD64 Docker images as part of the Graviton migration.",
  },
  {
    metric: "27%",
    label: "Cost savings reported",
    note: "Reported by the Karpenter evaluation; not presented as a measured realized saving.",
  },
  {
    metric: "12",
    label: "Engineers on AI adoption",
    note: "Led a 12-member team adopting AI-assisted SDLC automation.",
  },
  {
    metric: "6",
    label: "Internal applications deployed",
    note: "Engineered and deployed to streamline workflows and reduce manual intervention.",
  },
  {
    metric: "6",
    label: "Unused hosted zones decommissioned",
    note: "Route 53 zones removed following DNS query analysis.",
  },
];

const filters = ["All", "Identity", "Cloud", "Automation"];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  });
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = document.querySelectorAll("#about, #journey, #projects, #skills, #contact");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("crawl-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach((section) => {
      section.classList.add("crawl-ready");
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#101924" : "#f5f7f5",
    );
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      <div className="space-intro" aria-hidden="true">
        <div className="intro-photo" />
        <div className="space-intro-crawl">
          <p>INTRODUCING</p>
          <h2>KARTHIK KOVVADA</h2>
          <p>BUILDING SECURE, SCALABLE PLATFORMS.<br />AUTOMATING WHAT'S NEXT.</p>
        </div>
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Karthik Kovvada, home">
          <span className="wordmark-mark">KK</span>
          <span>Karthik Kovvada</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span className="sr-only">{menuOpen ? "Close" : "Open"} navigation</span>
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} id="main-navigation" aria-label="Main navigation">
          {[['#about', 'About'], ['#journey', 'Journey'], ['#projects', 'Projects'], ['#skills', 'Expertise'], ['#contact', 'Contact']].map(([href, label]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
        >
          <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> CLOUD · DEVSECOPS · CIAM</p>
            <img className="hero-photo" src="/karthik-2026.jpeg" alt="Karthik Kovvada" />
            <h1>
              Karthik
              <br />
              <span>Kovvada</span>
            </h1>
            <p className="hero-title">
              13+ yrs Senior DevSecOps &amp; Cloud Delivery Leader | PMP®, SAFe PMPO® Certified | Infra Automation Expert | IDM | AWS | Azure | GCP | Terraform | Terragrunt | Kubernetes | Secure, Scalable CI/CD for BFSI, Healthcare &amp; Fintech Enterprises
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-quiet" href="#contact">
                Get in touch <ArrowIcon diagonal />
              </a>
            </div>
            <a className="resume-link" href={resumeUrl} download>
              <span className="download-icon" aria-hidden="true">↓</span>
              Download résumé <span className="resume-format">DOCX · 2026</span>
            </a>
          </div>

          <div className="hero-art platform-card">
            <div className="platform-card-top"><span>● &nbsp; ● &nbsp; ●</span><span>PLATFORM / OVERVIEW</span></div>
            <div className="devops-infinity" role="img" aria-label="DevOps infinity loop"><svg viewBox="0 0 240 120" aria-hidden="true"><path d="M120 60 C96 26 77 17 55 25 C25 35 25 85 55 95 C77 103 96 94 120 60 C144 26 163 17 185 25 C215 35 215 85 185 95 C163 103 144 94 120 60 Z" /></svg><span>DEV</span><span>OPS</span></div>
            <p className="platform-prompt">$ build --secure --scale</p>
            <p className="platform-heading">Engineering<br /><span>confidence.</span></p>
            <p className="platform-copy">Cloud foundations. Identity. Automation. Built for the moments that matter.</p>
            <div className="platform-tags"><span>AWS</span><span>AZURE</span><span>GCP</span><span>KUBERNETES</span><span>TERRAFORM</span><span>PING IS</span><span>AUTH0</span><span>WSO2</span><span>CIAM</span><span>CLAUDE CODE</span><span>CURSOR</span><span>KIRO</span><span>OLLAMA</span><span>HUGGING FACE</span><span>AGENTIC AI</span></div>
            <div className="platform-bottom"><span>INCEPTION<br />TO PRODUCTION</span><span className="platform-status">● &nbsp; ALWAYS BUILDING</span></div>
          </div>

          <div className="hero-foot">
            <span>BASED IN INDIA</span>
            <a href="#journey">Scroll to explore <span aria-hidden="true">↓</span></a>
            <span>BUILDING FOR RELIABILITY <i /></span>
          </div>
        </section>

        <section className="intro-band" id="about">
          <div className="section-wrap intro-grid">
            <p className="section-kicker">01 / ABOUT</p>
            <div>
              <h2 className="intro-heading">
                I build the platforms that keep
                <span> critical services moving.</span>
              </h2>
              <p className="intro-copy">
                My work connects infrastructure engineering with the people and
                processes behind reliable delivery. From identity platforms to
                cloud modernization, I focus on making complex systems easier to
                operate, secure and evolve. I also help teams adopt thoughtful
                automation and AI-assisted ways of working.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="journey">
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / CAREER JOURNEY</p>
              <h2>Experience, <span>in motion.</span></h2>
            </div>
            <p className="section-aside">Six roles · 2013—2026</p>
          </div>
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-content">
                  <div className="timeline-title-row">
                    <div>
                      <h3>{job.company}</h3>
                      <p className="timeline-role">{job.role}</p>
                    </div>
                    <time>{job.dates}</time>
                  </div>
                  <p className="timeline-summary">{job.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap section-block">
            <div className="section-heading">
              <div>
                <p className="section-kicker">03 / SELECTED WORK</p>
                <h2>Projects with <span>purpose.</span></h2>
              </div>
              <p className="section-aside">Delivery, security &amp; scale</p>
            </div>
            <div className="project-toolbar">
              <div className="filter-list" role="group" aria-label="Filter projects">
                {filters.map((item) => (
                  <button
                    className={`filter-button${filter === item ? " active" : ""}`}
                    type="button"
                    aria-pressed={filter === item}
                    key={item}
                    onClick={() => {
                      setFilter(item);
                      setExpanded(null);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <span className="project-count">
                {String(visibleProjects.length).padStart(2, "0")} PROJECTS
              </span>
            </div>
            <div className="project-grid">
              {visibleProjects.map((project, index) => {
                const isExpanded = expanded === project.name;
                return (
                  <article
                    className={`project-card${isExpanded ? " expanded" : ""}`}
                    key={project.name}
                  >
                    <div className="project-card-top">
                      <span className="project-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="project-category">{project.category}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-client">{project.client}</p>
                    {project.dates && <p className="project-dates">{project.dates}</p>}
                    <p className="project-intro">{project.intro}</p>
                    <div className="tag-list">
                      {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                    {isExpanded && (
                      <ul className="project-details">
                        {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                      </ul>
                    )}
                    <button
                      className="project-expand"
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? "Hide" : "Show"} details for ${project.name}`}
                      onClick={() => setExpanded(isExpanded ? null : project.name)}
                    >
                      {isExpanded ? "Close details" : "View details"}
                      <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="impact">
          <div className="section-heading">
            <div>
              <p className="section-kicker">04 / MEASURED IMPACT</p>
              <h2>Outcomes, <span>with context.</span></h2>
            </div>
            <p className="section-aside">Selected resume highlights</p>
          </div>
          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article className="achievement-card" key={achievement.label}>
                <p className="achievement-metric">{achievement.metric}</p>
                <h3>{achievement.label}</h3>
                <p>{achievement.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap section-block">
            <div className="section-heading">
              <div>
                <p className="section-kicker">05 / TECHNICAL TOOLKIT</p>
                <h2>Tools for <span>the whole stack.</span></h2>
              </div>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title}>
                  <p className="skill-index">0{index + 1}</p>
                  <h3>{group.title}</h3>
                  <p>{group.items}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block credentials-section" id="credentials">
          <div>
            <p className="section-kicker">06 / EDUCATION &amp; CERTIFICATIONS</p>
            <h2>Grounded in <span>learning.</span></h2>
          </div>
          <div className="credentials-grid">
            <div className="credential-column">
              <h3>Education</h3>
              <article className="credential-item">
                <span className="credential-year">2013</span>
                <div>
                  <h4>M.Tech., Petroleum</h4>
                  <p>Andhra University, Visakhapatnam</p>
                </div>
              </article>
              <article className="credential-item">
                <span className="credential-year">2011</span>
                <div>
                  <h4>B.Tech., Production and Industrial Engineering</h4>
                  <p>GITAM</p>
                </div>
              </article>
            </div>
            <div className="credential-column">
              <h3>Professional certifications</h3>
              <article className="credential-item pending">
                <span className="status-dot" aria-hidden="true" />
                <div>
                  <h4>Project Management Professional (PMP)</h4>
                  <p>Examination completed · Result pending</p>
                </div>
              </article>
              <article className="credential-item pending">
                <span className="status-dot" aria-hidden="true" />
                <div>
                  <h4>SAFe Product Owner/Product Manager (SAFe PMPO)</h4>
                  <p>Examination completed · Result pending</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <p className="section-kicker">07 / CONTACT</p>
            <h2>Let’s build something<br /><span>reliable together.</span></h2>
            <p className="contact-description">
              For cloud platform engineering, DevSecOps or CIAM conversations,
              feel free to reach out.
            </p>
            <div className="contact-links">
              <a className="contact-card" href="mailto:kovvadak7@gmail.com">
                <span className="contact-type">EMAIL</span>
                <span className="contact-value">kovvadak7@gmail.com</span>
                <ArrowIcon diagonal />
              </a>
              <a
                className="contact-card"
                href="https://www.linkedin.com/in/karthik-kovvada-7a41739a"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-type">LINKEDIN</span>
                <span className="contact-value">Connect with Karthik</span>
                <ArrowIcon diagonal />
              </a>
              <a className="contact-card" href="tel:+917981957170">
                <span className="contact-type">PHONE</span>
                <span className="contact-value">+91 7981957170</span>
                <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="wordmark footer-wordmark" href="#home">
            <span className="wordmark-mark">KK</span>
            <span>Karthik Kovvada</span>
          </a>
          <span>Senior DevOps Engineer · India</span>
          <a href={resumeUrl} download>Résumé <span aria-hidden="true">↓</span></a>
          <span>© {new Date().getFullYear()} Karthik Kovvada</span>
        </div>
      </footer>
    </>
  );
}

export default App;
