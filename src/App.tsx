import { AuthGuard } from "./components/auth/AuthGuard";
import { AppLayout } from "./components/layout/AppLayout";
import type { Tab } from "./components/layout/TabNav";

// Placeholder tab content — will be replaced in future steps
function TabContent({ tab }: { tab: Tab }) {
  const labels: Record<Tab, string> = {
    jobs: "Jobs — Create and manage your automation jobs",
    responses: "Responses — See today's orders and history",
    forwarding: "Forwarding — Configure WhatsApp / Teams / Email dispatch",
    invoice: "Invoice — Verify vendor invoices against your records",
    setup: "Setup — Configure SharePoint and Power Automate",
  };
  return (
    <div style={{ padding: 32, color: "#616161", fontSize: 14 }}>
      {labels[tab]}
    </div>
  );
}

export default function App() {
  return (
    <AuthGuard>
      <AppLayout>
        {(activeTab) => <TabContent tab={activeTab} />}
      </AppLayout>
    </AuthGuard>
  );
}
