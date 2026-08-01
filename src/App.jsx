import React from "react";
import contactPortrait from "../Image/naomi_.png";

const profile = {
  name: "Naomi Wanjiru Gatore",
  title: "HR & Data Science Professional",
  tagline:
    "Blending people-first HR operations with data science and analytics — skilled in Python, SQL, machine learning, and building systems that support both talent and technology-driven decision-making.",
  phone: "0743552177",
  email: "naomigatore892@gmail.com",
  location: "Nairobi, Kenya",
  poBox: "P.O Box 001-000, Nairobi",
  github: "https://github.com/Naomi-Gatore",
  linkedin: "https://linkedin.com/in/naomi-gatore",
};

const strengths = [
  {
    title: "Data Science & Analytics",
    text: "Currently earning a Certificate in Data Science from WorldQuant University. Proficient in Python, SQL, machine learning, and data visualization — with a hands-on financial analysis project on GitHub.",
  },
  {
    title: "HR Operations",
    text: "Hands-on support in onboarding, employee documentation, policy compliance, and day-to-day HR coordination at Edmund Rice Centre.",
  },
  {
    title: "Training & Development",
    text: "Comfortable organizing learning sessions, tracking participation, and responding to employee and team needs with care and structure.",
  },
  {
    title: "Leadership & Accountability",
    text: "Trusted with financial records, reporting, and shared decision-making in student leadership and startup environments.",
  },
];

// === FULL EXPERIENCE (standalone page) ===
const experienceFull = [
  {
    role: "Co-Founder",
    org: "Smart Farm Startup",
    period: "2024",
    location: "Tangaza University / Nairobi",
    description:
      "Co-founded a startup focused on eco-friendly agricultural initiatives and sustainable food production, combining entrepreneurship with social impact.",
    points: [
      "Co-founded the venture from concept to execution, identifying a gap in sustainable urban farming and assembling a small cross-functional team.",
      "Led strategic planning sessions to define the startup's mission, target market, crop selection, and go-to-market approach for local communities.",
      "Managed day-to-day farming operations including soil preparation, planting schedules, irrigation management, and harvest coordination.",
      "Oversaw financial planning — budgeting for seeds, equipment, and operational costs while tracking expenses against projected revenue.",
      "Represented the startup at the Tangaza University Sandbox Social Innovation Competition (2024), pitching the business model to a panel of judges.",
      "Incorporated feedback from mentors and judges to refine the business model, improve sustainability practices, and strengthen the value proposition.",
    ],
  },
  {
    role: "Deputy Treasurer",
    org: "Integrity Club, Tangaza University",
    period: "May 2022 – March 2024",
    location: "Tangaza University, Nairobi",
    description:
      "A leadership role responsible for financial oversight, record-keeping, and collaborative decision-making within a student-led integrity and ethics club.",
    points: [
      "Maintained accurate financial ledgers, recording all club income, expenditures, and fund allocations with full transparency across a 2-year tenure.",
      "Prepared detailed monthly and annual financial reports presented at club meetings and annual general assemblies to the student body.",
      "Collaborated closely with the Chairperson and executive committee to align financial decisions with the club's strategic goals and ethical mandate.",
      "Stepped in as Acting Treasurer on multiple occasions, managing financial operations independently and ensuring continuity.",
      "Introduced a simple budget-tracking template that improved visibility of fund usage and reduced discrepancies in end-of-term reconciliation.",
      "Ensured effective budgeting and equitable allocation of funds across club activities including workshops, outreach events, and integrity campaigns.",
    ],
  },
  {
    role: "Human Resource Intern / Socio-Economic Program Assistant",
    org: "Edmund Rice Centre",
    period: "May 2022 – July 2022",
    location: "Nairobi, Kenya",
    description:
      "A dual-hat role combining core HR responsibilities with community-based socio-economic program delivery at a centre supporting individuals with special needs and their families.",
    points: [
      "Supported end-to-end onboarding for new staff including document collection, file creation, induction scheduling, and policy orientation.",
      "Assisted in maintaining up-to-date employee records in both physical and digital formats, ensuring compliance with organizational HR policies.",
      "Responded to day-to-day employee queries related to leave, benefits, and workplace policies, acting as a reliable first point of contact.",
      "Coordinated learning and development initiatives — scheduling training sessions, booking facilitators, tracking attendance, and gathering post-training feedback.",
      "Contributed to employee engagement by helping organize team-building activities and wellness check-ins for staff.",
      "Supported the design and delivery of community-based socio-economic empowerment programs targeting families of individuals with special needs.",
      "Liaised with community partners and local stakeholders to facilitate program logistics, resource distribution, and impact tracking.",
    ],
  },
];

