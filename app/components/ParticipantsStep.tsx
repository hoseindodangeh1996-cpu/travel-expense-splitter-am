"use client";

import { FormEvent, useState } from "react";
import { Participant } from "@/types";

type Props = {
  participants: Participant[];
  setParticipants: React.Dispatch<
    React.SetStateAction<Participant[]>
  >;
  onNext: () => void;
  onBack: () => void;
};

export default function ParticipantsStep({
  participants,
  setParticipants,
  onNext,
  onBack,
}: Props) {
  const [name, setName] = useState("");

  function addParticipant(event: FormEvent) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    setParticipants((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: trimmedName,
      },
    ]);

    setName("");
  }

  function removeParticipant(id: string) {
    setParticipants((current) =>
      current.filter((participant) => participant.id !== id)
    );
  }

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-semibold text-slate-500">
          Քայլ 1
        </p>

        <h1 className="mt-1 text-3xl font-black text-slate-950">
          Մասնակիցներ
        </h1>

        <p className="mt-2 text-slate-600">
          Ավելացրեք ճանապարհորդությանը մասնակցող բոլոր
          մարդկանց։
        </p>
      </div>

      <form
        onSubmit={addParticipant}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Մասնակցի անունը"
          className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
        />

        <button
          type="submit"
          disabled={!name.trim()}
          className="rounded-2xl bg-slate-900 px-5 py-3.5 font-bold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          + Ավելացնել
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {participants.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            Մասնակիցներ դեռ չկան։
          </div>
        ) : (
          participants.map((participant, index) => (
            <div
              key={participant.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-700">
                  {index + 1}
                </div>

                <span className="font-semibold text-slate-900">
                  {participant.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  removeParticipant(participant.id)
                }
                aria-label="Հեռացնել մասնակցին"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 font-bold text-red-600 transition hover:bg-red-100"
              >
                −
              </button>
            </div>
          ))
        )}
      </div>

      {participants.length > 0 &&
        participants.length < 2 && (
          <p className="mt-4 text-sm text-amber-700">
            Շարունակելու համար անհրաժեշտ է առնվազն երկու
            մասնակից։
          </p>
        )}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="rounded-2xl px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          ← Հետ
        </button>

        <button
          onClick={onNext}
          disabled={participants.length < 2}
          className="rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Հաջորդ →
        </button>
      </div>
    </section>
  );
}
