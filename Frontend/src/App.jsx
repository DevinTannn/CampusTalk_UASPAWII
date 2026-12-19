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
    <main>
      <header>
        <div>
          <strong>CampusTalk</strong>
          <p>Pengembangan Aplikasi Web II</p>
        </div>

        <nav aria-label="Navigasi Entitas CampusTalk">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? "page" : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <hr />

      {activeTab === "groups" && <GroupsPage />}

      {activeTab !== "groups" && (
        <section>
          <h2>Modul {TABS.find((t) => t.id === activeTab)?.label}</h2>
          <p>Halaman ini disiapkan untuk modul entitas rekan tim atau penyesuaian berikutnya.</p>
        </section>
      )}
    </main>
  );
}