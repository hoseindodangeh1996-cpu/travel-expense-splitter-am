type Props = {
  step: number;
};

const steps = [
  "Սկիզբ",
  "Մասնակիցներ",
  "Ծախսեր",
  "Հաշվարկ",
];

export default function ProgressBar({ step }: Props) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between gap-2">
        {steps.map((label, index) => {
          const currentStep = index + 1;
          const active = currentStep <= step;

          return (
            <div
              key={label}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {currentStep}
              </div>

              <span
                className={`hidden text-center text-xs sm:block ${
                  active
                    ? "font-medium text-slate-900"
                    : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-slate-900 transition-all duration-300"
          style={{
            width: `${((step - 1) / (steps.length - 1)) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
