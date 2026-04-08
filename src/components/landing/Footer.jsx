export default function Footer() {
  return (
    <footer className="mt-20 w-full border-t border-slate-200 bg-slate-100 px-8 py-12 transition-colors duration-300 dark:border-slate-900 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex flex-col gap-2">
          <span className="text-lg font-black text-slate-700 dark:text-slate-400">DevCanvas</span>
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © 2024 DevCanvas. Built for architectural logic.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <a href="#" className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400">
            GitHub
          </a>
          <a href="#" className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400">
            Documentation
          </a>
          <a href="#" className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400">
            Open Source
          </a>
          <a href="#" className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400">
            Privacy
          </a>
        </div>

        <div className="flex items-center gap-4">
          <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[10px] text-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400">
            OSS: v0.9.4
          </span>
          <div className="flex gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
              ⌘
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
              ◉
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