// === FULL EDUCATION (standalone page) ===
const educationFull = [
  {
    award: "Certificate in Data Science (Applied Data Science Lab)",
    school: "WorldQuant University",
    period: "November 2025 – Present",
    description:
      "A rigorous, hands-on certificate program covering the end-to-end data science workflow: data wrangling, exploratory analysis, statistical modeling, machine learning, and data visualization — all applied to real-world datasets.",
    highlights: [
      "Python programming for data manipulation (Pandas, NumPy)",
      "Statistical analysis and hypothesis testing",
      "Machine learning fundamentals (classification)",
      "Data visualization with Matplotlib and Seaborn",
      "Real-world capstone project involving financial data analysis",
    ],
  },
  {
    award: "Bachelor of Arts in Leadership and Management",
    school: "Tangaza University",
    period: "August 2021 – November 2024",
    grade: "Second Class Upper Division",
    description:
      "A comprehensive undergraduate program integrating leadership theory, management practice, ethics, and organizational behaviour — with a focus on developing values-driven leaders for the African context.",
    highlights: [
      "Organizational Leadership & Governance",
      "Financial Management & Accounting Principles",
      "Project Planning & Implementation",
      "Ethics, Integrity & Social Responsibility",
      "Strategic Management & Entrepreneurship",
    ],
  },
  {
    award: "Kenya Certificate of Secondary Education (KCSE)",
    school: "Anestar Precious High School",
    period: "January 2020 – March 2021",
    description:
      "Successfully completed the national secondary education examination with a strong foundation in sciences, mathematics, languages, and humanities.",
  },
];

const skillsByCategory = [
  {
    category: "HR & People Operations",
    skills: [
      "Onboarding & Orientation",
      "Employee Documentation & Records",
      "Policy Compliance",
      "Training Coordination",
      "Employee Query Resolution",
      "Workplace Wellness Support",
    ],
  },
  {
    category: "Data Science & Analytics",
    skills: [
      "Python",
      "SQL",
      "pandas",
      "NumPy",
      "scikit-learn",
      "Supervised Learning",
      "Clustering",
      "Model Explainability (LIME)",
      "APIs & Web Scraping",
      "Matplotlib",
      "Seaborn",
      "Git & GitHub",
    ],
  },
  {
    category: "Leadership & Management",
    skills: [
      "Financial Record-Keeping",
      "Budgeting & Fund Allocation",
      "Team Collaboration",
      "Strategic Planning",
      "Stakeholder Communication",
      "Report Writing & Presentations",
    ],
  },
  {
    category: "Languages & Communication",
    skills: [
      "English — Fluent (Written & Spoken)",
      "Swahili — Fluent (Written & Spoken)",
      "Effective Interpersonal Communication",
      "Cross-Cultural Collaboration",
    ],
  },
];

// === FULL LEADERSHIP (standalone page) ===
const leadershipFull = [
  {
    title: "Deputy Treasurer, Integrity Club",
    org: "Tangaza University",
    period: "May 2022 – March 2024",
    description:
      "Held a senior financial leadership role in a student-run club promoting ethics and integrity across campus. Managed all financial operations, ledgers, and reporting while deputising for the Treasurer and participating in executive committee decision-making. Ensured transparent budgeting and equitable fund allocation across club activities, workshops, and outreach events.",
  },
  {
    title: "Co-Founder, Smart Farm Startup",
    org: "Tangaza University",
    period: "2024",
    description:
      "Co-founded an eco-friendly agricultural startup from the ground up, leading strategic planning, operations, and financial management. Assembled and led a small cross-functional team through ideation, implementation, and market engagement. Represented the venture at the Tangaza University Sandbox Social Innovation Competition, refining the business model through mentorship and pitch practice.",
  },
  {
    title: "Tangaza University Social Innovation Sandbox Participant",
    org: "Tangaza University",
    period: "2024",
    description:
      "Selected to participate in a competitive university-wide social innovation program. Pitched Smart Farm Startup to a panel of judges, received structured mentorship, and iterated on the business model based on expert feedback. Gained hands-on experience in social entrepreneurship, pitching, and design thinking.",
  },
  {
    title: "Socio-Economic Empowerment Program Deputy",
    org: "Edmund Rice Centre",
    period: "May 2022 – July 2022",
    description:
      "Supported the coordination and delivery of community-based programs aimed at economically empowering families of individuals with special needs. Worked closely with community partners, local stakeholders, and the program lead to facilitate logistics, resource distribution, and impact monitoring. Gained deep insight into community development and inclusive program design.",
  },
  {
    title: "Member, The Reach Out Organization",
    org: "Nairobi",
    period: "2018 – 2019",
    description:
      "Volunteered with a community outreach organization focused on mentorship, youth empowerment, and social support. Participated in community visits, peer mentoring sessions, and awareness campaigns. Developed strong interpersonal skills and a commitment to service-driven leadership during formative secondary school years.",
  },
];

