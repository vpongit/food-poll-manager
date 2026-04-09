import { useState } from "react";
import { Header } from "./Header";
import { TabNav, type Tab } from "./TabNav";
import styles from "./AppLayout.module.css";

interface AppLayoutProps {
  children: (activeTab: Tab) => React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [activeTab, setActiveTab] = useState<Tab>("jobs");

  return (
    <div className={styles.container}>
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
      <main className={styles.content}>{children(activeTab)}</main>
    </div>
  );
}
