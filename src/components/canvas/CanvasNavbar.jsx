import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';

export default function CanvasNavbar({ isDark, onToggleTheme }) {
  const navigate = useNavigate();

  return (
    <header className="fixed inset-x-4 top-4 left-1/2 z-50 mx-auto flex max-w-7xl -translate-x-1/2 items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-6 py-3 shadow-xl shadow-slate-200/60 backdrop-blur-xl dark:border-slate-700/20 dark:bg-slate-900/70 dark:shadow-black/50">
      <div className="flex items-center gap-6">
        <button
          onClick={() => navigate('/')}
          className="text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-slate-700 dark:text-slate-100 dark:hover:text-white"
        >
          DevCanvas
        </button>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <a className="border-b-2 border-indigo-500 pb-1 text-indigo-600 dark:text-indigo-400" href="#">
            Explore
          </a>
          <a className="text-slate-500 transition-all duration-300 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200" href="#">
            Docs
          </a>
          <a className="text-slate-500 transition-all duration-300 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200" href="#">
            Changelog
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        <div className="mx-2 h-6 w-px bg-slate-300/70 dark:bg-slate-700/30"></div>
        <button className="rounded-xl border border-slate-300/80 px-4 py-2 text-sm font-medium text-slate-700 transition-all active:scale-95 hover:bg-slate-100 dark:border-slate-700/40 dark:text-slate-200 dark:hover:bg-slate-800/50">
          Export
        </button>
        <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition-all active:scale-95 hover:opacity-90">
          Share
        </button>
      </div>
    </header>
  );
}
