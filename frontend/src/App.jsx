
import { useState, useEffect } from "react";
import {
  LayoutDashboard, GitBranch, Code2, Network,
  BarChart3, Settings, Search, Bell,
  Plus, ArrowUpRight, FolderCode,
  Sparkles, Activity, Clock3, X
} from "lucide-react";

import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [repositories, setRepositories] = useState([]);
  useEffect(() => {
  async function loadRepositories() {
    try {
      const response = await axios.get(
        `${API_URL}/api/repositories`
      );

      setRepositories(response.data);
    } catch (error) {
      console.error("Failed to load repositories:", error);
    }
  }

  loadRepositories();
}, []);
  const [showModal, setShowModal] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


async function addRepository(e) {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    // Step 1: Fetch GitHub repository details
    const response = await axios.get(
      `${API_URL}/api/repositories/preview`,
      {
        params: { url: repoUrl }
      }
    );

    const repo = response.data;

    // Step 2: Save repository in database
    const savedResponse = await axios.post(
      `${API_URL}/api/repositories`,
      repo
    );

    // Step 3: Update dashboard
    setRepositories(prev => [
      savedResponse.data.repository,
      ...prev
    ]);

    setRepoUrl("");
    setShowModal(false);

  } catch (err) {
    if (err.response?.status === 409) {
      setError("This repository already exists!");
    } else {
      setError(
        err.response?.data?.detail ||
        "Unable to connect to RepoScope backend."
      );
    }
  } finally {
    setLoading(false);
  }
}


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

            <button
              className="primary-button"
              onClick={() => {
                setError("");
                setShowModal(true);
              }}
            >
              <Plus size={18} /> Add repository
            </button>
          </div>

          <div className="stats-grid">
            <Stat
              icon={<GitBranch />}
              label="Repositories"
              value={String(repositories.length).padStart(2, "0")}
              note="Connected projects"
            />

            <Stat
              icon={<Code2 />}
              label="Languages"
              value={String(
                new Set(repositories.map(r => r.language).filter(Boolean)).size
              ).padStart(2, "0")}
              note="Detected languages"
            />

            <Stat
              icon={<Activity />}
              label="Analyses"
              value="00"
              note="Ready to explore"
            />

            <Stat
              icon={<Clock3 />}
              label="Last activity"
              value={repositories.length ? "Today" : "—"}
              note="Repository activity"
            />
          </div>

          <div className="section-heading">
            <div>
              <h2>Recent repositories</h2>
              <p>Your connected development projects</p>
            </div>
          </div>

          <div className="repository-grid">

            {repositories.length === 0 ? (
              <div className="empty-state">
                <FolderCode size={35} />
                <h3>No repositories yet</h3>
                <p>
                  Connect your first GitHub repository to get started.
                </p>
                <button
                  className="secondary-button"
                  onClick={() => setShowModal(true)}
                >
                  <Plus size={16} /> Add your first repository
                </button>
              </div>
            ) : (
              repositories.map(repo => (
                <div className="repo-card" key={repo.full_name}>

                  <div className="repo-card-top">
                    <div className="repo-icon">
                      <FolderCode size={21} />
                    </div>
                    <span className="repo-status">Connected</span>
                  </div>

                  <h3>{repo.name}</h3>
                  <p>{repo.description || "No description available."}</p>

                  <div className="repo-footer">
                    <span>
                      <i style={{
                        background:
                          repo.language === "Python"
                            ? "#3776AB"
                            : "#E8C547"
                      }} />
                      {repo.language || "Unknown"}
                    </span>

                    <small>★ {repo.stars.toLocaleString()}</small>
                  </div>

                  <a
                    className="repo-link"
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub <ArrowUpRight size={14} />
                  </a>

                </div>
              ))
            )}

          </div>

          <div className="insight-panel">
            <div className="insight-icon">
              <Sparkles size={23} />
            </div>

            <div>
              <h3>Your codebase intelligence starts here.</h3>
              <p>
                Connect a GitHub repository to explore its structure,
                understand dependencies and ask AI questions about your code.
              </p>
            </div>
          </div>

        </section>
      </main>

      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => {
            if (!loading) setShowModal(false);
          }}
        >
          <div
            className="repo-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="modal-header">
              <div>
                <h2>Connect repository</h2>
                <p>Import a public GitHub repository into RepoScope.</p>
              </div>

              <button
                className="icon-button"
                onClick={() => setShowModal(false)}
                disabled={loading}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addRepository}>

              <label htmlFor="repo-url">
                GitHub repository URL
              </label>

              <div className="url-input-wrapper">
                <GitBranch size={19} />
                <input
                  id="repo-url"
                  type="url"
                  placeholder="https://github.com/username/repository"
                  value={repoUrl}
                  onChange={e => setRepoUrl(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="primary-button analyze-button"
                disabled={loading}
              >
                {loading ? "Fetching repository..." : "Analyze repository"}
                {!loading && <ArrowUpRight size={17} />}
              </button>

            </form>

            <p className="modal-note">
              Currently supporting publicly accessible GitHub repositories.
            </p>

          </div>
        </div>
      )}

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
