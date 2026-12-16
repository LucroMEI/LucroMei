export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  /** Publicação (YYYY-MM-DD). */
  date: string;
  /** Última atualização do texto, se diferente da publicação. */
  updated?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "app-para-mei",
    title: "App para MEI: como organizar suas finanças sem complicação",
    description:
      "Descubra como um app para MEI pode substituir a planilha e mostrar, na hora, quanto você realmente lucrou. Simples, rápido e sem termos contábeis.",
    keywords: ["app para mei", "controle financeiro mei", "planilha mei"],
    date: "2026-08-31",
  },
  {
    slug: "controle-financeiro-mei",
    title: "Controle financeiro para MEI: como fazer sem complicação",
    description:
      "Aprenda como fazer o controle financeiro do seu MEI de forma simples, saber quanto realmente sobra no mês e evitar surpresas com o limite anual.",
    keywords: [
      "controle financeiro mei",
      "como organizar financas mei",
      "quanto sobra mei",
    ],
    date: "2026-08-31",
  },
  {
    slug: "planilha-mei-gratis",
    title: "Planilha MEI grátis: vale a pena ou existe algo mais simples?",
    description:
      "Baixe uma planilha MEI grátis e compare com um app que lê o comprovante. Veja qual se encaixa melhor na sua rotina.",
    keywords: ["planilha mei gratis", "planilha mei", "caderno ou planilha mei"],
    date: "2026-08-31",
  },
  {
    slug: "limite-mei-2026-2027",
    title: "Limite do MEI: R$ 81 mil em 2026 e R$ 110 mil em 2027 (o que muda)",
    description:
      "Entenda o limite de faturamento do MEI em 2026, o novo teto de R$ 110 mil em 2027 e R$ 140 mil em 2028 (LC 238/2026), o limite proporcional e o que acontece se passar.",
    keywords: [
      "limite mei 2026",
      "limite mei 2027",
      "quanto o mei pode faturar",
      "novo teto mei",
    ],
    date: "2026-11-27",
  },
  {
    slug: "relatorio-mensal-mei",
    title: "Como saber meu faturamento MEI e fazer a declaração mensal",
    description:
      "Veja como saber o faturamento do seu MEI mês a mês, preencher o relatório mensal e quanto dá por mês o limite de R$ 81 mil por ano.",
    keywords: [
      "como saber meu faturamento mei",
      "faturamento mensal mei",
      "declaração de faturamento mensal mei",
      "relatorio mensal mei",
      "relatório mensal de receitas brutas",
    ],
    date: "2026-11-27",
    updated: "2026-12-16",
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
