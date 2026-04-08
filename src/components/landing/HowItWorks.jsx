export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      icon: '+',
      title: 'Add nodes',
      description: 'Drop in APIs, functions, or databases onto the infinite canvas.',
      color: 'indigo',
    },
    {
      number: '2',
      icon: '≈',
      title: 'Connect logic',
      description: 'Define relationships and data flows with high-precision wires.',
      color: 'purple',
    },
    {
      number: '3',
      icon: '⇪',
      title: 'Share or export',
      description: 'Send a live link or export for documentation in seconds.',
      color: 'cyan',
    },
  ];

  const colorClasses = {
    indigo: 'border-indigo-500/30 bg-indigo-500/20 text-indigo-400',
    purple: 'border-purple-500/30 bg-purple-500/20 text-purple-400',
    cyan: 'border-cyan-500/30 bg-cyan-500/20 text-cyan-400',
  };

  return (
    <section className="overflow-hidden bg-slate-50 py-32 transition-colors duration-300 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <h2 className="mb-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            The Architectural Flow
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Three simple steps to transform abstract code into visual clarity.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="absolute left-0 top-1/3 hidden h-[2px] w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700/30 md:block"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div
                className={`mb-8 flex h-20 w-20 cursor-pointer items-center justify-center rounded-3xl border shadow-2xl transition-transform hover:scale-110 ${colorClasses[step.color]}`}
              >
                <span className="text-4xl">{step.icon}</span>
              </div>

              <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                {step.number}. {step.title}
              </h4>

              <p className="max-w-[200px] text-sm text-slate-600 dark:text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
