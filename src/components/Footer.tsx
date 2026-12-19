export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-dark text-slate-400 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
          {/* Brand */}
          <div>
            <p className="text-white font-bold text-lg mb-3">
              FLUMEN <span className="text-brand-teal">HYDROTECH</span>
            </p>
            <p className="text-sm leading-relaxed">
              Engenharia hidráulica e saneamento com eficiência, tecnologia e comprometimento.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-white font-semibold mb-4 uppercase text-xs tracking-widest">
              Links Rápidos
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#servicos" className="hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold mb-4 uppercase text-xs tracking-widest">
              Contato
            </p>
            <a href="#contato" className="text-sm hover:text-white transition-colors">
              Solicite um orçamento
            </a>
          </div>
        </div>

        <p className="text-center text-xs mt-8 text-slate-600">
          © {year} Flumen Hydrotech Engenharia Ltda – flumenhydrotech.com.br – Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
