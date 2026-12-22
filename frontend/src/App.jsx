
import {
  LayoutDashboard, GitBranch, Code2, Network,
  BarChart3, Settings, Search, Bell,
  Plus, ArrowUpRight, FolderCode,
  Sparkles, Activity, Clock3
} from "lucide-react";

import "./App.css";

const repositories = [
  {
    name: "finetrack",
    description: "Personal finance management application",
    language: "Python",
    color: "#3776AB",
    updated: "2 hours ago"
  },
  {
    name: "reposcope",
    description: "AI-powered codebase intelligence platform",
    language: "JavaScript",
    color: "#E8C547",
    updated: "Just now"
  },
  {
    name: "cyberguard",
    description: "AI-powered network threat detection",
    language: "Python",
    color: "#3776AB",
    updated: "Yesterday"
  }
];

function App() {
  return (
    <div className="app-layout">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Code2 size={23} />
          </div>
          <span>Repo<span className="accent">Scope</span></span>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          <a className="nav-item active">
            <LayoutDashboard size={18} /> Dashboard
          </a>
          <a className="nav-item">
            <GitBranch size={18} /> Repositories
          </a>
          <a className="nav-item">
            <Code2 size={18} /> Code Explorer
          </a>
          <a className="nav-item">
            <Network size={18} /> Architecture
          </a>
          <a className="nav-item">
            <BarChart3 size={18} /> Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item">
            <Settings size={18} /> Settings
          </a>
          <div className="profile">
            <div className="avatar">P</div>
            <div>
              <strong>Developer</strong>
              <small>Personal workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Dashboard
          </div>
          <div className="top-actions">
            <button className="icon-button">
              <Search size={18} />
            </button>
            <button className="icon-button">
              <Bell size={18} />
            </button>
            <div className="avatar">P</div>
          </div>
        </header>

        <section className="dashboard">

          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <Sparkles size={14} /> YOUR DEVELOPMENT WORKSPACE
              </div>
              <h1>Dashboard</h1>
              <p>Understand your code. Explore your projects.</p>
            </div>

            <button className="primary-button">
              <Plus size={18} /> Add repository
            </button>
          </div>

          <div className="stats-grid">
            <Stat icon={<GitBranch />} label="Repositories"
              value="03" note="Connected projects" />
            <Stat icon={<Code2 />} label="Languages"
              value="02" note="Detected languages" />
            <Stat icon={<Activity />} label="Analyses"
              value="00" note="Ready to explore" />
            <Stat icon={<Clock3 />} label="Last activity"
              value="Today" note="Project initialized" />
          </div>

          <div className="section-heading">
            <div>
              <h2>Recent repositories</h2>
              <p>Your connected development projects</p>
            </div>
            <button className="text-button">
              View all <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="repository-grid">
            {repositories.map((repo) => (
              <div className="repo-card" key={repo.name}>
                <div className="repo-card-top">
                  <div className="repo-icon">
                    <FolderCode size={21} />
                  </div>
                  <span className="repo-status">Connected</span>
                </div>

                <h3>{repo.name}</h3>
                <p>{repo.description}</p>

                <div className="repo-footer">
                  <span>
                    <i style={{background: repo.color}} />
                    {repo.language}
                  </span>
                  <small>{repo.updated}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="insight-panel">
            <div className="insight-icon">
              <Sparkles size={23} />
            </div>
            <div>
              <h3>Your codebase intelligence starts here.</h3>
              <p>Connect a GitHub repository to explore its structure,
                understand dependencies and ask AI questions about your code.</p>
            </div>
            <button className="secondary-button">
              Explore features <ArrowUpRight size={16} />
            </button>
          </div>

        </section>
      </main>
    </div>
  );
}

function Stat({ icon, label, value, note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        {icon}
      </div>
      <h2>{value}</h2>
      <small>{note}</small>
    </div>
  );
}

export default App;
