# Բաժանիր — travel expense splitter (Armenia)

A small web app for splitting shared travel expenses between friends, in Armenian, with amounts in Armenian dram (֏).
Add the people on the trip, record who paid for what and who it was for, and the app works out the balances and the
fewest payments needed to settle up.

> اپ تقسیم هزینه‌های سفر (دنگی) به زبان ارمنی و با واحد درام. افراد و هزینه‌ها را وارد می‌کنید و اپ حساب می‌کند چه کسی
> به چه کسی چقدر بدهکار است.

## How it works

1. **Start** — landing screen.
2. **Participants** — add everyone on the trip.
3. **Expenses** — for each expense: amount, who paid, and who it was shared between.
4. **Settlement** — each person's balance and the list of payments to settle.

All data stays in the browser; there is no backend.

## Tech

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Project layout

| Path | Contents |
|---|---|
| `app/page.tsx` | Step-by-step flow and app state |
| `app/components/` | `LandingStep`, `ParticipantsStep`, `ExpenseStep`, `SettlementStep`, `ProgressBar` |
| `app/calculations.ts` | Balance and settlement calculations |
| `app/format.ts` | Dram formatting (`hy-AM`) |
