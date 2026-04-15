const differentials = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Tecnologias Avançadas',
    description: 'Soluções que incorporam os mais recentes avanços tecnológicos para garantir resultados superiores.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Resultados Excepcionais',
    description: 'Metodologia orientada a resultados com foco em qualidade e eficiência operacional.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Aproveite Oportunidades',
    description: 'Identificamos oportunidades para otimizar seus sistemas hidráulicos e maximizar a eficiência.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Reduza Desperdícios',
    description: 'Soluções que reduzem desperdícios e aumentam a confiabilidade das instalações hidráulicas.',
  },
]

export default function WhyFlumen() {
  return (
    <section id="sobre" className="bg-brand-dark py-24 px-6 relative overflow-hidden">
      {/* Teal glow bottom-left */}
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-teal opacity-8 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left: text content */}
          <div>
            <p className="inline-flex items-center gap-2 text-brand-teal text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <span className="w-8 h-px bg-brand-teal inline-block" />
              Por que a Flumen?
            </p>
            <h2 className="text-white font-black text-4xl md:text-5xl leading-tight tracking-tight mb-8">
              Já pensou em otimizar seu sistema para máxima eficiência
              <span className="text-brand-teal">?</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-12 text-lg">
              Combinamos tecnologia de ponta com décadas de experiência em engenharia
              civil para entregar projetos que combinam robustez e inovação.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-800 rounded-2xl overflow-hidden border border-slate-700/50">
              {differentials.map((item, i) => (
                <div
                  key={item.title}
                  className={`bg-brand-dark p-7 hover:bg-brand-slate/60 transition-colors group ${
                    i === 0 ? 'rounded-tl-2xl' : ''
                  } ${i === 1 ? 'rounded-tr-2xl' : ''} ${
                    i === 2 ? 'rounded-bl-2xl' : ''
                  } ${i === 3 ? 'rounded-br-2xl' : ''}`}
                >
                  <div className="w-9 h-9 bg-brand-teal/10 border border-brand-teal/20 rounded-lg flex items-center justify-center text-brand-teal mb-4 group-hover:bg-brand-teal/20 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: decorative panel */}
          <div className="relative hidden lg:block">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-teal/20 to-transparent blur-xl" />

            <div className="relative bg-brand-slate/60 border border-slate-700/50 rounded-3xl p-10 backdrop-blur-sm">
              <div className="absolute top-0 left-10 w-20 h-0.5 bg-gradient-to-r from-brand-teal to-transparent rounded-full" />

              {/* Blueprint-style grid decoration */}
              <div className="dot-grid opacity-20 absolute inset-0 rounded-3xl pointer-events-none" />

              <div className="relative space-y-8">
                <div>
                  <p className="text-brand-teal text-xs uppercase tracking-widest font-bold mb-3">
                    Nossa Metodologia
                  </p>
                  <div className="space-y-3">
                    {['Levantamento e diagnóstico', 'Projeto e dimensionamento', 'Execução e acompanhamento', 'Entrega e documentação'].map((step, i) => (
                      <div key={step} className="flex items-center gap-4">
                        <span className="w-7 h-7 rounded-full border border-brand-teal/40 text-brand-teal text-xs flex items-center justify-center font-bold shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-slate-300 text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-700/60 pt-8">
                  <p className="text-brand-teal text-xs uppercase tracking-widest font-bold mb-3">
                    Normas & Certificações
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['ABNT NBR', 'CONAMA', 'ANA', 'FUNASA'].map((norm) => (
                      <span key={norm} className="text-xs border border-slate-700 text-slate-400 px-3 py-1 rounded-full">
                        {norm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
