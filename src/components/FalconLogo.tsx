export function FalconLogo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <div className="flex items-center gap-3">
      {/* Falcon Emblem Icon */}
      <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 shadow-sm border border-blue-500/30 p-1">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-white fill-current drop-shadow-sm"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stylized Falcon Wings and Head shape */}
          <path d="M50 5 C46 5, 42 8, 41 12 C39 16, 42 20, 45 22 C32 16, 18 18, 8 28 C2 34, 0 44, 2 52 C5 64, 15 74, 25 80 C27 82, 33 90, 42 94 C46 96, 49 96, 50 96 C51 96, 54 96, 58 94 C67 90, 73 82, 75 80 C85 74, 95 64, 98 52 C100 44, 98 34, 92 28 C82 18, 68 16, 55 22 C58 20, 61 16, 59 12 C58 8, 54 5, 50 5 Z M32 45 C38 42, 48 42, 54 46 C48 49, 38 52, 32 58 C30 52, 30 48, 32 45 Z M68 45 C70 48, 70 52, 68 58 C62 52, 52 49, 46 46 C52 42, 62 42, 68 45 Z" />
          <circle cx="44" cy="14" r="2.5" fill="#ffffff" />
          <circle cx="56" cy="14" r="2.5" fill="#ffffff" />
        </svg>
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-tight text-white text-base leading-tight">
            Falcon Chemicals
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            L.L.C.
          </span>
        </div>
        <div className="text-[10px] font-semibold text-blue-400 tracking-wider flex items-center gap-1.5 mt-0.5">
          <span>ISO 9001, 14001 &amp; 22716 CERTIFIED</span>
        </div>
      </div>
    </div>
  );
}

