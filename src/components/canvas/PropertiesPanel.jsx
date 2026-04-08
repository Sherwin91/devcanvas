export default function PropertiesPanel() {
  return (
    <aside className="z-40 flex h-screen w-80 flex-col gap-8 border-l border-slate-300/70 bg-white/80 p-6 shadow-[-10px_0_30px_rgba(148,163,184,0.2)] backdrop-blur-sm dark:border-slate-700/10 dark:bg-slate-900/50 dark:shadow-[-10px_0_30px_rgba(0,0,0,0.4)]">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Node Properties</h2>
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">Select a node to edit</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="space-y-6">
          <div className="flex h-full items-center justify-center text-center">
            <div className="space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">No node selected</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Click a node on the canvas to view its properties</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto flex gap-3 pt-6">
        <button className="flex-grow rounded-xl border border-slate-300 bg-slate-100 py-3 text-sm font-medium text-slate-700 transition-all hover:bg-slate-200 dark:border-slate-700/20 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800">
          Cancel
        </button>
        <button className="flex-grow rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:opacity-90 active:scale-95">
          Save
        </button>
      </div>
    </aside>
  );
}
