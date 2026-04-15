const services = [
  {
    number: '01',
    title: 'Projetos Hidráulicos',
    subtitle: 'Gerenciamento de Recursos',
    description:
      'Otimize a eficiência dos seus sistemas hidráulicos com projetos desenvolvidos por engenheiros especializados, garantindo desempenho máximo e redução de custos operacionais.',
    tags: ['Dimensionamento', 'Modelagem', 'Eficiência Energética'],
  },
  {
    number: '02',
    title: 'Saneamento Básico',
    subtitle: 'Tecnologia sem Ruídos',
    description:
      'Entregamos projetos de saneamento com agilidade e precisão. Soluções que combinam tecnologia avançada com as melhores práticas de engenharia para atender às demandas modernas.',
    tags: ['Abastecimento', 'Esgotamento', 'Drenagem Urbana'],
  },
  {
    number: '03',
    title: 'Consultoria Técnica',
    subtitle: 'Soluções Personalizadas',
    description:
      'Identificamos oportunidades de melhoria nos seus sistemas hidráulicos, reduzindo desperdícios e aumentando a confiabilidade das instalações com consultoria especializada.',
    tags: ['Diagnóstico', 'Auditoria', 'Otimização'],
  },
]

export default function Services() {
  return (
    <section id="servicos" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-brand-teal text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-8 h-px bg-brand-teal inline-block" />
              Áreas de Atuação
            </p>
            <h2 className="text-brand-slate font-black text-4xl md:text-5xl leading-tight tracking-tight">
              O que fazemos
              <span className="text-brand-teal">.</span>
            </h2>
          </div>
          <p className="text-brand-muted max-w-xs text-sm leading-relaxed">
            Soluções completas em engenharia hidráulica, do projeto à consultoria.
          </p>
        </div>

        {/* Service rows */}
        <div className="divide-y divide-brand-border">
          {services.map((service) => (
            <div
              key={service.number}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-12 hover:bg-brand-bg/50 transition-colors rounded-xl px-6 -mx-6 cursor-default"
            >
              {/* Number */}
              <div className="md:col-span-1 flex items-start">
                <span className="text-brand-teal font-black text-sm tracking-widest mt-1">
                  {service.number}
                </span>
              </div>

              {/* Title */}
              <div className="md:col-span-3">
                <p className="text-brand-muted text-xs uppercase tracking-wider mb-2">
                  {service.subtitle}
                </p>
                <h3 className="text-brand-slate font-bold text-2xl group-hover:text-brand-teal transition-colors">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-5">
                <p className="text-brand-muted leading-relaxed">{service.description}</p>
              </div>

              {/* Tags */}
              <div className="md:col-span-3 flex flex-wrap gap-2 content-start">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs border border-brand-border text-brand-muted px-3 py-1 rounded-full group-hover:border-brand-teal/40 group-hover:text-brand-teal transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
