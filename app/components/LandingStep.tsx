type Props = {
  onStart: () => void;
};

export default function LandingStep({ onStart }: Props) {
  return (
    <section className="flex min-h-[600px] flex-col items-center justify-center text-center">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-900 text-4xl">
        ✈️
      </div>

      <div className="max-w-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Ճամփորդական ծախսեր
        </p>

        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Բաժանեք ծախսերը
          <span className="block text-slate-500">
            առանց բարդ հաշվարկների
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-md text-base leading-7 text-slate-600 sm:text-lg">
          Ավելացրեք ուղևորության մասնակիցներին և ծախսերը,
          իսկ համակարգը ինքնուրույն կհաշվի, թե ով ում որքան
          պետք է վճարի։
        </p>

        <button
          onClick={onStart}
          className="mt-10 inline-flex min-w-44 items-center justify-center rounded-2xl bg-slate-950 px-7 py-4 text-base font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Սկսել
          <span className="ml-2">→</span>
        </button>
      </div>
    </section>
  );
}
