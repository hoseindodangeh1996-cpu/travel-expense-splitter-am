"use client";

import { useState } from "react";
import ExpenseStep from "./components/ExpenseStep";
import LandingStep from "./components/LandingStep";
import ParticipantsStep from "./components/ParticipantsStep";
import ProgressBar from "./components/ProgressBar";
import SettlementStep from "./components/SettlementStep";

import { Expense, Participant } from "./index";

type Step = 1 | 2 | 3 | 4;

export default function HomePage() {
  const [step, setStep] = useState<Step>(1);

  const [participants, setParticipants] = useState<
    Participant[]
  >([]);

  const [expenses, setExpenses] = useState<Expense[]>([]);

  function resetApplication() {
    setParticipants([]);
    setExpenses([]);
    setStep(1);
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={resetApplication}
            className="flex items-center gap-2 font-black text-slate-950"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white">
              ֏
            </span>

            <span>Բաժանիր</span>
          </button>

          {step > 1 && (
            <span className="text-xs font-semibold text-slate-500">
              Ճամփորդական ծախսերի հաշվարկ
            </span>
          )}
        </header>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8">
          {step > 1 && <ProgressBar step={step} />}

          {step === 1 && (
            <LandingStep onStart={() => setStep(2)} />
          )}

          {step === 2 && (
            <ParticipantsStep
              participants={participants}
              setParticipants={setParticipants}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <ExpenseStep
              participants={participants}
              expenses={expenses}
              setExpenses={setExpenses}
              onBack={() => setStep(2)}
              onNext={() => setStep(4)}
            />
          )}

          {step === 4 && (
            <SettlementStep
              participants={participants}
              expenses={expenses}
              onBack={() => setStep(3)}
              onReset={resetApplication}
            />
          )}
        </div>

        <footer className="py-6 text-center text-xs text-slate-400">
          Պարզ և արագ ճանապարհորդական հաշվարկներ
        </footer>
      </div>
    </main>
  );
}
