import { useState } from "react";
import GroupsPage from "./todo/pages/GroupsPage";
import "./App.css";

const TABS = [
  { id: "groups", label: "Groups" },
  { id: "channels", label: "Channels" },
  { id: "messages", label: "Messages" },
  { id: "users", label: "Users" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("groups");

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container py-3 d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <strong className="fs-4 text-primary">CampusTalk</strong>
            <p className="mb-0 text-secondary">Pengembangan Aplikasi Web II</p>
          </div>

          <nav className="nav nav-pills" aria-label="Navigasi Entitas CampusTalk">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
                aria-current={activeTab === tab.id ? "page" : undefined}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="container py-4 py-md-5">
        {activeTab === "groups" && <GroupsPage />}

        {activeTab !== "groups" && (
          <section className="alert alert-info">
            <h2 className="h5">Modul {TABS.find((t) => t.id === activeTab)?.label}</h2>
            <p className="mb-0">Halaman ini disiapkan untuk modul entitas rekan tim atau penyesuaian berikutnya.</p>
          </section>
        )}
      </main>
    </div>
  );
}