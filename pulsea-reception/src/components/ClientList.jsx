function ClientList({
  clients,
  search,
  setSearch,
  onSelectClient,
  selectedClientId,
}) {
  const filteredClients = clients.filter((client) => {
    const query = search.toLowerCase();

    return (
      client.name.toLowerCase().includes(query) ||
      client.phone.includes(query)
    );
  });

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Клиенты</h2>

        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          {clients.length}
        </span>
      </div>

      <input
        type="text"
        placeholder="Поиск по имени или телефону..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-1 focus:ring-violet-100"
      />

      <div className="mt-4 flex flex-col gap-2">
        {filteredClients.length > 0 ? (
          filteredClients.map((client) => {
            const isSelected = selectedClientId === client.id;

            return (
              <button
                key={client.id}
                onClick={() => onSelectClient(client.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? "border-violet-200 bg-violet-50"
                    : "border-transparent hover:bg-slate-50"
                }`}
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-violet-100 text-sm font-bold text-violet-600">
                  {client.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {client.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {client.phone}
                  </p>
                </div>
              </button>
            );
          })
        ) : (
          <p className="py-8 text-center text-sm text-slate-400">
            Клиенты не найдены
          </p>
        )}
      </div>
    </div>
  );
}

export default ClientList;
