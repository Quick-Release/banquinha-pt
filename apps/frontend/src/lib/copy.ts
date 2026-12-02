// The Frontend's own words, for what WordPress doesn't write: the brand, the
// coming-soon fallback, the blog listing, the 404 and "Temporarily
// unavailable", in each page's language. Banquinha is a pt-PT Site, so a
// monolingual Site reads its default language's words (Portuguese); any
// other language reads English.
import type { SiteLanguage } from "@getquick/content";

const pt = {
  brand: "banquinha",
  /** The language switcher's label, for screen readers. */
  languages: "Idiomas",
  primaryNavigation: "Navegação principal",
  blogLink: "Blog",
  comingSoon: {
    eyebrow: "Em breve",
    heading: "Estamos a preparar a nossa banquinha",
    text: "Uma forma rápida de ter a sua loja online, temporária ou permanente. Tratamos de tudo por si: só precisa de trazer os produtos para vender na Banquinha.",
  },
  frontPagePlaceholder: {
    heading: "O conteúdo está a caminho.",
    text: "A página inicial aparece aqui assim que o CMS estiver acessível.",
  },
  frontPageUnavailable: {
    heading: "Temporariamente indisponível.",
    text: "Não é possível carregar a página inicial neste momento. Tente novamente dentro de alguns minutos.",
  },
  pageMissing: {
    title: "Página não encontrada",
    heading: "Nada por aqui.",
    text: "Esta página não existe.",
  },
  pageUnavailable: {
    title: "Temporariamente indisponível",
    heading: "Temporariamente indisponível.",
    text: "Não é possível carregar esta página neste momento. Tente novamente dentro de alguns minutos.",
  },
  backHome: "Voltar à página inicial",
  blog: {
    title: "Blog",
    eyebrow: "Diário de desenvolvimento",
    heading: "Novidades da Banquinha",
    text: "O que estamos a construir, o que aprendemos e o que vem a seguir.",
    empty: "Ainda não há publicações. Volte em breve.",
    latest: "Últimas novidades",
    all: "Ver todas as publicações",
    read: "Ler",
    back: "Voltar ao blog",
    pagination: "Páginas do blog",
    previous: "Mais recentes",
    next: "Mais antigas",
    page: (page: number, total: number) => `Página ${page} de ${total}`,
  },
};

export type Copy = typeof pt;

const en: Copy = {
  brand: "banquinha",
  languages: "Languages",
  primaryNavigation: "Primary",
  blogLink: "Blog",
  comingSoon: {
    eyebrow: "Coming soon",
    heading: "We're getting our banquinha ready",
    text: "A quick way to have your online shop, temporary or permanent. We take care of everything: just bring the products to sell on Banquinha.",
  },
  frontPagePlaceholder: {
    heading: "Content is on its way.",
    text: "The front page appears here once the CMS is reachable.",
  },
  frontPageUnavailable: {
    heading: "Temporarily unavailable.",
    text: "The front page can't be loaded right now. Please try again in a few minutes.",
  },
  pageMissing: {
    title: "Page not found",
    heading: "Nothing here.",
    text: "This page doesn't exist.",
  },
  pageUnavailable: {
    title: "Temporarily unavailable",
    heading: "Temporarily unavailable.",
    text: "This page can't be loaded right now. Please try again in a few minutes.",
  },
  backHome: "Back to the front page",
  blog: {
    title: "Blog",
    eyebrow: "Development log",
    heading: "Banquinha updates",
    text: "What we're building, what we've learned and what comes next.",
    empty: "No posts yet. Check back soon.",
    latest: "Latest updates",
    all: "See all posts",
    read: "Read",
    back: "Back to the blog",
    pagination: "Blog pages",
    previous: "Newer",
    next: "Older",
    page: (page: number, total: number) => `Page ${page} of ${total}`,
  },
};

const copies: Record<string, Copy> = { pt, en };

/** The words for a page in its language: Portuguese, or English for another language. */
export function copyFor(language: SiteLanguage, _multilingual = false): Copy {
  return copies[language.locale.split("_")[0] ?? ""] ?? en;
}
