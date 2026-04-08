export default function DemoPreview() {
  return (
    <section className="bg-white py-24 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="group relative overflow-hidden rounded-[3rem] border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-200/70 dark:border-slate-700/20 dark:bg-slate-800/50 dark:shadow-black/30">
          <div className="absolute left-1/2 top-6 z-30 flex -translate-x-1/2 items-center gap-6 rounded-full border border-slate-300 bg-white/90 px-6 py-3 shadow-xl backdrop-blur-md dark:border-slate-700/40 dark:bg-slate-900/80">
            <div className="flex items-center gap-2 border-r border-slate-300 pr-6 dark:border-slate-700/20">
              <button className="text-slate-500 transition-colors hover:text-indigo-400">⌖</button>
              <button className="text-slate-500 transition-colors hover:text-indigo-400">✋</button>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-[10px] font-bold uppercase text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Node
              </button>
              <button className="text-[10px] font-bold uppercase text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Group
              </button>
              <button className="text-[10px] font-bold uppercase text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Label
              </button>
            </div>
            <div className="border-l border-slate-300 pl-6 dark:border-slate-700/20">
              <button className="rounded-md bg-indigo-600 px-3 py-1 text-[10px] font-bold uppercase text-white transition-colors hover:bg-indigo-700">
                Export
              </button>
            </div>
          </div>

          <div
            className="relative flex h-[700px] w-full items-center justify-center overflow-hidden"
            style={{
              backgroundImage: 'radial-gradient(#94a3b8 0.5px, transparent 0.5px)',
              backgroundSize: '32px 32px',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-slate-200/60 dark:from-slate-900/20 dark:to-slate-950/40"></div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-full w-full items-center justify-center">
                <div className="grid grid-cols-2 gap-32">
                  <div className="group/node w-56 rounded-2xl border border-indigo-500/20 bg-white/90 p-5 shadow-2xl backdrop-blur-md transition-all hover:border-indigo-400/40 dark:bg-slate-900/90">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-indigo-400"></div>
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200">Auth_Module</span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 w-full rounded bg-slate-300 dark:bg-slate-700/30"></div>
                      <div className="h-2 w-2/3 rounded bg-slate-300 dark:bg-slate-700/30"></div>
                    </div>
                  </div>

                  <div className="group/node w-56 translate-y-24 rounded-2xl border border-purple-500/20 bg-white/90 p-5 shadow-2xl backdrop-blur-md transition-all hover:border-purple-400/40 dark:bg-slate-900/90">
                    <div className="mb-4 flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-purple-400"></div>
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200">Data_Warehouse</span>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 w-full rounded bg-slate-300 dark:bg-slate-700/30"></div>
                      <div className="h-2 w-1/2 rounded bg-slate-300 dark:bg-slate-700/30"></div>
                    </div>
                  </div>
                </div>

                <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-50">
                  <defs>
                    <linearGradient id="demoGrad" x1="0%" x2="100%">
                      <stop offset="0%" style={{ stopColor: '#818cf8', stopOpacity: 0 }} />
                      <stop offset="50%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#818cf8', stopOpacity: 0 }} />
                    </linearGradient>
                  </defs>
                  <path d="M 300 200 Q 400 250, 500 350" fill="none" stroke="url(#demoGrad)" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div className="absolute bottom-8 right-8 z-30 flex flex-col gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/85 text-slate-500 shadow-lg transition-colors hover:bg-indigo-600 hover:text-white dark:border-slate-700/40 dark:bg-slate-800/80 dark:text-slate-400">
                +
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/85 text-slate-500 shadow-lg transition-colors hover:bg-slate-200 dark:border-slate-700/40 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:bg-slate-700">
                −
              </button>
            </div>
          </div>

          <div className="absolute bottom-12 left-12 z-30 max-w-sm">
            <div className="mb-2 text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 dark:text-indigo-400">
              Live Preview
            </div>
            <h4 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
              Professional canvas for high-output engineers.
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Experience the speed of a native app with the accessibility of a web tool.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
