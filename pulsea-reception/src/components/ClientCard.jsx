import MembershipInfo from "./MembershipInfo";
import VisitHistory from "./VisitHistory";
import SellMembership from "./SellMembership";

function ClientCard({
  client,
  plan,
  status,
  onVisit,
  onSellMembership,
}) {
  if (!client) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-violet-50 text-2xl text-violet-500">
          +
        </div>

        <h2 className="text-lg font-semibold">Выберите клиента</h2>

        <p className="mt-2 max-w-xs text-sm text-slate-400">
          Выберите клиента из списка слева, чтобы посмотреть его информацию
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-violet-100 text-lg font-bold text-violet-600">
            {client.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{client.name}</h2>

            <p className="mt-1 text-sm text-slate-500">{client.phone}</p>
          </div>

          <StatusBadge status={status} />
        </div>
      </div>

      <MembershipInfo
        membership={client.membership}
        plan={plan}
        status={status}
      />

      {client.membership &&
        status === "Активен" && (
          <button
            onClick={onVisit}
            className="w-full rounded-xl bg-violet-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-600 active:scale-[0.99]"
          >
            Отметить посещение
          </button>
              )}

      {status !== "Активен" && (
        <SellMembership onSellMembership={onSellMembership} />
      )}

      <VisitHistory visits={client.visits} />

    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Активен: "bg-emerald-50 text-emerald-700",
    Истёк: "bg-red-50 text-red-600",
    "Занятия закончились": "bg-amber-50 text-amber-700",
    "Нет абонемента": "bg-slate-100 text-slate-500",
  };

  return (
    <span
      className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
        styles[status] || styles["Нет абонемента"]
      }`}
    >
      {status}
    </span>
  );
}

export default ClientCard;
