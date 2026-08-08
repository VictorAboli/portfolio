import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell
} from "recharts";
import {
  Mail, Github, Linkedin, ArrowRight, LayoutDashboard,
  BadgeCheck, Target, Lightbulb, Compass, ExternalLink
} from "lucide-react";
import { trackEvent } from "./analytics";

/* ============================================================
   A FEW THINGS TO DOUBLE-CHECK BEFORE PUBLISHING
   1. Swap the GA4 measurement ID in index.html (see the comment
      there) so visitor & click tracking actually records data.
   2. Certificate images live in public/certificates/ — replace
      them if you earn new certificates, and add a matching entry
      to the `certifications` array below.
   ============================================================ */

const GITHUB_URL = "https://github.com/VictorAboli";
const LINKEDIN_URL = "https://www.linkedin.com/in/victor-abraham-boli-a56332270";
const EMAIL = "victorboli777@gmail.com";

const sqlProjects = [
  {
    title: "Bank Customer Churn Analysis using SQL",
    problem: "Customer churn is one of the biggest challenges banks face — losing existing customers directly hurts revenue, profitability, and long-term growth. The bank needed to understand who was churning, and why.",
    solution: "Ran an end-to-end exploratory analysis and solved 10 real-world business problems in SQL — profiling churn behavior, high-risk segments, engagement, and loyalty to build core retention KPIs.",
    recommendation: "Prioritize retention outreach for inactive, high-balance customers in Germany and senior customers holding 3–4 products, since these segments carry the highest combined churn risk.",
    insights: [
      "Overall churn rate: 20.37%",
      "Germany has the highest churn rate of any region",
      "Inactive customers churn ~2× more than active ones",
    ],
    tools: ["SQL", "Joins", "CTEs", "Window Functions", "Aggregations"],
    repo: "https://github.com/VictorAboli/Bank-Customer-Churn-Analysis-using-SQL",
  },
  {
    title: "Apple Sales Data Analysis using SQL",
    problem: "Stakeholders lacked a unified view of sales performance, warranty claims, and product launch trends across 1M+ transactional records spread over 5 relational tables.",
    solution: "Performed EDA and solved real-world business problems in SQL — analyzing sales by store and country, warranty claims, product launches, and historical sales trends.",
    recommendation: "Reallocate inventory toward high-performing stores ahead of peak sales months, and prioritize QA on products with frequent warranty claims and high price points.",
    insights: [
      "Clear seasonality tied to product launch windows",
      "Warranty claims cluster around specific product lines",
    ],
    tools: ["SQL", "Joins", "Aggregations", "Window Functions", "Trend Analysis"],
    repo: "https://github.com/VictorAboli/Apple_Sales_SQL_Project",
  },
  {
    title: "Netflix Movies & TV Shows Analysis using SQL",
    problem: "The content team needed a clearer picture of how Netflix's catalog is distributed across countries, genres, and ratings to help guide content strategy.",
    solution: "Cleaned and transformed multi-value genre and country fields, then used SQL string functions and aggregation to analyze content distribution, ratings, and top contributors.",
    recommendation: "Grow investment in international markets like India and expand TV show production to balance a catalog that currently skews heavily toward movies.",
    insights: [
      "Movies significantly outnumber TV shows in the catalog",
      "The U.S. and India are the two largest content contributors",
    ],
    tools: ["SQL", "String Functions", "Aggregations", "Data Transformation"],
    repo: "https://github.com/VictorAboli/SQL_Netflix_project-",
  },
  {
    title: "Pizza Sales Data Analysis using SQL",
    problem: "The business needed visibility into customer ordering behavior, revenue trends, and sales performance to guide staffing and marketing decisions.",
    solution: "Queried the sales database in SQL Server using joins, aggregations, window functions, and ranking functions to run revenue and time-based analysis across orders.",
    recommendation: "Use identified peak ordering windows and top-performing items to guide staffing schedules and run targeted promotions during high-revenue periods.",
    insights: [
      "Clear peak ordering windows across the week",
      "A small set of items drives a disproportionate share of revenue",
    ],
    tools: ["SQL Server", "Joins", "Window Functions", "Ranking Functions"],
    repo: "https://github.com/VictorAboli/SQL_Pizza_sales",
  },
];

// Derived from the project data above — powers the "tools used" chart.
const toolFrequency = [
  { tool: "SQL", count: 4 },
  { tool: "Joins", count: 3 },
  { tool: "Window Fn", count: 3 },
  { tool: "Aggregations", count: 3 },
  { tool: "CTEs", count: 1 },
  { tool: "Ranking Fn", count: 1 },
];

