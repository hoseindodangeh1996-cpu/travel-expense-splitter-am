import { calculateBalances, simplifyDebts } from "../calculations";
import { formatAMD } from "../lib/format";
import { Expense, Participant } from "../index";

type Props = {
  participants: Participant[];
  expenses: Expense[];
  onReset: () => void;
  onBack: () => void;
};

export default function SettlementStep({
  participants,
  expenses,
  onReset,
  onBack,
}: Props) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const balances = calculateBalances(
    participants,
    expenses
  );

  const settlements = simplifyDebts(balances);

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-semibold text-slate-500">
          Քայլ 3
        </p>

        <h1 className="mt-1 text-3xl font-black text-slate-950">
          Հաշվարկ և վերջնական հաշվեկշիռ
        </h1>

        <p className="mt-2 text-slate-600">
          Ահա ուղևորության վերջնական հաշվարկը։
        </p>
      </div>

      <div className="rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
        <p className="text-sm font-semibold text-slate-400">
          Ընդհանուր ծախս
        </p>

        <p className="mt-2 text-4xl font-black">
          {formatAMD(total)}
        </p>

        <p className="mt-3 text-sm text-slate-400">
          {expenses.length} ծախս · {participants.length} մասնակից
        </p>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-lg font-black text-slate-950">
          Յուրաքանչյուր մասնակցի հաշվեկշիռը
        </h2>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          {balances.map((person, index) => (
            <div
              key={person.participantId}
              className={`grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 ${
                index !== balances.length - 1
                  ? "border-b border-slate-200"
                  : ""
              }`}
            >
              <div className="col-span-2 sm:col-span-1">
                <p className="font-bold text-slate-950">
                  {person.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Վճարել է
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {formatAMD(person.paid)}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Իր բաժինը
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {formatAMD(person.share)}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Հաշվեկշիռ
                </p>

                <p
                  className={`mt-1 text-sm font-black ${
                    person.balance > 0.01
                      ? "text-emerald-600"
                      : person.balance < -0.01
                        ? "text-red-600"
                        : "text-slate-500"
                  }`}
                >
                  {person.balance > 0 ? "+" : ""}
                  {formatAMD(person.balance)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-lg font-black text-slate-950">
          Ո՞վ ում պետք է վճարի
        </h2>

        {settlements.length === 0 ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
            ✓ Բոլոր հաշիվներն արդեն հավասարակշռված են։
          </div>
        ) : (
          <div className="space-y-3">
            {settlements.map((settlement, index) => (
              <div
                key={`${settlement.fromId}-${settlement.toId}-${index}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 font-black text-red-600">
                      {settlement.fromName
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="font-bold text-slate-950">
                        {settlement.fromName}
                      </p>

                      <p className="text-sm text-slate-500">
                        վճարում է{" "}
                        <span className="font-semibold text-slate-800">
                          {settlement.toName}
                        </span>
                        -ին
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xl font-black text-slate-950">
                      {formatAMD(settlement.amount)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onBack}
          className="flex-1 rounded-2xl border border-slate-200 px-5 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50"
        >
          ← Փոփոխել ծախսերը
        </button>

        <button
          onClick={onReset}
          className="flex-1 rounded-2xl bg-slate-950 px-5 py-3.5 font-bold text-white transition hover:bg-slate-800"
        >
          Նոր հաշվարկ
        </button>
      </div>
    </section>
  );
}
