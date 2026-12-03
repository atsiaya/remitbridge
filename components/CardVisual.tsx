/** Illustrative virtual card. Not a real card number. */
export default function CardVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of two RemitBridge virtual USD cards"
      className="relative mx-auto aspect-[1.25] w-full max-w-[380px]"
    >
      <div className="absolute left-[10%] top-0 aspect-[1.586] w-[84%] -rotate-6 rounded-3xl bg-brand" />

      <div className="absolute left-0 top-[16%] flex aspect-[1.586] w-[88%] flex-col justify-between rounded-3xl bg-ink p-[6%] text-paper shadow-[0_30px_60px_-25px_rgba(18,18,18,0.55)]">
        <div className="flex items-start justify-between">
          <svg width="44" height="30" viewBox="0 0 44 30" aria-hidden="true">
            <path
              d="M3 24c4-15 34-15 38 0"
              fill="none"
              stroke="#4ADE9C"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="3.5" cy="25" r="3" fill="#fff" />
            <circle cx="40.5" cy="25" r="3" fill="#fff" />
          </svg>
          <span className="text-xs tracking-wide text-paper/70">Virtual USD</span>
        </div>
        <div>
          <p className="font-display text-lg tracking-[0.14em] tabular-nums sm:text-xl sm:tracking-[0.18em]">
            •••• •••• •••• 4821
          </p>
          <div className="mt-3 flex items-end justify-between text-xs text-paper/70">
            <span>A. Wanjiku</span>
            <span className="tabular-nums">09/29</span>
          </div>
        </div>
      </div>
    </div>
  );
}