const certifications = [
  {
    name: "Data Science Job Simulation",
    issuer: "BCGX",
    date: "August 2026",
    image: "/certificates/bcgx-certificate.png",
    skills: [
      "Business Understanding", "Client Communication", "Communication", "Creativity",
      "Data Visualization", "Exploratory Data Analysis", "Hypothesis Development",
      "Information Synthesis", "Mathematical Modeling", "Model Analysis",
      "Model Assessment", "Programming",
    ],
  },
  {
    name: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata",
    date: "August 2026",
    image: "/certificates/tata-certificate.png",
    skills: [
      "Dashboard Development", "Data Analysis", "Data Analytics", "Data Cleaning",
      "Data Interpretation", "Data Presentation", "Data Visualization",
      "Effective Communication", "Visual Basic",
    ],
  },
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "July 2026",
    image: "/certificates/deloitte-certificate.png",
    skills: [
      "Computer Networking", "Data Analysis", "Data Modeling", "Data Structures",
      "Data Visualization Tools", "Formal Communication", "Log Analysis", "Planning",
      "Programming", "Python Programming", "Software Development",
      "Spreadsheet Skills", "Web Security",
    ],
  },
];

const skillCategories = [
  {
    title: "Data & SQL",
    items: ["SQL", "SQL Server", "Joins", "CTEs", "Window Functions", "Aggregations",
      "Ranking Functions", "String Functions", "Data Transformation", "Data Cleaning",
      "Data Modeling", "Data Structures"],
  },
  {
    title: "Analysis & Insights",
    items: ["Exploratory Data Analysis", "Data Analysis", "Data Analytics",
      "Data Interpretation", "Trend Analysis", "Hypothesis Development",
      "Information Synthesis", "Mathematical Modeling", "Model Analysis",
      "Model Assessment", "Log Analysis"],
  },
  {
    title: "Visualization & Tools",
    items: ["Tableau", "Excel", "Data Visualization", "Data Visualization Tools",
      "Dashboard Development", "Data Presentation", "Visual Basic", "Spreadsheet Skills"],
  },
  {
    title: "Programming & Business",
    items: ["Programming", "Python Programming", "Software Development",
      "Computer Networking", "Web Security", "Planning", "Business Understanding",
      "Client Communication", "Communication", "Effective Communication",
      "Formal Communication", "Creativity"],
  },
];

const totalSkills = skillCategories.reduce((sum, g) => sum + g.items.length, 0);

const barColors = ["#F2B84B", "#4DD0C4"];

function KPICard({ label, value, note }) {
  return (
    <div className="kpi-card fade-up">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-trend">{note}</div>
    </div>
  );
}

