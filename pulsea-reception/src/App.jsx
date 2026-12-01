import { useState, useEffect } from "react";
import { clients as initialClients, plans } from "./data";
import ClientList from "./components/ClientList";
import ClientCard from "./components/ClientCard";


function App() {
    const [clients, setClients] = useState(() => {
        const savedClients = localStorage.getItem("clients");

        return savedClients
        ? JSON.parse(savedClients)
        : initialClients;
    });

  const [search, setSearch] = useState("");
  const [selectedClientId, setSelectedClientId] = useState(null);

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const selectedClient = clients.find(
    (client) => client.id === selectedClientId
  );

  const currentPlan = plans.find(
    (plan) => plan.id === selectedClient?.membership?.planId
  );

  const getMembershipStatus = (membership) => {
    if (!membership) return "Нет абонемента";

    const today = new Date().toISOString().split("T")[0];

    if (membership.endDate < today) return "Истёк";
    if (membership.visitsLeft === 0) return "Занятия закончились";

    return "Активен";
  };

  const status = selectedClient
    ? getMembershipStatus(selectedClient.membership)
    : null;

  const activeMemberships = clients.filter(
    (client) => getMembershipStatus(client.membership) === "Активен"
  ).length;

  const inactiveMemberships = clients.length - activeMemberships;

  const handleVisit = () => {
    if (!selectedClient || status !== "Активен") return;

    const today = new Date().toISOString().split("T")[0];

    setClients((prevClients) =>
      prevClients.map((client) => {
        if (client.id !== selectedClientId) return client;

        return {
          ...client,
          membership: {
            ...client.membership,
            visitsLeft:
              client.membership.visitsLeft === null
                ? null
                : client.membership.visitsLeft - 1,
          },
          visits: [today, ...client.visits],
        };
      })
    );
  };

  const handleSellMembership = (planId) => {
    const plan = plans.find((item) => item.id === Number(planId));

    if (!plan || !selectedClient) return;

    const today = new Date();
    const endDate = new Date(today);
    endDate.setDate(endDate.getDate() + plan.days);

    setClients((prevClients) =>
      prevClients.map((client) =>
        client.id === selectedClientId
          ? {
              ...client,
              membership: {
                planId: plan.id,
                endDate: endDate.toISOString().split("T")[0],
                visitsLeft: plan.visits,
              },
            }
          : client
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
            <div>
                <h1 className="text-lg font-bold">Панель управления</h1>
                <span className="text-xs text-slate-400">
                Управление клиентами и посещениями
                </span>
            </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
          <ClientList
            clients={clients}
            search={search}
            setSearch={setSearch}
            onSelectClient={setSelectedClientId}
            selectedClientId={selectedClientId}
          />

          <ClientCard
            client={selectedClient}
            plan={currentPlan}
            status={status}
            onVisit={handleVisit}
            onSellMembership={handleSellMembership}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
