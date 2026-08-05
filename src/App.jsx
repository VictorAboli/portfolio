import React, { useEffect, useState } from "react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, ResponsiveContainer, Tooltip
} from "recharts";
import {
  Mail, Github, Linkedin, ArrowUpRight,
  ArrowRight, LayoutDashboard, BadgeCheck, Target, Lightbulb, Compass, ExternalLink
} from "lucide-react";

/* ============================================================
   A FEW THINGS TO DOUBLE-CHECK BEFORE PUBLISHING
   1. The GitHub repo links for the Netflix and Pizza Sales
      projects below are best-guess URLs based on the folder
      name you shared — confirm/replace them with the real ones.
   2. The certification "link" fields are set to "#" since no
      verification URL was provided — add your Forage
      verification links if you have them.
   3. The dashboard embed needs a live Tableau Public URL —
      see the comment above TABLEAU_PUBLIC_EMBED_URL below
      and the README for how to publish and get one.
   ============================================================ */

const GITHUB_URL = "https://github.com/VictorAboli";
const LINKEDIN_URL = "https://www.linkedin.com/in/victor-abraham-boli-a56332270";
const EMAIL = "victorboli777@gmail.com";

// Set this once you publish the workbook to Tableau Public, e.g.
// "https://public.tableau.com/views/OnlineRetailSales/Dashboard1?:embed=y&:showVizHome=no"
const TABLEAU_PUBLIC_EMBED_URL = "";

const weeklyActive = [
  { m: "Feb", v: 62 }, { m: "Mar", v: 68 }, { m: "Apr", v: 71 },
  { m: "May", v: 78 }, { m: "Jun", v: 74 }, { m: "Jul", v: 85 },
  { m: "Aug", v: 92 },
];

const queryVolume = [
  { team: "Sales", v: 42 }, { team: "Ops", v: 51 }, { team: "Fin", v: 33 },
  { team: "Support", v: 27 }, { team: "Product", v: 24 },
];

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
      "Customers with 3–4 products churn significantly more",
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
      "Sales performance varies sharply by store and country",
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
      "Mature-audience ratings make up a large share of content",
      "The U.S. and India are the two largest content contributors",
    ],
    tools: ["SQL", "String Functions", "Aggregations", "Data Transformation"],
    repo: "https://github.com/VictorAboli/Netflix-SQL-Analysis",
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
    tools: ["SQL Server", "Joins", "Window Functions", "Ranking Functions", "Revenue Analysis"],
    repo: "https://github.com/VictorAboli/Pizza-Sales-SQL-Analysis",
  },
];

const dashboardProject = {
  title: "Online Retail Sales Dashboard",
  problem: "Stakeholders needed a single, visual view of online retail sales performance instead of digging through raw transactional spreadsheets.",
  solution: "Built an interactive Tableau dashboard on the Online Retail dataset covering sales trends, top products, and customer/country breakdowns across four analysis views.",
  tools: ["Tableau", "Data Visualization", "Excel"],
};

const certifications = [
  {
    name: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata (via Forage)",
    date: "August 2026",
    skills: "Framing the business scenario · choosing & creating effective visuals · communicating insights",
    link: "#",
  },
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte (via Forage)",
    date: "July 2026",
    skills: "Data analysis · forensic technology",
    link: "#",
  },
];

const skillGroups = [
  { title: "Languages & Query", items: ["SQL", "Excel"] },
  { title: "Visualization & BI", items: ["Tableau", "Data Visualization"] },
  { title: "Core Techniques", items: ["EDA", "Window Functions", "KPI Design"] },
];

