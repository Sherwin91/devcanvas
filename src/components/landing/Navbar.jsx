import ThemeToggle from '../common/ThemeToggle';

export default function Navbar({ navigate, isDark, onToggleTheme }) {
  return (
    <nav className="fixed inset-x-4 top-4 left-1/2 z-50 mx-auto flex max-w-7xl -translate-x-1/2 items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-6 py-3 shadow-xl shadow-slate-200/60 backdrop-blur-xl dark:border-slate-700/20 dark:bg-slate-900/70 dark:shadow-black/50">
      <div className="flex items-center gap-8">
        <button
          onClick={() => navigate('/')}
          className="text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-slate-700 dark:text-slate-100 dark:hover:text-white"
        >
          DevCanvas
        </button>
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#"
            className="border-b-2 border-indigo-500 pb-1 text-sm font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400"
          >
            Explore
          </a>
          <a
            href="#"
            className="text-sm font-medium uppercase tracking-wider text-slate-500 transition-all duration-300 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Docs
          </a>
          <a
            href="#"
            className="text-sm font-medium uppercase tracking-wider text-slate-500 transition-all duration-300 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Changelog
          </a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        <button
          onClick={() => navigate('/canvas')}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition-transform duration-150 hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}
