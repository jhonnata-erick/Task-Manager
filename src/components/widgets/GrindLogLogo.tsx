export function GrindLogLogo({
  size = 1,
}: {
  readonly className?: string;
  readonly size?: number;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none h-${7 * size}`}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="https://w3.org"
        className="h-full w-auto"
        aria-hidden="true"
      >
        {/* Coluna 1 (Backlog / To-do) */}
        <rect
          x="2"
          y="4"
          width="7"
          height="10"
          rx="2"
          className="fill-indigo-700 dark:fill-indigo-500"
        />
        <rect
          x="2"
          y="16"
          width="7"
          height="6"
          rx="2"
          className="fill-indigo-700/40 dark:fill-indigo-500/40"
        />

        {/* Coluna 2 (In Progress / Focus) */}
        <rect
          x="12.5"
          y="4"
          width="7"
          height="14"
          rx="2"
          className="fill-blue-600 dark:fill-blue-400"
        />
        <rect
          x="12.5"
          y="20"
          width="7"
          height="8"
          rx="2"
          className="fill-blue-600/30 dark:fill-blue-400/30"
        />

        {/* Coluna 3 (Done / Logged) */}
        <rect
          x="23"
          y="4"
          width="7"
          height="7"
          rx="2"
          className="fill-emerald-500 dark:fill-teal-300"
        />
        <rect
          x="23"
          y="13"
          width="7"
          height="7"
          rx="2"
          className="fill-emerald-500/70 dark:fill-teal-300/70"
        />
      </svg>

      <span
        style={{ fontSize: `${18 * size}px` }}
        className={`font-semibold tracking-tight text-slate-900 dark:text-slate-100`}
      >
        Grind<span className="text-teal-600 dark:text-teal-400">Log</span>
      </span>
    </div>
  );
}