const achievementsFull = [
  {
    title: "Financial Transparency & Accountability",
    description:
      "Ensured effective budgeting and equitable allocation of funds for all Integrity Club activities over a two-year period (2022–2024). Maintained clean, auditable financial records and introduced a budget-tracking system that reduced year-end discrepancies.",
  },
  {
    title: "Sustainable Food Production Initiative",
    description:
      "Contributed to sustainable food production through eco-friendly agricultural initiatives as Co-Founder of Smart Farm (2024). The venture demonstrated the viability of small-scale urban farming and was presented at a university-wide innovation competition.",
  },
  {
    title: "Social Innovation Competition Finalist",
    description:
      "Participated in the Tangaza University Sandbox Social Innovation Competition (2024), pitching Smart Farm Startup to a panel of judges and receiving mentorship that strengthened the business model, pitch delivery, and go-to-market strategy.",
  },
];

const leadershipEntrepreneurship = [
  {
    title: "Smart Farm Startup",
    description:
      "Co-founded an eco-friendly agriculture initiative focused on sustainable food production. Contributed to operational planning, implementation, financial management, and strategic decision-making. The venture participated in the Tangaza University Sandbox Social Innovation Competition (2024).",
    tags: ["Entrepreneurship", "Sustainability", "Agri-Tech", "Leadership"],
  },
  {
    title: "Tangaza University Sandbox – Social Innovation Competition",
    description:
      "Participated in a university-wide innovation competition with Smart Farm Startup, pitching sustainable agricultural solutions to a panel of judges and refining the business model through mentorship and expert feedback. Developed skills in design thinking, pitching, and social enterprise modeling.",
    period: "2024",
    tags: ["Innovation", "Pitching", "Social Impact", "Competition"],
  },
];

const quickFacts = [
  { value: "3+", label: "Data science projects completed" },
  { value: "1", label: "Ongoing capstone (HLMA)" },
  { value: "5+", label: "Leadership & work experiences" },
];

const fitRoles = [
  "HR Assistant",
  "HR Intern",
  "People Operations Support",
  "Junior Data Analyst",
  "Administrative and Program Coordination",
];

const projects = [
  {
    title: "Financial Analysis Project",
    description:
      "A data-driven financial analysis project applying data science techniques to derive insights from financial datasets. Demonstrates proficiency in Python, data manipulation, statistical analysis, and analytical thinking — hosted publicly on GitHub.",
    link: "https://github.com/Naomi-Gatore/Financial-Analysis-Project",
    tags: ["Python", "Data Analysis", "Financial Modeling", "pandas"],
  },
  {
    title: "Recruitment Funnel Analysis",
    description:
      "A capstone project analysing recruitment pipeline data to identify bottlenecks, drop-off rates, and conversion patterns across hiring stages. Applied data wrangling, exploratory analysis, and visualisation to deliver actionable HR analytics insights.",
    tags: ["Python", "pandas", "Data Visualisation", "HR Analytics", "Capstone"],
  },
  {
    title: "K-Means Clustering Project",
    description:
      "Applied unsupervised machine learning using K-Means clustering to segment and profile data, uncovering natural groupings and patterns. Demonstrates proficiency in scikit-learn, feature scaling, and cluster interpretation.",
    tags: ["Python", "scikit-learn", "Clustering", "Machine Learning", "Capstone"],
  },
  {
    title: "HLMA Project (Ongoing)",
    description:
      "An active data science project currently in development as part of the WorldQuant University Applied Data Science Lab. Further details will be shared upon completion.",
    tags: ["Python", "Data Science", "In Progress", "WorldQuant University"],
  },
];

