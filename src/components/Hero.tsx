export default function Hero() {
  return (
    <section className="relative bg-brand-dark clip-diagonal pb-36 pt-40 px-6 overflow-hidden">
      {/* Dot-grid texture */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* Teal glow top-right */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-brand-teal opacity-10 blur-3xl pointer-events-none" />

      {/* Left accent line */}
      <div className="absolute left-0 top-40 bottom-0 w-1 bg-gradient-to-b from-brand-teal via-brand-teal/30 to-transparent" />

      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Text */}
          <div className="flex-1">
            <p className="animate-fade-up inline-flex items-center gap-2 text-brand-teal text-xs font-bold uppercase tracking-[0.2em] mb-8">
              <span className="w-8 h-px bg-brand-teal inline-block" />
              Engenharia Hidráulica & Saneamento
            </p>

            <h1 className="animate-fade-up-delay-1 text-white font-black text-5xl md:text-7xl leading-[1.02] tracking-tight mb-8">
              Soluções{' '}
              <span className="text-brand-teal">Inovadoras</span>
              <br />
              em Engenharia
              <br />
              <span className="text-slate-400">Hidráulica</span>
            </h1>

            <p className="animate-fade-up-delay-2 text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
              Projetos desenvolvidos por engenheiros especializados, analistas técnicos
              e consultores experientes — garantindo eficiência e redução de custos.
            </p>

            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4">
              <a
                href="#servicos"
                className="group relative overflow-hidden bg-brand-teal hover:bg-brand-teal-hover text-white font-semibold px-8 py-4 rounded-lg transition-colors text-center"
              >
                Ver Serviços
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contato"
                className="border border-slate-600 hover:border-brand-teal/60 hover:bg-brand-teal/5 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-lg transition-all text-center"
              >
                Fale Conosco
              </a>
            </div>
          </div>

          {/* Stats card panel */}
          <div className="animate-fade-up-delay-4 flex-shrink-0 w-full md:w-80">
            <div className="relative bg-brand-slate/80 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-8 shadow-2xl">
              {/* Teal corner accent */}
              <div className="absolute top-0 left-6 w-16 h-0.5 bg-brand-teal rounded-full" />

              <p className="text-slate-400 text-xs uppercase tracking-widest mb-6 font-medium">
                Nossa experiência
              </p>

              <div className="space-y-6">
                <div className="border-b border-slate-700/60 pb-6">
                  <p className="text-5xl font-black text-white mb-1">
                    100<span className="text-brand-teal">+</span>
                  </p>
                  <p className="text-slate-400 text-sm">Projetos entregues</p>
                </div>
                <div className="border-b border-slate-700/60 pb-6">
                  <p className="text-5xl font-black text-white mb-1">
                    10<span className="text-brand-teal">+</span>
                  </p>
                  <p className="text-slate-400 text-sm">Anos de experiência</p>
                </div>
                <div>
                  <p className="text-5xl font-black text-white mb-1">
                    50<span className="text-brand-teal">+</span>
                  </p>
                  <p className="text-slate-400 text-sm">Clientes atendidos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