function ChartBox({ label, data, xKey }) {
  return (
    <div className="chart-box fade-up">
      <div className="chart-label mono">{label}</div>
      <ResponsiveContainer width="100%" height={110}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <XAxis dataKey={xKey} tick={{ fill: "#8A93A6", fontSize: 10 }} axisLine={false} tickLine={false} interval={0} angle={-15} textAnchor="end" height={30} />
          <YAxis hide />
          <Tooltip contentStyle={{ background: "#171D2B", border: "1px solid #232B3B", borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((_, i) => <Cell key={i} fill={barColors[i % barColors.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function App() {
  const certSkillCounts = certifications.map((c) => ({ tool: c.issuer, count: c.skills.length }));

  return (
    <div className="page">
      {/* NAV */}
      <header className="nav">
        <div className="wrap nav-inner">
          <div className="logo display">VICTOR<span>.</span>BOLI</div>
          <nav className="nav-links">
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#certifications">Certifications</a>
            <a className="nav-link" href="#skills">Skills</a>
            <a className="nav-link" href="#contact">Contact</a>
            <span className="pill mono">Open to roles</span>
            <div className="nav-icons">
              <a
                className="icon-btn"
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                onClick={() => trackEvent("social_click", { platform: "github", location: "nav" })}
              >
                <Github size={16} />
              </a>
              <a
                className="icon-btn"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                onClick={() => trackEvent("social_click", { platform: "linkedin", location: "nav" })}
              >
                <Linkedin size={16} />
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-content">
          <div className="hero-grid">
            <div>
              <div className="eyebrow mono">// data &amp; business analyst</div>
              <h1 className="headline display">
                I turn messy data into decisions people <span className="accent">actually trust.</span>
              </h1>
              <p className="sub">
                I'm Victor A. Boli — I build SQL-driven analysis that moves teams from
                "what happened" to "what should we do next." Currently open to full-time
                analyst roles.
              </p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#contact">
                  Get in touch <ArrowRight size={16} />
                </a>
                <a
                  className="btn btn-ghost"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("social_click", { platform: "github", location: "hero" })}
                >
                  <Github size={16} /> View GitHub
                </a>
              </div>
            </div>

            <div className="panel fade-up">
              <div className="panel-head">
                <div>
                  <div className="panel-title">Portfolio Analytics</div>
                  <div className="panel-sub mono">a summary of the work below, in one view</div>
                </div>
                <LayoutDashboard size={18} color="var(--text-dim)" />
              </div>

              <div className="kpi-row">
                <KPICard label="SQL Projects" value="4" note="on GitHub" />
                <KPICard label="Certifications" value="3" note="Forage verified" />
                <KPICard label="Records Analyzed" value="1M+" note="Apple dataset" />
              </div>

              <ChartBox label="tools used across projects" data={toolFrequency} xKey="tool" />
              <ChartBox label="skills earned per certification" data={certSkillCounts} xKey="tool" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="strip">
        <div className="wrap strip-grid">
          <div className="stat"><div className="stat-value">4</div><div className="stat-label">SQL projects shipped</div></div>
          <div className="stat"><div className="stat-value">3</div><div className="stat-label">Certifications earned</div></div>
          <div className="stat"><div className="stat-value">{totalSkills}+</div><div className="stat-label">Skills gained</div></div>
          <div className="stat"><div className="stat-value">1M+</div><div className="stat-label">Records analyzed</div></div>
        </div>
      </section>

      {/* SQL PROJECTS */}
      <section className="section" id="projects">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="section-eyebrow mono">selected work</div>
              <h2 className="section-title display">SQL projects</h2>
            </div>
            <div className="section-note mono">full code on GitHub ↗</div>
          </div>
          <div className="cards">
            {sqlProjects.map((p) => (
              <div className="card" key={p.title}>
                <div className="card-tag">SQL Project</div>
                <div className="card-title">{p.title}</div>

                <div className="pblock">
                  <Target size={15} className="pblock-icon" color="var(--amber)" />
                  <div>
                    <div className="pblock-label">Business problem</div>
                    <div className="pblock-text">{p.problem}</div>
                  </div>
                </div>
                <div className="pblock">
                  <Lightbulb size={15} className="pblock-icon" color="var(--teal)" />
                  <div>
                    <div className="pblock-label">Solution</div>
                    <div className="pblock-text">{p.solution}</div>
                  </div>
                </div>
                <div className="pblock">
                  <Compass size={15} className="pblock-icon" color="var(--amber)" />
                  <div>
                    <div className="pblock-label">Recommendation</div>
                    <div className="pblock-text">{p.recommendation}</div>
                  </div>
                </div>

                {p.insights && (
                  <ul className="insight-list">
                    {p.insights.map((ins, i) => <li key={i}>{ins}</li>)}
                  </ul>
                )}

                <div className="tags">
                  {p.tools.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
                <a
                  className="card-link"
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("project_click", { project: p.title })}
                >
                  <Github size={14} /> View on GitHub <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section" id="certifications" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="section-eyebrow mono">credentials · issued via Forage</div>
              <h2 className="section-title display">Certifications</h2>
            </div>
          </div>
          <div className="cert-grid">
            {certifications.map((c) => (
              <div className="cert-card" key={c.name}>
                <BadgeCheck size={22} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-meta mono">{c.issuer} · {c.date}</div>
                  <div className="tags" style={{ marginTop: 8, marginBottom: 12 }}>
                    {c.skills.map((s) => <span className="tag" key={s}>{s}</span>)}
                  </div>
                  <a
                    className="card-link"
                    href={c.image}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("certificate_view", { certificate: c.name })}
                  >
                    View certificate <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL SKILLS */}
      <section className="section" id="skills" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="section-eyebrow mono">the full picture</div>
              <h2 className="section-title display">All skills</h2>
            </div>
            <div className="section-note mono">from projects + certifications</div>
          </div>
          <div className="skill-grid">
            {skillCategories.map((g) => (
              <div className="skill-card" key={g.title}>
                <div className="skill-title">{g.title}</div>
                <div className="tags">
                  {g.items.map((item) => <span className="tag" key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer className="footer" id="contact">
        <div className="wrap">
          <h2 className="footer-title display">Have a dataset that needs a story?</h2>
          <p className="footer-sub">
            Let's talk about how I can help your team make faster, better decisions.
          </p>
          <div className="cta-row" style={{ justifyContent: "center", marginBottom: 28 }}>
            <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
              <Mail size={16} /> {EMAIL}
            </a>
          </div>
          <div className="social-row">
            <a
              className="social"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              onClick={() => trackEvent("social_click", { platform: "linkedin", location: "footer" })}
            >
              <Linkedin size={18} />
            </a>
            <a
              className="social"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              onClick={() => trackEvent("social_click", { platform: "github", location: "footer" })}
            >
              <Github size={18} />
            </a>
            <a className="social" href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
          <div className="copyright mono">© 2026 Victor A. Boli. Built with React &amp; Recharts.</div>
        </div>
      </footer>
    </div>
  );
}
