import { useState } from "react";
import { plans } from "../data";

function SellMembership({ onSellMembership }) {
  const [selectedPlanId, setSelectedPlanId] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedPlanId) return;

    onSellMembership(selectedPlanId);
    setSelectedPlanId("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4"
    >
      <h3 className="text-base font-bold">Продать абонемент</h3>

      <p className="mt-1 text-sm text-slate-400">
        Выберите подходящий тариф
      </p>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-slate-600">
          Тип абонемента
        </label>

        <select
          value={selectedPlanId}
          onChange={(event) => setSelectedPlanId(event.target.value)}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-violet-400 focus:ring-1 focus:ring-violet-100"
        >
          <option value="">Выберите тариф</option>

          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.title} - {plan.price.toLocaleString("ru-RU")} ₽
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={!selectedPlanId}
        className="mt-5 w-full rounded-xl bg-violet-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Оформить абонемент
      </button>
    </form>
  );
}

export default SellMembership;
