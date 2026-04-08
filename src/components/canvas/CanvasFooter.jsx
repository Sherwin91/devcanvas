export default function CanvasFooter() {
  return (
    <footer className="pointer-events-none fixed bottom-0 left-0 z-50 flex w-full items-center justify-between bg-gradient-to-t from-slate-200/70 to-transparent px-8 py-4 dark:from-slate-900/40">
      <p className="text-xs text-slate-500/70 dark:text-slate-500/40">© 2024 DevCanvas. Built for architectural logic.</p>
      <div className="pointer-events-auto flex gap-6">
        <a className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400" href="#">
          GitHub
        </a>
        <a className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400" href="#">
          Documentation
        </a>
        <a className="text-xs text-slate-500 transition-colors hover:text-indigo-500 dark:text-slate-600 dark:hover:text-indigo-400" href="#">
          Privacy
        </a>
      </div>
    </footer>
  );
}
