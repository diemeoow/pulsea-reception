function MembershipInfo({ membership, plan, status }) {
  if (!membership || !plan) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h3 className="text-base font-bold">Абонемент</h3>

        <p className="mt-4 text-sm text-slate-400">
          У клиента пока нет абонемента
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-base font-bold">Информация об абонементе</h3>

        <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-600">
          {plan.title}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InfoItem
          label="Осталось посещений"
          value={
            membership.visitsLeft === null
              ? "Безлимит"
              : membership.visitsLeft
          }
        />

        <InfoItem
          label="Дата окончания"
          value={membership.endDate}
        />

        <InfoItem
          label="Стоимость"
          value={`${plan.price.toLocaleString("ru-RU")} ₽`}
        />

        <InfoItem label="Статус" value={status} />
      </div>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-400">{label}</p>

      <p className="mt-2 text-base font-semibold text-slate-800">
        {value}
      </p>
    </div>
  );
}

export default MembershipInfo;
