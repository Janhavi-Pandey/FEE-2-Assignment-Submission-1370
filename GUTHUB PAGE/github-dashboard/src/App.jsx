
import React, { useState } from "react";
import {
  Menu, Code2, Home, Globe, Pin, Search, Users, Plus,
  CircleDot, GitPullRequest, BookOpen, Inbox, Bot,
  ChevronDown, MessageSquare, Cloud, Bug, FileCode2,
  GitBranch, Gauge, Send, SlidersHorizontal, X,
  Terminal, Sparkles
} from "lucide-react";

import "./index.css";

const repositories = [
  "Janhavi-Pandey/FixBuddy",
  "kestra-io/kestra",
  "ronisarkarexe/story-spark-ai",
  "Janhavi-Pandey/Finova",
  "Janhavi-Pandey/Janhavi-Pandey",
  "Janhavi-Pandey/FEE-2-Assignment-Submission-1370",
  "Janhavi-Pandey/Handwritten-Digit-Classification-using-Multiple-"
];

const changelog = [
  "Billing contact email verification is now available",
  "New GitHub Apps and OAuth apps require expiring user tokens",
  "Copilot usage metrics API adds user pull request activity",
  "GitHub Copilot in VS Code, November 2026 releases"
];

function Avatar({ small = false }) {
  return (
    <div className={`avatar ${small ? "avatar-small" : ""}`}>
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Home");
  const [showTip, setShowTip] = useState(true);
  const [search, setSearch] = useState("");
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2500);
  };

  const filteredRepos = repositories.filter((repo) =>
    repo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">

      {/* TOP NAVIGATION */}
      <header className="topbar">
        <div className="top-left">
          <button
            className="icon-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={23} />
          </button>

          <Code2
            size={39}
            className="github-mark"
            strokeWidth={2.2}
          />

          <strong className="dashboard-label">Dashboard</strong>
        </div>

        <div className="top-actions">
          <div className="global-search">
            <Search size={19} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type / to search"
            />

            <kbd>/</kbd>

            <button onClick={() => notify("Search activated")}>
              <Terminal size={20} />
            </button>
          </div>

          <button
            className="icon-button"
            onClick={() => notify("Organizations")}
          >
            <Users size={20} />
          </button>

          <button
            className="icon-button"
            onClick={() => notify("Create new")}
          >
            <Plus size={22} />
            <ChevronDown size={13} />
          </button>

          <button
            className="icon-button"
            onClick={() => setActive("Issues")}
          >
            <CircleDot size={21} />
          </button>

          <button
            className="icon-button"
            onClick={() => setActive("Pull requests")}
          >
            <GitPullRequest size={21} />
          </button>

          <button
            className="icon-button"
            onClick={() => notify("Discussions")}
          >
            <BookOpen size={20} />
          </button>

          <button
            className="icon-button"
            onClick={() => notify("Inbox")}
          >
            <Inbox size={20} />
          </button>

          <button
            className="profile-button"
            onClick={() => notify("Profile")}
          >
            <Avatar />
          </button>
        </div>
      </header>

      <div className="workspace">

        {/* LEFT SIDEBAR */}
        <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

          <nav className="side-nav">
            <button
              className={`nav-item ${active === "Home" ? "selected" : ""}`}
              onClick={() => setActive("Home")}
            >
              <Home size={21} />
              <span>Home</span>
              <Pin className="pin-blue" size={20} fill="currentColor" />
            </button>

            <button
              className={`nav-item ${active === "Feed" ? "selected" : ""}`}
              onClick={() => setActive("Feed")}
            >
              <Globe size={21} />
              <span>Feed</span>
              <Pin className="pin-muted" size={20} />
            </button>
          </nav>

          {showTip && (
            <div className="pin-tip">
              <div className="tip-heading">
                Pin your homepage
                <span className="new-pill">New</span>
              </div>

              <p>
                Choose whether github.com opens to Home or Feed.
                Select the pin next to either one.
              </p>

              <button
                className="got-it"
                onClick={() => setShowTip(false)}
              >
                Got it
              </button>
            </div>
          )}

          <div className="sidebar-rule" />

          <div className="repo-heading">
            <span>Top repositories</span>
            <Search size={20} />
          </div>

          <div className="repo-list">
            {filteredRepos.slice(0, showAllRepos ? 20 : 7).map((repo) => (
              <button
                className="repo-item"
                key={repo}
                onClick={() => notify(`Selected ${repo}`)}
              >
                <Avatar small />
                <span>{repo}</span>
              </button>
            ))}
          </div>

          <button
            className="show-more"
            onClick={() => setShowAllRepos(!showAllRepos)}
          >
            {showAllRepos ? "Show less" : "Show more"}
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-area">

          <div className="main-column">

            {/* WELCOME */}
            <div className="welcome-row">
              <div className="welcome-title">
                <Bot size={34} />
                <h1>Good morning, Janhavi-Pandey!</h1>
              </div>

              <button
                className="preview"
                onClick={() => notify("Preview mode")}
              >
                Preview
              </button>
            </div>

            {/* COPILOT PROMPT */}
            <section className="prompt-card">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask anything or type @ to add context"
              />

              <div className="prompt-controls">
                <button
                  className="control-button"
                  onClick={() => notify("Ask mode selected")}
                >
                  <MessageSquare size={19} />
                  Ask
                  <ChevronDown size={14} />
                </button>

                <button
                  className="control-button repo-select"
                  onClick={() => notify("All repositories")}
                >
                  <BookOpen size={19} />
                  All repositories
                  <ChevronDown size={14} />
                </button>

                <button
                  className="icon-button"
                  onClick={() => notify("Add context")}
                >
                  <Plus size={21} />
                </button>

                <div className="control-spacer" />

                <button
                  className="text-control"
                  onClick={() => notify("Auto mode")}
                >
                  <GitBranch size={19} />
                  Auto
                  <ChevronDown size={14} />
                </button>

                <button
                  className="text-control optimization"
                  onClick={() => notify("Optimized for Balance")}
                >
                  Optimized for: Balance
                  <ChevronDown size={14} />
                </button>

                <button
                  className="icon-button"
                  onClick={() => notify("Settings")}
                >
                  <Gauge size={20} />
                </button>

                <button
                  className="send-button"
                  onClick={() =>
                    notify(prompt.trim() ? "Prompt submitted" : "Enter a prompt first")
                  }
                >
                  <Send size={22} />
                </button>
              </div>
            </section>

            {/* QUICK ACTIONS */}
            <div className="quick-actions">
              <button onClick={() => notify("Debug workspace opened")}>
                <Bug size={20} />
                Debug
              </button>

              <button onClick={() => notify("Agent workspace opened")}>
                <Cloud size={21} />
                Agent
              </button>

              <button onClick={() => notify("Create issue")}>
                <span className="dotted-circle" />
                Create issue
              </button>

              <button onClick={() => notify("Write code")}>
                <FileCode2 size={20} />
                Write code
                <ChevronDown size={14} />
              </button>

              <button onClick={() => notify("Git actions")}>
                <GitBranch size={20} />
                Git
                <ChevronDown size={14} />
              </button>
            </div>

            {/* COPILOT BANNER */}
            {bannerVisible && (
              <section className="copilot-banner">
                <div className="banner-dots" />

                <div className="banner-copy">
                  <div>
                    <strong>The GitHub Copilot app</strong>
                    <span className="new-pill">New</span>
                  </div>

                  <p>
                    An agent-driven desktop experience built natively on GitHub.
                  </p>
                </div>

                <button
                  className="download-button"
                  onClick={() => notify("Download selected")}
                >
                  Download for Windows
                  <ChevronDown size={14} />
                </button>

                <button
                  className="banner-close"
                  onClick={() => setBannerVisible(false)}
                >
                  <X size={17} />
                </button>
              </section>
            )}

            {/* PULL REQUESTS */}
            <section className="dashboard-section">
              <div className="section-heading">
                <h2>Pull requests</h2>

                <button onClick={() => setActive("Pull requests")}>
                  View all
                </button>

                <SlidersHorizontal size={19} />
              </div>

              <div className="empty-state">
                No pull requests found, try a different filter.
              </div>
            </section>

            {/* ISSUES */}
            <section className="dashboard-section issues-section">
              <div className="section-heading">
                <h2>Issues</h2>

                <button onClick={() => setActive("Issues")}>
                  View all
                </button>

                <SlidersHorizontal size={19} />
              </div>

              <div className="empty-state">
                No issues found, try a different filter.
              </div>
            </section>

          </div>

          {/* RIGHT CHANGELOG */}
          <aside className="right-column">
            <section className="changelog-card">
              <h2>Latest from our changelog</h2>

              <div className="timeline">
                {changelog.map((item, index) => (
                  <div className="timeline-item" key={index}>
                    <span className="timeline-dot" />

                    <div>
                      <time>2 days ago</time>
                      <p>{item}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="changelog-link"
                onClick={() => notify("Opening changelog")}
              >
                View changelog →
              </button>
            </section>
          </aside>

        </main>
      </div>

      {/* NOTIFICATION */}
      {notice && (
        <div className="toast">
          <Sparkles size={16} />
          {notice}
        </div>
      )}

    </div>
  );
}

export default App;
