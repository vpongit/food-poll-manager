import styles from "./TabNav.module.css";

export type Tab = "jobs" | "responses" | "forwarding" | "invoice" | "setup";

const TABS: { id: Tab; label: string }[] = [
  { id: "jobs", label: "Jobs" },
  { id: "responses", label: "Responses" },
  { id: "forwarding", label: "Forwarding" },
  { id: "invoice", label: "Invoice" },
  { id: "setup", label: "Setup" },
];

interface TabNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function TabNav({ activeTab, onTabChange }: TabNavProps) {
  return (
    <nav className={styles.nav}>
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`${styles.tab} ${activeTab === tab.id ? styles.active : ""}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
