export default function ContactForm() {
  return (
    <section id="contato" className="bg-brand-bg py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-brand-teal/40" />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-2">
            <p className="inline-flex items-center gap-2 text-brand-teal text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <span className="w-8 h-px bg-brand-teal inline-block" />
              Fale Conosco
            </p>
            <h2 className="text-brand-slate font-black text-4xl leading-tight tracking-tight mb-6">
              Solicite um Orçamento
              <span className="text-brand-teal">.</span>
            </h2>
          </div>

          <div className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-brand-border">
            <h3 className="text-brand-slate text-xl font-bold mb-2">
              Formulário temporariamente indisponível
            </h3>
            <p className="text-brand-muted leading-relaxed">
              O canal de envio de solicitações está em configuração. Nenhuma mensagem pode ser enviada por este formulário no momento.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
