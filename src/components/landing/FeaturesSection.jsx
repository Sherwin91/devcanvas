export default function FeaturesSection() {
  const features = [
    {
      icon: '⌘',
      title: 'Developer-first nodes',
      description: 'Highly customizable logic blocks that reflect your actual code structures and data models.',
      color: 'indigo',
    },
    {
      icon: '◉',
      title: 'Visual debugging',
      description: 'Map out complex conditional flows to spot race conditions or logical errors before writing a single line.',
      color: 'cyan',
    },
    {
      icon: '↔',
      title: 'Shareable links',
      description: 'Collaborate instantly with team members by sharing live canvas URLs. No installation required.',
      color: 'purple',
    },
    {
      icon: '⬒',
      title: 'Export as PNG/JSON',
      description: 'Take your diagrams into documentation or export the underlying logic as structured JSON data.',
      color: 'slate',
    },
    {
      icon: '▲',
      title: 'No login required',
      description: 'Start mapping logic immediately. We value your flow state over your credentials.',
      color: 'indigo',
    },
    {
      icon: '☾',
      title: 'Dark mode native',
      description: 'Designed for late-night sessions with a real theme toggle and persisted preferences.',
      color: 'purple',
    },
  ];

  const colorClasses = {
    indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'hover:border-indigo-400/40' },
    cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'hover:border-cyan-400/40' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'hover:border-purple-400/40' },
    slate: { bg: 'bg-slate-500/10', text: 'text-slate-500 dark:text-slate-300', border: 'hover:border-slate-400/40' },
  };

  return (
    <section className="relative bg-white py-24 transition-colors duration-300 dark:bg-slate-800">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-indigo-500 dark:text-indigo-400">
              Core Infrastructure
            </h2>
            <h3 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Built for Technical Minds.
            </h3>
          </div>
          <p className="max-w-sm text-slate-600 dark:text-slate-300">
            Focus on the logic. DevCanvas handles the visual architecture without getting in your way.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];

            return (
              <div
                key={index}
                className={`group cursor-pointer rounded-[2rem] border border-slate-200 bg-slate-50 p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/80 dark:border-slate-600/10 dark:bg-slate-700/50 dark:hover:shadow-black/20 ${colors.border}`}
              >
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${colors.bg} ${colors.text}`}>
                  {feature.icon}
                </div>
                <h4 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{feature.title}</h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