const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Opportunity for Naomi Wanjiru Gatore",
)}`;
const telHref = `tel:${profile.phone}`;

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const input = document.createElement("input");
  input.value = text;
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  document.body.removeChild(input);
}

function getPageFromHash() {
  const hash = window.location.hash;
  if (hash === "#/projects") return "projects";
  if (hash === "#/contact") return "contact";
  if (hash === "#/experience") return "experience";
  if (hash === "#/education") return "education";
  if (hash === "#/leadership") return "leadership";
  return "home";
}

function App() {
  const [page, setPage] = React.useState(getPageFromHash);

  React.useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navigateTo = (hash) => {
    window.location.hash = hash;
  };

  return (
    <div className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <SiteHeader page={page} navigateTo={navigateTo} />

      {page === "projects" ? (
        <ProjectsPage navigateTo={navigateTo} />
      ) : page === "contact" ? (
        <ContactPage navigateTo={navigateTo} />
      ) : page === "experience" ? (
        <ExperiencePage navigateTo={navigateTo} />
      ) : page === "education" ? (
        <EducationPage navigateTo={navigateTo} />
      ) : page === "leadership" ? (
        <LeadershipPage navigateTo={navigateTo} />
      ) : (
        <HomePage navigateTo={navigateTo} />
      )}

      <SiteFooter navigateTo={navigateTo} />
    </div>
  );
}

function SiteHeader({ page, navigateTo }) {
  return (
    <header className="section site-header">
      <nav className="topbar">
        <button
          className="brand brand-button"
          type="button"
          onClick={() => navigateTo("#/")}
        >
          NAOMI<br />WANJIRU
        </button>

        <div className="nav-links">
          <button
            className={page === "home" ? "nav-button active" : "nav-button"}
            type="button"
            onClick={() => navigateTo("#/")}
          >
            Home
          </button>
          <button
            className={
              page === "experience" ? "nav-button active" : "nav-button"
            }
            type="button"
            onClick={() => navigateTo("#/experience")}
          >
            Experience
          </button>
          <button
            className={
              page === "education" ? "nav-button active" : "nav-button"
            }
            type="button"
            onClick={() => navigateTo("#/education")}
          >
            Education & Skills
          </button>
          <button
            className={
              page === "leadership" ? "nav-button active" : "nav-button"
            }
            type="button"
            onClick={() => navigateTo("#/leadership")}
          >
            Leadership
          </button>
          <button
            className={
              page === "projects" ? "nav-button active" : "nav-button"
            }
            type="button"
            onClick={() => navigateTo("#/projects")}
          >
            Projects
          </button>
          <button
            className={page === "contact" ? "nav-button active" : "nav-button"}
            type="button"
            onClick={() => navigateTo("#/contact")}
          >
            Contact
          </button>
        </div>
      </nav>
    </header>
  );
}

// ─── HOME PAGE (overviews only) ───

function HomePage({ navigateTo }) {
  return (
    <>
      <main>
        {/* ── Hero ── */}
        <section className="hero section">
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">Portfolio</p>
              <h1>{profile.name}</h1>
              <p className="hero-title">{profile.title}</p>
              <p className="hero-text">{profile.tagline}</p>

              <div className="hero-actions">
                <a className="button primary" href={emailHref}>
                  Email Naomi
                </a>
                <CopyButton className="button secondary" text={profile.email}>
                  Copy Email
                </CopyButton>
                <button
                  className="button secondary"
                  type="button"
                  onClick={() => navigateTo("#/contact")}
                >
                  Contact Page
                </button>
              </div>

              <div className="contact-inline">
                <a href={telHref}>{profile.phone}</a>
                <a href={emailHref}>{profile.email}</a>
                <span>{profile.location}</span>
              </div>
            </div>

            <aside className="hero-panel reveal">
              <div className="portrait-card">
                <img
                  src={contactPortrait}
                  alt="Portrait of Naomi Wanjiru Gatore"
                  className="portrait-image"
                />
              </div>

              <div className="stats-grid">
                {quickFacts.map((fact) => (
                  <div className="panel-card stat-card" key={fact.label}>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="profile-card-full reveal">
            <p className="card-label">Career Objective</p>
            <p>
              HR and Data Science professional with a Second Class Upper
              degree in Leadership and Management, currently pursuing a
              Certificate in Data Science at WorldQuant University.
              Practical experience in HR operations, onboarding, and
              employee support at Edmund Rice Centre, combined with growing
              expertise in Python, SQL, machine learning, and data
              visualization. Skilled in financial management, training
              coordination, and community program delivery, with additional
              exposure to agri-tech entrepreneurship as Co-Founder of Smart
              Farm. Currently applying data science skills to hands-on
              capstone projects including Recruitment Funnel Analysis and
              K-Means Clustering. Seeking a role where I can apply both my
              people-first HR background and analytical data skills to drive
              informed decision-making and support organisational growth.
            </p>
          </div>
        </section>

        {/* ── Professional Focus ── */}
        <section className="section" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">Professional Focus</p>
            <h2>Building systems around people — powered by data</h2>
          </div>

          <div className="strength-grid">
            {strengths.map((strength) => (
              <article className="strength-card reveal" key={strength.title}>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Experience (overview) ── */}
        <section className="section split-section" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow">Experience</p>
            <h2>Work that blends HR, data, and leadership</h2>
          </div>

          <div className="timeline">
            {experienceFull.map((item, idx) => (
              <article className="timeline-card reveal" key={item.role} style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="timeline-header">
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.org}</p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <p className="timeline-desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="section-cta-row">
            <button
              className="button secondary"
              type="button"
              onClick={() => navigateTo("#/experience")}
            >
              View Full Experience →
            </button>
          </div>
        </section>

        {/* ── Education & Skills (overview) ── */}
        <section className="section dual-layout" id="education">
          <div className="stack reveal">
            <div className="section-heading">
              <p className="eyebrow">Education & Certifications</p>
              <h2>Academic growth with practical direction</h2>
            </div>

            <div className="education-list">
              {educationFull.slice(0, 3).map((item) => (
                <article className="education-card" key={item.award}>
                  <h3>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.award}
                      </a>
                    ) : (
                      item.award
                    )}
                  </h3>
                  <p>{item.school}</p>
                  <span>{item.period}</span>
                </article>
              ))}
            </div>

            <button
              className="button secondary"
              type="button"
              onClick={() => navigateTo("#/education")}
              style={{ marginTop: "0.5rem" }}
            >
              View Full Education & Skills →
            </button>
          </div>

          <div className="stack reveal">
            <div className="section-heading">
              <p className="eyebrow">Core Skills</p>
              <h2>HR expertise meets data fluency</h2>
            </div>

            <div className="skill-cloud">
              {skillsByCategory.flatMap((cat) => cat.skills.slice(0, 3)).slice(0, 8).map(
                (skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ),
              )}
            </div>
          </div>
        </section>

        {/* ── Leadership & Achievements (overview) ── */}
        <section className="section dual-layout">
          <div className="stack reveal">
            <div className="section-heading">
              <p className="eyebrow">Leadership & Memberships</p>
              <h2>Service beyond the classroom</h2>
            </div>

            <div className="list-card">
              <ul>
                {leadershipFull.slice(0, 3).map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <br />
                    <span className="list-sub">{item.org} — {item.period}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className="button secondary"
              type="button"
              onClick={() => navigateTo("#/leadership")}
              style={{ marginTop: "0.25rem" }}
            >
              View Full Leadership →
            </button>
          </div>

          <div className="stack reveal">
            <div className="section-heading">
              <p className="eyebrow">Achievements</p>
              <h2>Highlights worth calling out</h2>
            </div>

            <div className="list-card accent-card">
              <ul>
                {achievementsFull.slice(0, 3).map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="section cta-section reveal">
          <p className="eyebrow">Explore More</p>
          <h2>See Naomi&apos;s data projects and get in touch</h2>
          <p>
            Browse the projects page to see hands-on work in data science,
            financial analysis, entrepreneurship, and innovation — or head to
            the contact page for direct outreach.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <button
              className="button primary"
              type="button"
              onClick={() => navigateTo("#/projects")}
            >
              View Projects
            </button>
            <button
              className="button secondary"
              type="button"
              onClick={() => navigateTo("#/contact")}
            >
              Contact Page
            </button>
          </div>
        </section>
      </main>
    </>
  );
}

// ─── EXPERIENCE PAGE (full) ───

function ExperiencePage({ navigateTo }) {
  return (
    <main className="standalone-page-main">
      <section className="section standalone-hero">
        <div className="reveal">
          <p className="eyebrow">Professional Experience</p>
          <h1>Where HR meets data and leadership</h1>
          <p className="hero-text">
            Three roles spanning human resources, financial management,
            entrepreneurship, and community development — each building
            practical skills in operations, strategy, and people-centred work.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="timeline standalone-timeline">
          {experienceFull.map((item, idx) => (
            <article className="timeline-card reveal" key={item.role} style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="timeline-header">
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.org}</p>
                  <span className="timeline-location">{item.location}</span>
                </div>
                <span className="timeline-period">{item.period}</span>
              </div>

              <p className="timeline-desc">{item.description}</p>

              <ul className="timeline-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-section reveal">
        <p className="eyebrow">Continue Exploring</p>
        <h2>See Naomi&apos;s education and skills</h2>
        <p>
          Learn about her academic background, certifications from WorldQuant
          University and McKinsey, and the full range of HR, data science, and
          leadership skills she brings.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <button
            className="button primary"
            type="button"
            onClick={() => navigateTo("#/education")}
          >
            Education & Skills
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={() => navigateTo("#/")}
          >
            Back To Home
          </button>
        </div>
      </section>
    </main>
  );
}

// ─── EDUCATION & SKILLS PAGE (full) ───

function EducationPage({ navigateTo }) {
  return (
    <main className="standalone-page-main">
      <section className="section standalone-hero">
        <div className="reveal">
          <p className="eyebrow">Education & Skills</p>
          <h1>Building expertise through learning and practice</h1>
          <p className="hero-text">
            From a Bachelor's degree in Leadership and Management to
            specialised certifications in data science and professional
            development — paired with a broad skill set spanning HR, analytics,
            leadership, and communication.
          </p>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="section">
        <div className="section-heading reveal">
          <p className="eyebrow">Academic Journey</p>
          <h2>Degrees, certifications, and programmes</h2>
        </div>

        <div className="timeline standalone-timeline">
          {educationFull.map((item) => (
            <article className="timeline-card reveal" key={item.award}>
              <div className="timeline-header">
                <div>
                  <h3>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="timeline-link"
                      >
                        {item.award}
                      </a>
                    ) : (
                      item.award
                    )}
                  </h3>
                  <p>{item.school}</p>
                  {item.grade && (
                    <span className="timeline-grade">{item.grade}</span>
                  )}
                </div>
                <span className="timeline-period">{item.period}</span>
              </div>

              {item.description && (
                <p className="timeline-desc">{item.description}</p>
              )}

              {item.highlights && (
                <ul className="timeline-points">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Skills by Category */}
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="section-heading reveal">
          <p className="eyebrow">Skills</p>
          <h2>HR expertise meets data fluency</h2>
        </div>

        <div className="skills-category-grid">
          {skillsByCategory.map((group) => (
            <div className="skill-category-card reveal" key={group.category}>
              <h3>{group.category}</h3>
              <div className="skill-pill-group">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta-section reveal">
        <p className="eyebrow">Continue Exploring</p>
        <h2>See Naomi&apos;s leadership and achievements</h2>
        <p>
          Discover her leadership roles, community involvement, and key
          achievements across student governance, entrepreneurship, and social
          impact.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <button
            className="button primary"
            type="button"
            onClick={() => navigateTo("#/leadership")}
          >
            Leadership & Achievements
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={() => navigateTo("#/")}
          >
            Back To Home
          </button>
        </div>
      </section>
    </main>
  );
}

// ─── LEADERSHIP PAGE (full) ───

function LeadershipPage({ navigateTo }) {
  return (
    <main className="standalone-page-main">
      <section className="section standalone-hero">
        <div className="reveal">
          <p className="eyebrow">Leadership & Impact</p>
          <h1>Service beyond the classroom</h1>
          <p className="hero-text">
            A record of leadership across student governance, entrepreneurship,
            social innovation, and community service — demonstrating
            accountability, initiative, and a commitment to creating positive
            change.
          </p>
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="section-heading reveal">
          <p className="eyebrow">Leadership & Memberships</p>
          <h2>Roles where Naomi led and contributed</h2>
        </div>

        <div className="leadership-grid">
          {leadershipFull.map((item) => (
            <article className="leadership-card reveal" key={item.title}>
              <div className="leadership-card-header">
                <h3>{item.title}</h3>
                <span className="leadership-meta">
                  {item.org} — {item.period}
                </span>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="section-heading reveal">
          <p className="eyebrow">Achievements</p>
          <h2>Milestones and recognition</h2>
        </div>

        <div className="achievements-grid">
          {achievementsFull.map((item) => (
            <article className="achievement-card reveal" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Leadership & Entrepreneurship */}
      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="section-heading reveal">
          <p className="eyebrow">Leadership &amp; Entrepreneurship</p>
          <h2>Ventures built and competitions competed in</h2>
        </div>

        <div className="projects-grid">
          {leadershipEntrepreneurship.map((item) => (
            <article className="project-card reveal" key={item.title}>
              <div className="project-card-body">
                <h3>{item.title}</h3>
                {item.period && (
                  <span className="project-period">{item.period}</span>
                )}
                <p>{item.description}</p>
                <div className="project-tags">
                  {item.tags.map((tag) => (
                    <span className="project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-section reveal">
        <p className="eyebrow">Explore Further</p>
        <h2>See Naomi&apos;s projects or get in touch</h2>
        <p>
          Browse hands-on projects in data science and entrepreneurship, or
          head to the contact page for direct outreach about opportunities.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <button
            className="button primary"
            type="button"
            onClick={() => navigateTo("#/projects")}
          >
            View Projects
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={() => navigateTo("#/contact")}
          >
            Contact Page
          </button>
          <button
            className="button ghost"
            type="button"
            onClick={() => navigateTo("#/")}
          >
            Back To Home
          </button>
        </div>
      </section>
    </main>
  );
}

// ─── PROJECTS PAGE ───

function ProjectsPage({ navigateTo }) {
  return (
    <main className="projects-page-main">
      <section className="section projects-hero">
        <div className="reveal">
          <p className="eyebrow">Projects & Initiatives</p>
          <h1>Hands-on work and ventures</h1>
          <p className="hero-text">
            A selection of projects that showcase Naomi&apos;s blend of data
            science, financial analysis, entrepreneurship, and social innovation
            — drawn from her CV and public work.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className="project-card-body">
                <h3>{project.title}</h3>
                {project.period && (
                  <span className="project-period">{project.period}</span>
                )}
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-card-footer">
                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Check it out<span className="project-link-arrow">👉🏾</span>
                  </a>
                ) : (
                  <span className="project-link" style={{opacity: 0.5, cursor: 'default'}}>
                    In progress<span className="project-link-arrow">✨</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-section reveal">
        <p className="eyebrow">Get In Touch</p>
        <h2>Interested in collaborating or hiring Naomi?</h2>
        <p>
          Reach out to discuss opportunities in human resources, people
          operations, data analytics, or program coordination.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <button
            className="button primary"
            type="button"
            onClick={() => navigateTo("#/contact")}
          >
            Contact Page
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={() => navigateTo("#/")}
          >
            Back To Home
          </button>
        </div>
      </section>
    </main>
  );
}

// ─── CONTACT PAGE ───

function ContactPage({ navigateTo }) {
  return (
    <main className="contact-page-main">
      <section className="section contact-hero">
        <div className="contact-page-grid">
          <div className="contact-page-copy reveal">
            <p className="eyebrow">Contact Page</p>
            <h1 className="contact-page-title">Let&apos;s connect with Naomi</h1>
            <p className="hero-text">
              Naomi is open to opportunities in human resources, people
              operations, data analytics, and program support where empathy,
              structure, and data-informed execution matter.
            </p>

            <div className="hero-actions">
              <a className="button primary" href={emailHref}>
                Send Email
              </a>
              <CopyButton className="button secondary" text={profile.email}>
                Copy Email
              </CopyButton>
              <a className="button secondary" href={telHref}>
                Call Naomi
              </a>
              <button
                className="button ghost"
                type="button"
                onClick={() => navigateTo("#/")}
              >
                Back To Home
              </button>
            </div>
          </div>

          <div className="contact-profile-card reveal">
            <div className="contact-photo-frame">
              <img
                src={contactPortrait}
                alt="Naomi Wanjiru Gatore portrait"
                className="contact-photo"
              />
            </div>

            <div className="contact-identity">
              <h2>{profile.name}</h2>
              <p>{profile.title}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dual-layout">
        <div className="stack reveal">
          <div className="section-heading">
            <p className="eyebrow">Reach Out</p>
            <h2>Direct contact details</h2>
          </div>

          <div className="contact-cards contact-cards-stacked">
            <div className="contact-card">
              <span>Email</span>
              <strong>{profile.email}</strong>
              <div className="contact-card-actions">
                <a className="mini-action" href={emailHref}>
                  Open Email
                </a>
                <CopyButton className="mini-action" text={profile.email}>
                  Copy
                </CopyButton>
              </div>
            </div>
            <div className="contact-card">
              <span>Phone</span>
              <strong>{profile.phone}</strong>
              <div className="contact-card-actions">
                <a className="mini-action" href={telHref}>
                  Call
                </a>
                <CopyButton className="mini-action" text={profile.phone}>
                  Copy
                </CopyButton>
              </div>
            </div>
            <div className="contact-card">
              <span>Location</span>
              <strong>{profile.location}</strong>
              <span
                style={{
                  display: "block",
                  marginTop: "0.3rem",
                  fontSize: "0.9rem",
                  color: "var(--muted)",
                }}
              >
                {profile.poBox}
              </span>
            </div>
            <div className="contact-card">
              <span>GitHub</span>
              <strong>github.com/Naomi-Gatore</strong>
              <div className="contact-card-actions">
                <a
                  className="mini-action"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open GitHub
                </a>
                <CopyButton className="mini-action" text={profile.github}>
                  Copy
                </CopyButton>
              </div>
            </div>
            <div className="contact-card">
              <span>LinkedIn</span>
              <strong>linkedin.com/in/naomi-gatore</strong>
              <div className="contact-card-actions">
                <a
                  className="mini-action"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open LinkedIn
                </a>
                <CopyButton className="mini-action" text={profile.linkedin}>
                  Copy
                </CopyButton>
              </div>
            </div>
          </div>
        </div>

        <div className="stack reveal">
          <div className="section-heading">
            <p className="eyebrow">Best Fit</p>
            <h2>Roles Naomi is well positioned for</h2>
          </div>

          <div className="list-card accent-card">
            <ul>
              {fitRoles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>

          <div className="section-heading" style={{ marginTop: "1rem" }}>
            <p className="eyebrow">Referees</p>
            <h2>Available upon request</h2>
          </div>
          <p className="hero-text" style={{ margin: 0 }}>
            Professional and academic referees can be provided upon request.
          </p>
        </div>
      </section>
    </main>
  );
}

// ─── FOOTER ───

function SiteFooter({ navigateTo }) {
  return (
    <footer className="site-footer">
      <div className="section footer-grid">
        <div>
          <p className="eyebrow">Naomi Wanjiru Gatore</p>
          <h3 className="footer-title">HR & Data Science Portfolio</h3>
          <p className="footer-text">
            A frontend portfolio built from Naomi&apos;s CV to present her
            experience, education, skills, projects, leadership, and contact
            information in a modern, accessible format — highlighting both her
            people operations background and growing data science expertise.
          </p>
        </div>

        <div className="footer-links">
          <button
            className="footer-link"
            type="button"
            onClick={() => navigateTo("#/")}
          >
            Home
          </button>
          <button
            className="footer-link"
            type="button"
            onClick={() => navigateTo("#/experience")}
          >
            Experience
          </button>
          <button
            className="footer-link"
            type="button"
            onClick={() => navigateTo("#/education")}
          >
            Education & Skills
          </button>
          <button
            className="footer-link"
            type="button"
            onClick={() => navigateTo("#/leadership")}
          >
            Leadership
          </button>
          <button
            className="footer-link"
            type="button"
            onClick={() => navigateTo("#/projects")}
          >
            Projects
          </button>
          <button
            className="footer-link"
            type="button"
            onClick={() => navigateTo("#/contact")}
          >
            Contact
          </button>
        </div>

        <div className="footer-contact">
          <a href={emailHref}>{profile.email}</a>
          <a href={telHref}>{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}

// ─── UTILITY ───

function CopyButton({ children, className, text }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await copyText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button className={className} type="button" onClick={handleCopy}>
      {copied ? "Copied" : children}
    </button>
  );
}

export default App;
