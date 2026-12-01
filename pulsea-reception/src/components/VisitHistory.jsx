function VisitHistory({ visits }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-base font-bold">История посещений</h3>

        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          {visits.length}
        </span>
      </div>

      {visits.length > 0 ? (
        <div className="flex flex-col">
          {visits.map((visit, index) => (
            <div
              key={`${visit}-${index}`}
              className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"
            >
              <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                ✓
              </div>

              <div>
                <p className="text-sm font-medium text-slate-700">
                  Посещение клуба
                </p>

                <p className="mt-1 text-xs text-slate-400">{visit}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-5 text-center text-sm text-slate-400">
          Посещений пока нет
        </p>
      )}
    </div>
  );
}

export default VisitHistory;
