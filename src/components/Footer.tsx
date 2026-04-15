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
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-teal shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                [ENDEREÇO]
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-teal shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                [TELEFONE]
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-teal shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                [EMAIL]
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center text-xs mt-8 text-slate-600">
          © {year} Flumen Hydrotech Engenharia Ltda – flumenhydrotech.com.br – Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
