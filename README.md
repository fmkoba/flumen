This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Formulário de contato — Titan Mail

O formulário usa `POST /api/contact` no servidor Node.js. O SMTP Titan usa
`smtp.titan.email:465` com TLS e autenticação. O remetente é a conta SMTP;
o e-mail informado pelo visitante é usado apenas no Reply-To. O destino é
fixo no servidor, nunca fornecido pelo visitante.

Configure no ambiente de hospedagem (Vercel, por exemplo), sem publicar
segredos no Git:

| Variável | Valor |
| --- | --- |
| `TITAN_SMTP_USER` | Caixa postal Titan autorizada para enviar |
| `TITAN_SMTP_PASSWORD` | Senha de aplicativo Titan quando 2FA estiver habilitado |
| `CONTACT_TO` | Caixa postal oficial que recebe solicitações |
| `CONTACT_ALLOWED_ORIGIN` | Origem exata do site, incluindo https://, sem barra final |
| `CONTACT_ENABLED` | `true` somente depois de validar SMTP e proteção antiabuso |

As variáveis não devem ter o prefixo NEXT_PUBLIC_. Para desenvolvimento
local, use .env.local (já ignorado pelo Git). Não compartilhe senhas
por chat ou comentários de PR.

Antes de habilitar, autorize o acesso de aplicativos de terceiros no Titan
e use uma senha de aplicativo ou uma caixa dedicada. Configure limitação
de requisições distribuída no WAF da hospedagem para POST /api/contact, por
exemplo 5 requisições/minuto por IP. A limitação em memória do código é
apenas complementar por instância; não substitui o WAF. Revise o aviso
de privacidade e valide entrega real à caixa oficial, erros e bloqueio de
abuso em homologação. Não habilite em previews públicos sem proteção.

O retorno positivo indica aceitação pelo servidor SMTP, não confirmação
de entrega na caixa de destino. Sem configurações válidas, o endpoint
retorna indisponibilidade e o formulário mantém os dados digitados.

Referência: [Titan — Configuring Titan on Email Scripts](https://support.titan.email/hc/en-us/articles/4405162224665-Configuring-Titan-on-Email-Scripts).

Testes: `pnpm test:contact` (Node.js 22.18+; SMTP simulado, sem enviar e-mail).
