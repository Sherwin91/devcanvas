export default function HeroSection({ navigate }) {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-50 pt-24 transition-colors duration-300 dark:bg-slate-950">
      <div
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#64748b 0.5px, transparent 0.5px)',
          backgroundSize: '32px 32px',
        }}
      ></div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 shadow-sm dark:border-slate-600/20 dark:bg-slate-800">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Version 2.0 Alpha
            </span>
          </div>

          <h1 className="text-5xl font-extrabold leading-[0.9] tracking-tighter text-slate-900 dark:text-white md:text-7xl">
            Visualize Your Code.{` `}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Debug Smarter.
            </span>{` `}
            <br />
            Build Faster.
          </h1>

          <p className="max-w-lg text-lg font-light leading-relaxed text-slate-600 dark:text-slate-300">
            A developer-first visual canvas to map logic, debug flows, and design systems - no AI, just clarity. Built for architectural thinking.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/canvas')}
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-4 font-bold text-white shadow-2xl shadow-indigo-500/30 transition-transform duration-300 hover:scale-105"
            >
              Start Building
            </button>
            <button className="rounded-xl border border-slate-300 bg-white px-8 py-4 font-medium text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-600/40 dark:bg-transparent dark:text-white dark:hover:bg-slate-800">
              View on GitHub
            </button>
          </div>

          <div className="flex items-center gap-6 pt-8 grayscale opacity-50">
            <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">Trusted by builders at</span>
            <div className="flex gap-4">
              <span className="text-lg font-bold">STACK</span>
              <span className="text-lg font-bold">NODE</span>
              <span className="text-lg font-bold">FLOW</span>
            </div>
          </div>
        </div>

        <div className="perspective relative hidden h-[600px] items-center justify-center lg:flex">
          <div className="absolute h-[500px] w-[500px] rounded-full bg-indigo-500/20 opacity-40 blur-3xl"></div>

          <div className="relative h-full w-full">
            <div className="absolute left-10 top-1/4 w-48 rounded-2xl border border-slate-300/70 bg-white/90 p-4 shadow-2xl transition-transform hover:scale-105 dark:border-slate-700/30 dark:bg-slate-800/80">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-xl text-indigo-400">↔</span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">REST API</span>
              </div>
              <div className="space-y-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-300/70 dark:bg-slate-700/20">
                  <div className="h-full w-2/3 bg-indigo-400"></div>
                </div>
                <div className="h-1.5 w-1/2 rounded-full bg-slate-300/70 dark:bg-slate-700/20"></div>
              </div>
            </div>

            <div
              className="absolute bottom-1/4 right-10 w-52 rounded-2xl border border-slate-300/70 bg-white/90 p-4 shadow-2xl transition-transform hover:scale-105 dark:border-slate-700/30 dark:bg-slate-800/80"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-xl text-cyan-400">▦</span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">PostgreSQL</span>
              </div>
              <div className="flex gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300/80 bg-slate-100 dark:border-slate-700/20 dark:bg-slate-900">
                  <span className="text-slate-500 dark:text-slate-400">⚙</span>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="h-2 w-full rounded-sm bg-slate-300/70 dark:bg-slate-700/20"></div>
                  <div className="h-2 w-3/4 rounded-sm bg-slate-300/70 dark:bg-slate-700/20"></div>
                </div>
              </div>
            </div>

            <div className="absolute left-1/2 top-1/2 z-20 w-64 -translate-x-1/2 -translate-y-1/2 rounded-3xl border-2 border-indigo-500/50 bg-white p-6 shadow-2xl dark:bg-slate-800">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl text-indigo-400">⚡</span>
                  <span className="text-sm font-black uppercase text-slate-900 dark:text-slate-100">Process_Data</span>
                </div>
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-400"></span>
              </div>
              <code className="block text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                async function main() {'{'}
                <br />
                &nbsp;&nbsp;const raw = await API.get();
                <br />
                &nbsp;&nbsp;return transform(raw);
                <br />
                {'}'}
              </code>
            </div>

            <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-40">
              <defs>
                <linearGradient id="grad1" x1="0%" x2="100%">
                  <stop offset="0%" style={{ stopColor: '#818cf8', stopOpacity: 0 }} />
                  <stop offset="50%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#818cf8', stopOpacity: 0.5 }} />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" x2="100%">
                  <stop offset="0%" style={{ stopColor: '#818cf8', stopOpacity: 0.5 }} />
                  <stop offset="100%" style={{ stopColor: '#a78bfa', stopOpacity: 0 }} />
                </linearGradient>
              </defs>
              <path d="M 180 180 C 250 180, 250 300, 320 300" fill="none" stroke="url(#grad1)" strokeWidth="2" />
              <path d="M 500 300 C 550 300, 550 420, 600 420" fill="none" stroke="url(#grad2)" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
