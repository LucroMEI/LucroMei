import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { canonicalUrl } from "@/lib/site";

/** Páginas públicas indexáveis (sem login/cadastro/área logada). */
export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/calculadora", priority: 0.9, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contato", priority: 0.6, changeFrequency: "monthly" },
    { path: "/termos", priority: 0.4, changeFrequency: "yearly" },
    { path: "/privacidade", priority: 0.4, changeFrequency: "yearly" },
    { path: "/confidencialidade", priority: 0.3, changeFrequency: "yearly" },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly" },
    { path: "/blog/app-para-mei", priority: 0.85, changeFrequency: "monthly" },
    {
      path: "/blog/controle-financeiro-mei",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/limite-mei-2026-2027",
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/relatorio-mensal-mei",
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      path: "/blog/planilha-mei-gratis",
      priority: 0.9,
      changeFrequency: "monthly",
    },
  ];

  return publicPaths.map(({ path, priority, changeFrequency }) => {
    const slug = path.startsWith("/blog/") ? path.slice("/blog/".length) : "";
    const updated = BLOG_POSTS.find((post) => post.slug === slug)?.updated;
    return {
      url: canonicalUrl(path),
      lastModified: updated ? new Date(`${updated}T12:00:00.000Z`) : new Date(),
      changeFrequency,
      priority,
    };
  });
}
