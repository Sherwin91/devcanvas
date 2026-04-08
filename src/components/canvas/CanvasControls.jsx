export default function CanvasControls() {
  return (
    <div className="absolute bottom-6 right-6 z-30 flex items-center gap-2">
      <div className="flex items-center rounded-xl border border-slate-300 bg-white/85 p-1 shadow-xl backdrop-blur-md dark:border-slate-700/20 dark:bg-slate-950/60">
        <button className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 active:scale-95 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-slate-200">
          −
        </button>
        <span className="border-x border-slate-300 px-3 text-xs font-medium text-slate-500 dark:border-slate-700/20 dark:text-slate-400">
          100%
        </span>
        <button className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 active:scale-95 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-slate-200">
          +
        </button>
      </div>

      <button className="rounded-xl border border-slate-300 bg-white/85 p-3 text-slate-500 shadow-xl transition-colors active:scale-95 hover:text-slate-700 dark:border-slate-700/20 dark:bg-slate-950/60 dark:text-slate-400 dark:hover:text-slate-200">
        ⌗
      </button>
    </div>
  );
}
