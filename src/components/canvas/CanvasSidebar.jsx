import useCanvasStore from '../../store/useCanvasStore';

const nodeTypes = [
  { id: 'api', icon: '↔', label: 'API Node', color: 'text-indigo-400' },
  { id: 'db', icon: '▦', label: 'Database Node', color: 'text-emerald-400' },
  { id: 'function', icon: '⚙', label: 'Function Node', color: 'text-purple-400' },
  { id: 'bug', icon: '•', label: 'Bug Node', color: 'text-red-400' },
  { id: 'external', icon: '◎', label: 'External Service', color: 'text-cyan-400' },
];

export default function CanvasSidebar() {
  const { addNode } = useCanvasStore();

  return (
    <aside className="group sticky left-0 z-40 m-4 flex h-[calc(100vh-2rem)] w-20 flex-col items-center overflow-hidden rounded-2xl border border-slate-300/70 bg-white py-6 shadow-xl shadow-slate-200/80 transition-all duration-300 hover:w-64 dark:border-slate-700/10 dark:bg-slate-950 dark:shadow-black/40">
      <div className="mb-10 flex w-full items-center gap-3 overflow-hidden whitespace-nowrap px-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
          ◧
        </div>
        <div className="opacity-0 transition-opacity group-hover:opacity-100">
          <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Workspace</p>
          <p className="font-bold text-indigo-500 dark:text-indigo-400">DevCanvas Pro</p>
        </div>
      </div>

      <div className="flex w-full flex-col gap-2 px-2">
        <button
          onClick={() => addNode('api')}
          className="flex items-center gap-4 rounded-xl border-r-4 border-indigo-500 bg-indigo-500/10 p-3 text-indigo-500 transition-all hover:bg-slate-100 dark:text-indigo-400 dark:hover:bg-slate-800/80"
        >
          <span>+</span>
          <span className="text-[10px] uppercase tracking-wider opacity-0 transition-opacity group-hover:opacity-100">Add Node</span>
        </button>

        {nodeTypes.map((nodeType) => (
          <button
            key={nodeType.id}
            onClick={() => addNode(nodeType.id)}
            className="flex items-center gap-4 rounded-xl p-3 text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800/80 dark:hover:text-slate-300"
          >
            <span className={`text-lg ${nodeType.color}`}>{nodeType.icon}</span>
            <span className="text-[10px] uppercase tracking-wider opacity-0 transition-opacity group-hover:opacity-100">
              {nodeType.label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex w-full flex-col items-center gap-4 px-2">
        <button className="flex w-full items-center gap-4 rounded-xl p-3 text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800/80 dark:hover:text-slate-300">
          <span>?</span>
          <span className="text-[10px] uppercase tracking-wider opacity-0 transition-opacity group-hover:opacity-100">
            Help
          </span>
        </button>
        <button className="flex w-full items-center gap-4 rounded-xl p-3 text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800/80 dark:hover:text-slate-300">
          <span>◫</span>
          <span className="text-[10px] uppercase tracking-wider opacity-0 transition-opacity group-hover:opacity-100">
            Status
          </span>
        </button>
      </div>
    </aside>
  );
}
