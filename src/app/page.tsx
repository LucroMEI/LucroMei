import type { Metadata } from "next";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  BarChart3,
  Shield,
  Sparkles,
  Bell,
  ArrowRight,
  Calculator,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Disclaimer } from "@/components/disclaimer";
import { SiteFooter } from "@/components/site-footer";
import { DemoVideo } from "@/components/demo-video";
import { CtaLink } from "@/components/cta-link";
import { StickyCta } from "@/components/sticky-cta";
import {
  canonicalUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  urlMetadata,
} from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  ...urlMetadata("/"),
};

const features = [
  {
    icon: Camera,
    title: "Cadastro em poucos segundos",
    desc: "Crie a conta e já começa. Sem cartão e sem burocracia.",
  },
  {
    icon: Sparkles,
    title: "Leitura automática do comprovante",
    desc: "A IA lê a foto ou PDF e sugere valor, data e categoria.",
  },
  {
    icon: BarChart3,
    title: "Lucro estimado simples",
    desc: "Receitas, despesas e quanto sobrou — sem termos contábeis complicados.",
  },
  {
    icon: Bell,
    title: "Caixa no dia a dia",
    desc: "Feito para quem trabalha sozinho e não quer planilha. Lembrete do DAS no app.",
  },
];

const steps = [
  {
    title: "Crie a conta grátis",
    desc: "Só e-mail e senha (ou sua conta Google). Sem cartão.",
  },
  {
    title: "Tire foto do comprovante ou do PIX",
    desc: "O app lê valor, data e categoria. Você confere e salva.",
  },
  {
    title: "Veja quanto sobrou no mês",
    desc: "Receitas, despesas, lucro estimado e o lembrete do DAS.",
  },
];

const homeFaq = [
  {
    q: "Preciso colocar cartão para testar?",
    a: "Não. Você cria a conta só com e-mail e senha e usa 14 dias grátis. Não existe cobrança automática no fim do teste: só paga se escolher um plano.",
  },
  {
    q: "É o aplicativo oficial do MEI do governo?",
    a: "Não. O LucroMEI é um app particular para organizar o seu dinheiro. O DAS e a declaração anual continuam no Portal do Empreendedor / app MEI do governo.",
  },
  {
    q: "Precisa baixar alguma coisa?",
    a: "Não. Funciona no navegador do celular ou do computador. Você pode adicionar à tela inicial como um app.",
  },
  {
    q: "Substitui o contador?",
    a: "Não. O LucroMEI organiza suas finanças e estima seus impostos para você decidir com mais segurança. Para declarações oficiais, conte também com seu contador.",
  },
  {
    q: "Meus comprovantes ficam seguros?",
    a: "Tratamos os dados com sigilo e conforme a LGPD. Cada conta só vê os próprios dados. Pagamentos passam pela Stripe; o cartão completo não fica conosco.",
  },
  {
    q: "E se eu não gostar?",
    a: "É só não assinar. Se assinar e quiser sair, cancela pelo portal da Stripe ou pela página de Contato.",
  },
];

const plans = [
  {
    name: "Early Bird",
    price: "R$ 19,90",
    period: "mês",
    blurb: "Preço de lançamento · vagas limitadas",
    highlight: true,
    note: "Assinatura após os 14 dias grátis",
  },
  {
    name: "Mensal",
    price: "R$ 29,90",
    period: "mês",
    blurb: "Flexível · cancela quando quiser",
    highlight: false,
    note: "Assinatura após os 14 dias grátis",
  },
  {
    name: "Anual",
    price: "R$ 24,90",
    period: "mês",
    blurb: "Cobrado anualmente · economia vs mensal",
    highlight: false,
    note: "Assinatura após os 14 dias grátis",
  },
];

