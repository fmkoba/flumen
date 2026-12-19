'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'

type FormData = {
  name: string
  email: string
  phone: string
  message: string
  website: string
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submissionError, setSubmissionError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ defaultValues: { name: '', email: '', phone: '', message: '', website: '' } })

  const onSubmit = async (data: FormData) => {
    setSubmissionError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true) {
        setSubmissionError(typeof result.message === 'string'
          ? result.message
          : 'Não foi possível enviar a mensagem. Tente novamente.')
        return
      }
      setSubmitted(true)
      reset()
    } catch {
      setSubmissionError('Não foi possível enviar a mensagem. Verifique a conexão e tente novamente.')
    }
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
              Descreva seu projeto ou necessidade para solicitar um orçamento.
            </p>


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
                <h3 className="text-brand-slate text-xl font-bold mb-2">Mensagem encaminhada!</h3>
                <p className="text-brand-muted">O servidor de e-mail aceitou sua mensagem.</p>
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
                      maxLength={120}
                      className={`w-full border rounded-xl px-4 py-3 text-sm text-brand-slate placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition ${
                        errors.name ? 'border-red-400' : 'border-brand-border'
                      }`}
                      {...register('name', { required: 'Nome é obrigatório', maxLength: { value: 120, message: 'Use até 120 caracteres' } })}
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
                      maxLength={40}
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
                    maxLength={254}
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
                    maxLength={4000}
                    placeholder="Descreva seu projeto ou necessidade..."
                    className={`w-full border rounded-xl px-4 py-3 text-sm text-brand-slate placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal transition resize-none ${
                      errors.message ? 'border-red-400' : 'border-brand-border'
                    }`}
                    {...register('message', { required: 'Mensagem é obrigatória', maxLength: { value: 4000, message: 'Use até 4000 caracteres' } })}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                  )}
                </div>

                <div hidden aria-hidden="true">
                  <label>Deixe este campo vazio
                    <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                  </label>
                </div>
                <p className="text-brand-muted text-xs">
                  Seus dados serão usados para receber e responder à solicitação de orçamento.
                </p>
                {submissionError && (
                  <p role="alert" className="text-red-600 text-sm">{submissionError}</p>
                )}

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
