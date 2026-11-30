"use client";

import { FormEvent, useEffect, useState } from "react";
import { Expense, Participant } from "@/types";
import { formatAMD } from "../lib/format";

type Props = {
  participants: Participant[];
  expenses: Expense[];
  setExpenses: React.Dispatch<
    React.SetStateAction<Expense[]>
  >;
  onNext: () => void;
  onBack: () => void;
};

export default function ExpenseStep({
  participants,
  expenses,
  setExpenses,
  onNext,
  onBack,
}: Props) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [payerId, setPayerId] = useState(
    participants[0]?.id ?? ""
  );

  const [beneficiaryIds, setBeneficiaryIds] = useState<
    string[]
  >(participants.map((participant) => participant.id));

  useEffect(() => {
    if (
      participants.length &&
      !participants.some(
        (participant) => participant.id === payerId
      )
    ) {
      setPayerId(participants[0].id);
    }
  }, [participants, payerId]);

  const allSelected =
    beneficiaryIds.length === participants.length;

  const canSubmit =
    title.trim().length > 0 &&
    Number(amount) > 0 &&
    payerId &&
    beneficiaryIds.length > 0;

  function toggleParticipant(id: string) {
    setBeneficiaryIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function selectAll() {
    if (allSelected) {
      setBeneficiaryIds([]);
    } else {
      setBeneficiaryIds(
        participants.map((participant) => participant.id)
      );
    }
  }

  function addExpense(event: FormEvent) {
    event.preventDefault();

    if (!canSubmit) return;

    setExpenses((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        amount: Number(amount),
        payerId,
        beneficiaryIds,
      },
    ]);

    setTitle("");
    setAmount("");
    setBeneficiaryIds(
      participants.map((participant) => participant.id)
    );
  }

  function removeExpense(id: string) {
    setExpenses((current) =>
      current.filter((expense) => expense.id !== id)
    );
  }

  function getName(id: string) {
    return (
      participants.find(
        (participant) => participant.id === id
      )?.name ?? "Անհայտ"
    );
  }

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-semibold text-slate-500">
          Քայլ 2
        </p>

        <h1 className="mt-1 text-3xl font-black text-slate-950">
          Ծախսեր
        </h1>

        <p className="mt-2 text-slate-600">
          Մուտքագրեք ուղևորության ընթացքում կատարված
          ծախսերը։
        </p>
      </div>

      <form
        onSubmit={addExpense}
        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">
              Ծախսի անվանում
            </span>

            <input
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="Օրինակ՝ հյուրանոց"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">
              Գումար
            </span>

            <div className="relative">
              <input
                type="number"
                min="0"
                step="1"
                value={amount}
                onChange={(event) =>
                  setAmount(event.target.value)
                }
                placeholder="Օրինակ՝ 25000"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-12 outline-none focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                ֏
              </span>
            </div>
          </label>

          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-bold text-slate-700">
              Ո՞վ է վճարել
            </span>

            <select
              value={payerId}
              onChange={(event) =>
                setPayerId(event.target.value)
              }
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
            >
              {participants.map((participant) => (
                <option
                  key={participant.id}
                  value={participant.id}
                >
                  {participant.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-700">
              Ո՞ւմ համար է ծախսը
            </span>

            <button
              type="button"
              onClick={selectAll}
              className="text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              {allSelected
                ? "Հանել բոլորի ընտրությունը"
                : "Ընտրել բոլորին"}
            </button>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {participants.map((participant) => {
              const selected = beneficiaryIds.includes(
                participant.id
              );

              return (
                <button
                  key={participant.id}
                  type="button"
                  onClick={() =>
                    toggleParticipant(participant.id)
                  }
                  className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                    selected
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border text-xs ${
                      selected
                        ? "border-white bg-white text-slate-900"
                        : "border-slate-300"
                    }`}
                  >
                    {selected ? "✓" : ""}
                  </span>

                  <span className="font-medium">
                    {participant.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {beneficiaryIds.length === 0 && (
          <p className="mt-3 text-sm text-red-600">
            Ընտրեք առնվազն մեկ մասնակից։
          </p>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-6 w-full rounded-2xl bg-slate-950 px-5 py-3.5 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          + Ավելացնել ծախս
        </button>
      </form>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-950">
            Ավելացված ծախսեր
          </h2>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">
            {expenses.length}
          </span>
        </div>

        {expenses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            Ծախսեր դեռ չեն ավելացվել։
          </div>
        ) : (
          <div className="space-y-3">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-slate-950">
                      {expense.title}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Վճարել է՝{" "}
                      <span className="font-semibold">
                        {getName(expense.payerId)}
                      </span>
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Բաժանվում է՝{" "}
                      {expense.beneficiaryIds.length ===
                      participants.length
                        ? "բոլորի միջև"
                        : expense.beneficiaryIds
                            .map(getName)
                            .join(", ")}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-black text-slate-950">
                      {formatAMD(expense.amount)}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        removeExpense(expense.id)
                      }
                      aria-label="Հեռացնել ծախսը"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 font-bold text-red-600 hover:bg-red-100"
                    >
                      −
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="rounded-2xl px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          ← Հետ
        </button>

        <button
          onClick={onNext}
          disabled={expenses.length === 0}
          className="rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Հաշվել →
        </button>
      </div>
    </section>
  );
}
