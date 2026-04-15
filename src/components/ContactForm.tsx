'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'

type FormData = {
  name: string
  email: string
  phone: string
  message: string
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    // TODO: wire up to a real email service (e.g. Resend, Formspree, EmailJS)
    console.log('Form data:', data)
    await new Promise((r) => setTimeout(r, 600))
    setSubmitted(true)
    reset()
  }

  return (
    <section id="contato" className="bg-brand-bg py-24 px-6 relative overflow-hidden">
      {/* Decorative teal line top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-brand-teal/40" />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Left: heading + info */}
          <div className="lg:col-span-2">
            <p className="inline-flex items-center gap-2 text-brand-teal text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <span className="w-8 h-px bg-brand-teal inline-block" />
              Fale Conosco
            </p>
            <h2 className="text-brand-slate font-black text-4xl leading-tight tracking-tight mb-6">
              Solicite um Orçamento
              <span className="text-brand-teal">.</span>
            </h2>
            <p className="text-brand-muted leading-relaxed mb-10">
              Descreva seu projeto e nossa equipe retorna em até 24 horas úteis com
              uma proposta personalizada.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-teal/10 border border-brand-teal/20 rounded-lg flex items-center justify-center text-brand-teal shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-brand-slate font-semibold text-sm mb-0.5">Endereço</p>
                  <p className="text-brand-muted text-sm">[ENDEREÇO]</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-teal/10 border border-brand-teal/20 rounded-lg flex items-center justify-center text-brand-teal shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-brand-slate font-semibold text-sm mb-0.5">Telefone</p>
                  <p className="text-brand-muted text-sm">[TELEFONE]</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-teal/10 border border-brand-teal/20 rounded-lg flex items-center justify-center text-brand-teal shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-brand-slate font-semibold text-sm mb-0.5">E-mail</p>
                  <p className="text-brand-muted text-sm">[EMAIL]</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-brand-border h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-brand-teal/10 border border-brand-teal/30 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-brand-slate text-xl font-bold mb-2">Mensagem enviada!</h3>
                <p className="text-brand-muted">Nossa equipe entrará em contato em breve.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-brand-teal hover:text-brand-teal-hover text-sm font-medium transition-colors"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-2xl p-8 shadow-sm border border-brand-border space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-2">
                      Nome <span className="text-brand-teal">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      className={`w-full border rounded-xl px-4 py-3 text-sm text-brand-slate placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition ${
                        errors.name ? 'border-red-400' : 'border-brand-border'
                      }`}
                      {...register('name', { required: 'Nome é obrigatório' })}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      placeholder="(11) 99999-9999"
                      className="w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-slate placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition"
                      {...register('phone')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-2">
                    E-mail <span className="text-brand-teal">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="seu@email.com.br"
                    className={`w-full border rounded-xl px-4 py-3 text-sm text-brand-slate placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition ${
                      errors.email ? 'border-red-400' : 'border-brand-border'
                    }`}
                    {...register('email', {
                      required: 'E-mail é obrigatório',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'E-mail inválido' },
                    })}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-2">
                    Mensagem <span className="text-brand-teal">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Descreva seu projeto ou necessidade..."
                    className={`w-full border rounded-xl px-4 py-3 text-sm text-brand-slate placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition resize-none ${
                      errors.message ? 'border-red-400' : 'border-brand-border'
                    }`}
                    {...register('message', { required: 'Mensagem é obrigatória' })}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-teal hover:bg-brand-teal-hover disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors group"
                >
                  {isSubmitting ? 'Enviando...' : (
                    <>Enviar Mensagem <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