export default function LandingPage() {
  const site = canonicalUrl("/");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_NAME,
        url: site,
        email: "contato.lucromei@gmail.com",
        sameAs: ["https://www.instagram.com/lucromei.oficial/"],
      },
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: SITE_DESCRIPTION,
        url: site,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BRL",
          description: "14 dias grátis, sem cartão",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: homeFaq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="landing-shell min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Header sólido — sem glass/blur */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5 font-bold tracking-tight text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-base font-extrabold text-white shadow-sm">
              L
            </span>
            <span className="text-lg">LucroMEI</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-slate-700">
                Entrar
              </Button>
            </Link>
            <CtaLink local="topo" className="hidden sm:inline-flex">
              <Button size="sm" className="bg-mustard font-semibold text-white shadow-sm hover:bg-mustard-dark">
                Testar grátis
              </Button>
            </CtaLink>
          </div>
        </div>
      </header>

      <main>
        {/* Hero nítido */}
        <section className="landing-hero">
          <div className="mx-auto w-full max-w-5xl px-5 pb-12 pt-8 text-center md:pb-24 md:pt-20">
            <div className="mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
              <Shield className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
              App para MEI · controle financeiro sem planilha
            </div>

            <h1 className="mx-auto w-full max-w-3xl max-w-full text-[1.5rem] font-extrabold leading-[1.25] tracking-tight text-slate-900 sm:text-[2.1rem] md:text-5xl lg:text-[3.25rem]">
              Tire foto do PIX.
              <span className="mt-1 block">Veja quanto o seu MEI</span>
              <span className="text-mustard-text">realmente lucrou.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-md text-base font-medium leading-relaxed text-slate-600 md:text-xl">
              O LucroMEI lê o comprovante e mostra o que sobrou no mês. Sem
              planilha.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3">
              <CtaLink local="hero">
                <Button
                  size="lg"
                  className="min-w-[270px] rounded-full bg-mustard px-7 text-base font-bold text-white shadow-md hover:bg-mustard-dark"
                >
                  Testar grátis por 14 dias
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </Button>
              </CtaLink>
              <p className="text-xs font-medium text-slate-500">
                Sem cartão · só e-mail e senha · sem cobrança automática
              </p>
              <Link
                href="/login"
                className="text-sm font-semibold text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
              >
                Já tenho conta
              </Link>
            </div>

            <div className="mx-auto mt-5 flex w-full max-w-md items-center gap-3 px-1 text-left">
              <img
                src="/images/sandra.jpg"
                alt="Sandra, fundadora da LucroMEI"
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-full object-cover"
              />
              <p className="min-w-0 flex-1 text-sm font-medium leading-snug text-slate-600">
                Eu sou a Sandra. Uso o LucroMEI todo mês para controlar as
                contas da Cirandando, a minha empresa.
              </p>
            </div>

            <div className="demo-phone mx-auto mt-5 w-full max-w-sm rounded-2xl p-3 text-left sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-800">
                  Resumo do caixa
                </span>
                <span className="shrink-0 text-xs font-medium text-slate-500">
                  Exemplo
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                    Receitas
                  </p>
                  <p className="mt-1 text-xl font-extrabold tabular-nums text-emerald-900">
                    R$ 1.650
                  </p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-rose-800">
                    Despesas
                  </p>
                  <p className="mt-1 text-xl font-extrabold tabular-nums text-rose-900">
                    R$ 458
                  </p>
                </div>
                <div className="col-span-2 rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                    Lucro estimado
                  </p>
                  <p className="mt-1 text-2xl font-extrabold tabular-nums tracking-tight">
                    R$ 1.192
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-emerald-300">
                    Impostos aprox. R$ 80,90 (DAS MEI)
                  </p>
                </div>
              </div>
            </div>

            <ul className="mx-auto mt-6 flex max-w-lg flex-wrap md:max-w-3xl items-center justify-center gap-2 text-xs font-medium text-slate-600 md:text-sm">
              <li className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white/80 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2.5} />
                14 dias grátis, sem cartão
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white/80 px-3 py-1.5">
                <Smartphone className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2.5} />
                Funciona no navegador, sem baixar
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white/80 px-3 py-1.5">
                <Shield className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={2.5} />
                App particular, não é do governo
              </li>
            </ul>

            {/* Veja funcionando — logo depois do botão principal */}
            <div className="mx-auto mt-10 max-w-3xl">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 md:text-2xl">
                Veja funcionando
              </h2>
              <p className="mx-auto mt-1 max-w-xl text-sm font-medium text-slate-600 md:text-base">
                Tire a foto do comprovante, o app lê e preenche sozinho. Você
                confere e salva.
              </p>
              <div className="mx-auto mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
                <DemoVideo
                  src="/videos/demo.mp4?v=3"
                  poster="/videos/demo.jpg?v=3"
                  title="Demonstração da LucroMEI: foto do comprovante, leitura e salvamento"
                />
              </div>
            </div>

            <Disclaimer short className="mx-auto mt-8 max-w-md" />
          </div>
        </section>

        {/* Como funciona — 3 passos, logo depois do vídeo */}
        <section className="border-t border-slate-200 bg-white px-4 py-14">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Como funciona
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-3 text-base font-bold text-slate-900">{s.title}</p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-8 text-center">
              <CtaLink local="como_funciona">
                <Button
                  size="lg"
                  className="min-w-[260px] rounded-full bg-emerald-600 font-bold hover:bg-emerald-700"
                >
                  Começar meu teste grátis
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </Button>
              </CtaLink>
            </div>
          </div>
        </section>

        {/* Quem criou a LucroMEI */}
        <section className="border-t border-slate-200 bg-slate-50 px-4 py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 md:flex-row md:items-center md:gap-10">
            <video
              className="w-full max-w-[320px] rounded-2xl border border-slate-200 bg-black shadow-sm"
              src="/videos/apresentacao.mp4"
              poster="/videos/apresentacao.jpg"
              controls
              playsInline
              preload="metadata"
              title="Sandra, fundadora da LucroMEI, se apresenta"
            >
              Seu navegador não reproduz vídeo.
            </video>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                Quem criou a LucroMEI
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-slate-700">
                Eu sou a Sandra. Uso o LucroMEI todo mês para controlar as
                contas da Cirandando, a minha empresa.
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
                Criei o app porque planilha dava trabalho demais. Se tiver
                dúvida, fale comigo direto pela página de{" "}
                <Link href="/contato" className="font-semibold text-emerald-700 hover:underline">
                  contato
                </Link>
                .
              </p>
              <a
                href="https://www.instagram.com/lucromei.oficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-emerald-700 hover:underline"
              >
                Siga no Instagram @lucromei.oficial
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-slate-200 bg-slate-50 py-16">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Simples de verdade
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-base font-medium text-slate-600">
              Feito para quem fatura até R$ 81 mil/ano e não quer contabilidade
              complexa.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Icon className="h-5 w-5" strokeWidth={2.25} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{title}</h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-600">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Calculadora gratuita — SEO + lead */}
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-5xl px-4">
            <div className="flex flex-col items-center gap-6 rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 px-5 py-8 text-center md:flex-row md:text-left md:px-8">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                <Calculator className="h-7 w-7" strokeWidth={2.25} />
              </span>
              <div className="flex-1">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 md:text-2xl">
                  Calculadora grátis: limite MEI de R$ 81 mil
                </h2>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-600 md:text-base">
                  Descubra se a projeção do seu faturamento fica dentro, perto ou
                  acima do teto anual — em segundos.
                </p>
              </div>
              <Link href="/calculadora" className="shrink-0">
                <Button
                  size="lg"
                  variant="outline"
                  className="min-w-[200px] border-2 border-emerald-600 bg-white font-bold text-emerald-800 hover:bg-emerald-50"
                >
                  Calcular agora
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="border-t border-slate-200 bg-slate-50 py-16">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Planos
            </h2>
            <p className="mt-2 font-medium text-slate-600">
              Comece com <strong>14 dias grátis</strong>, sem cartão. Só paga se
              quiser continuar.
            </p>
            <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl border-2 bg-white p-5 text-left shadow-sm ${
                    plan.highlight
                      ? "border-emerald-600 shadow-md ring-1 ring-emerald-100"
                      : "border-slate-200"
                  }`}
                >
                  {plan.highlight && (
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                      Preço de lançamento
                    </p>
                  )}
                  <p className="text-sm font-bold text-slate-900">{plan.name}</p>
                  <p className="mt-2 text-3xl font-extrabold tabular-nums text-slate-900">
                    {plan.price}
                    <span className="text-sm font-semibold text-slate-500">
                      /{plan.period}
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600">{plan.blurb}</p>
                  <p className="mt-3 text-xs text-slate-500">{plan.note}</p>
                </div>
              ))}
            </div>
            <ul className="mx-auto mt-8 max-w-lg space-y-2 text-left text-sm font-medium text-slate-800">
              {[
                "14 dias grátis · sem cartão no cadastro",
                "Foto/PDF do comprovante + leitura automática",
                "Lucro estimado + lembrete do DAS no app",
                "Exportar relatório (CSV)",
                "Não substitui o contador",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-600"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <CtaLink local="planos" className="mt-8 inline-block">
              <Button
                className="min-w-[260px] bg-emerald-600 font-bold hover:bg-emerald-700"
                size="lg"
              >
                Testar grátis por 14 dias
              </Button>
            </CtaLink>
            <p className="mx-auto mt-3 max-w-md text-xs text-slate-500">
              Os planos Early Bird, Mensal e Anual ficam disponíveis na assinatura
              depois do período grátis (Early Bird enquanto houver vagas).
            </p>
          </div>
        </section>

        {/* Perguntas rápidas */}
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900">
              Perguntas rápidas
            </h2>
            <div className="mt-8 space-y-3">
              {homeFaq.map(({ q, a }) => (
                <details
                  key={q}
                  className="group rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <summary className="cursor-pointer list-none text-base font-bold text-slate-900">
                    {q}
                  </summary>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-center text-sm font-medium text-slate-600">
              Mais respostas no{" "}
              <Link href="/faq" className="font-semibold text-emerald-700 hover:underline">
                FAQ completo
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Legal */}
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <h2 className="text-xl font-extrabold text-slate-900">Transparência</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm font-medium text-slate-600">
              Antes de assinar, leia os documentos e tire suas dúvidas.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {[
                ["/calculadora", "Calculadora limite MEI"],
                ["/faq", "Dúvidas (FAQ)"],
                ["/contato", "Suporte / Contato"],
                ["/termos", "Termos e vendas"],
                ["/privacidade", "Privacidade"],
                ["/confidencialidade", "Confidencialidade"],
              ].map(([href, label]) => (
                <Link key={href} href={href}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-300 font-semibold text-slate-800"
                  >
                    {label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>


        {/* CTA final */}
        <section className="border-t border-slate-200 bg-emerald-600 px-4 py-14 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            Pronto para saber quanto realmente sobrou?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm font-medium text-emerald-100">
            14 dias grátis · sem cartão · só paga se quiser continuar
          </p>
          <CtaLink local="final" className="mt-6 inline-block">
            <Button
              size="lg"
              className="bg-white font-bold text-emerald-800 shadow-md hover:bg-emerald-50"
            >
              Testar grátis por 14 dias
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Button>
          </CtaLink>
        </section>
      </main>

      <SiteFooter />
      <div className="h-20 md:hidden" aria-hidden />
      <StickyCta />
    </div>
  );
}