function KPICard({ label, value, trend, delay }) {
  return (
    <div className="kpi-card fade-up" style={{ animationDelay: delay }}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-trend">
        <ArrowUpRight size={14} />
        <span>{trend}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [githubClicks, setGithubClicks] = useState(0);
  const [linkedinClicks, setLinkedinClicks] = useState(0);

  return (
    <div className="page">
      {/* NAV */}
      <header className="nav">
        <div className="wrap nav-inner">
          <div className="logo display">VICTOR<span>.</span>BOLI</div>
          <nav className="nav-links">
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#dashboard">Dashboard</a>
            <a className="nav-link" href="#certifications">Certifications</a>
            <a className="nav-link" href="#contact">Contact</a>
            <span className="pill mono">Open to roles</span>
            <div className="nav-icons">
              <a
                className="icon-btn"
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                onClick={() => setGithubClicks((c) => c + 1)}
              >
                <Github size={16} />
              </a>
              <a
                className="icon-btn"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                onClick={() => setLinkedinClicks((c) => c + 1)}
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
                I'm Victor A. Boli — I build SQL-driven analysis and dashboards that move
                teams from "what happened" to "what should we do next." Currently open to
                full-time analyst roles.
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
                  onClick={() => setGithubClicks((c) => c + 1)}
                >
                  <Github size={16} /> View GitHub
                </a>
              </div>
            </div>

            <div className="panel fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="panel-head">
                <div>
                  <div className="panel-title">Sales Performance Snapshot</div>
                  <div className="panel-sub mono">sample view · illustrative</div>
                </div>
                <LayoutDashboard size={18} color="var(--text-dim)" />
              </div>

              <div className="kpi-row">
                <KPICard label="Records Analyzed" value="1M+" trend="Apple dataset" delay="0.15s" />
                <KPICard label="Churn Rate Found" value="20.37%" trend="bank dataset" delay="0.22s" />
                <KPICard label="SQL Projects" value="4" trend="on GitHub" delay="0.29s" />
              </div>

              <div className="chart-box fade-up" style={{ animationDelay: "0.36s" }}>
                <div className="chart-label mono">sample sales trend</div>
                <ResponsiveContainer width="100%" height={110}>
                  <AreaChart data={weeklyActive} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="wau" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F2B84B" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#F2B84B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="m" tick={{ fill: "#8A93A6", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ background: "#171D2B", border: "1px solid #232B3B", borderRadius: 8, fontSize: 12 }} />
                    <Area type="monotone" dataKey="v" stroke="#F2B84B" strokeWidth={2} fill="url(#wau)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-box fade-up" style={{ animationDelay: "0.42s" }}>
                <div className="chart-label mono">sample activity by team</div>
                <ResponsiveContainer width="100%" height={90}>
                  <BarChart data={queryVolume} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <XAxis dataKey="team" tick={{ fill: "#8A93A6", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ background: "#171D2B", border: "1px solid #232B3B", borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="v" fill="#4DD0C4" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="strip">
        <div className="wrap strip-grid">
          <div className="stat"><div className="stat-value">4</div><div className="stat-label">SQL projects shipped</div></div>
          <div className="stat"><div className="stat-value">1</div><div className="stat-label">Tableau dashboard</div></div>
          <div className="stat"><div className="stat-value">2</div><div className="stat-label">Certifications earned</div></div>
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
                  onClick={() => setGithubClicks((c) => c + 1)}
                >
                  <Github size={14} /> View on GitHub <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD SPOTLIGHT */}
      <section className="section" id="dashboard" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="section-eyebrow mono">flagship build</div>
              <h2 className="section-title display">Dashboard</h2>
            </div>
          </div>
          <div className="spotlight">
            <div>
              <div className="card-tag">Tableau Dashboard</div>
              <div className="card-title" style={{ fontSize: 22 }}>{dashboardProject.title}</div>
              <div className="pblock">
                <Target size={15} className="pblock-icon" color="var(--amber)" />
                <div>
                  <div className="pblock-label">Business problem</div>
                  <div className="pblock-text">{dashboardProject.problem}</div>
                </div>
              </div>
              <div className="pblock">
                <Lightbulb size={15} className="pblock-icon" color="var(--teal)" />
                <div>
                  <div className="pblock-label">Solution</div>
                  <div className="pblock-text">{dashboardProject.solution}</div>
                </div>
              </div>
              <div className="tags">
                {dashboardProject.tools.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>

            {TABLEAU_PUBLIC_EMBED_URL ? (
              <iframe
                className="embed-frame"
                src={TABLEAU_PUBLIC_EMBED_URL}
                title="Online Retail Sales Dashboard"
                frameBorder="0"
                allowFullScreen
              />
            ) : (
              <div className="embed-placeholder">
                <LayoutDashboard size={26} color="var(--text-dim)" />
                <div className="embed-placeholder-text">
                  Live dashboard not connected yet. Publish the workbook to Tableau Public,
                  then paste the embed URL into <code className="mono">TABLEAU_PUBLIC_EMBED_URL</code> in
                  <code className="mono"> src/App.jsx</code> — see the README for the exact steps.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section" id="certifications" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="section-eyebrow mono">credentials</div>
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
                  <div className="cert-skills">{c.skills}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="section-eyebrow mono">toolkit</div>
              <h2 className="section-title display">Skills &amp; stack</h2>
            </div>
          </div>
          <div className="skill-grid">
            {skillGroups.map((g) => (
              <div className="skill-card" key={g.title}>
                <div className="skill-title">{g.title}</div>
                <div>
                  {g.items.map((item) => (
                    <div className="skill-item" key={item}>
                      <span className="skill-dot" /> {item}
                    </div>
                  ))}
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
              onClick={() => setLinkedinClicks((c) => c + 1)}
            >
              <Linkedin size={18} />
              {linkedinClicks > 0 && <span className="social-count">{linkedinClicks}</span>}
            </a>
            <a
              className="social"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              onClick={() => setGithubClicks((c) => c + 1)}
            >
              <Github size={18} />
              {githubClicks > 0 && <span className="social-count">{githubClicks}</span>}
            </a>
            <a className="social" href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
          <div className="click-note mono">
            {githubClicks + linkedinClicks > 0
              ? `${githubClicks} GitHub clicks · ${linkedinClicks} LinkedIn clicks this session`
              : "tracking clicks on this page, like everything else I build"}
          </div>
          <div className="copyright mono">© 2026 Victor A. Boli. Built with React &amp; Recharts.</div>
        </div>
      </footer>
    </div>
  );
}
