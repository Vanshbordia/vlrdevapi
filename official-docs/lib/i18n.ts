import { defineI18n } from 'fumadocs-core/i18n';
import { uiTranslations } from 'fumadocs-ui/i18n';

/**
 * Locale configuration shared by the Fumadocs loader and the static routes.
 *
 * The site is a `output: 'export'` build on Cloudflare Pages, so `hideLocale`
 * is a URL convention only: there is no middleware/proxy to negotiate
 * `Accept-Language`. English lives at the unprefixed `/docs/...` routes and
 * translations at `/<locale>/docs/...`.
 */
export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'pt-br', 'es', 'zh-cn'],
  hideLocale: 'default-locale',
});

/** Metadata language tags for every locale, kept in one place for HTML,
 * Open Graph, JSON-LD and hreflang output. */
export const localeMetadata: Record<
  string,
  { hreflang: string; htmlLang: string; ogLocale: string; label: string }
> = {
  en: { hreflang: 'en', htmlLang: 'en', ogLocale: 'en_US', label: 'English' },
  es: { hreflang: 'es', htmlLang: 'es', ogLocale: 'es_ES', label: 'Español' },
  'pt-br': {
    hreflang: 'pt-BR',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    label: 'Português (Brasil)',
  },
  'zh-cn': {
    hreflang: 'zh-CN',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    label: '简体中文',
  },
};

/** Copy for the small locale landing pages at `/<locale>/`. */
export const localeLandingCopy: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    docs: string;
    reference: string;
    alsoAvailable: string;
  }
> = {
  en: {
    eyebrow: 'VLRdevAPI',
    title: 'Valorant esports data, in Python',
    description: 'Type-safe models for matches, players, teams, events, series and news from VLR.gg.',
    docs: 'Read the documentation',
    reference: 'API reference',
    alsoAvailable: 'Also available in',
  },
  es: {
    eyebrow: 'VLRdevAPI',
    title: 'Datos de esports de Valorant, en Python',
    description: 'Modelos tipados de partidos, jugadores, equipos, eventos, series y noticias de VLR.gg.',
    docs: 'Leer la documentación',
    reference: 'Referencia de la API',
    alsoAvailable: 'También disponible en',
  },
  'pt-br': {
    eyebrow: 'VLRdevAPI',
    title: 'Dados de esports de Valorant, em Python',
    description: 'Modelos tipados de partidas, jogadores, equipes, eventos, séries e notícias do VLR.gg.',
    docs: 'Ler a documentação',
    reference: 'Referência da API',
    alsoAvailable: 'Também disponível em',
  },
  'zh-cn': {
    eyebrow: 'VLRdevAPI',
    title: '用 Python 获取 Valorant 电竞数据',
    description: '来自 VLR.gg 的比赛、选手、战队、赛事、系列赛和新闻的强类型模型。',
    docs: '阅读文档',
    reference: 'API 参考',
    alsoAvailable: '其他语言版本',
  },
};

/** Copy for the locale-aware 404 pages. */
export const localeNotFoundCopy: Record<
  string,
  { eyebrow: string; title: string; description: string; home: string; docs: string }
> = {
  en: {
    eyebrow: 'HTTP 404',
    title: 'We couldn’t find that page.',
    description: 'The link you followed may be outdated, moved, or mistyped.',
    home: 'Back to home',
    docs: 'Browse the docs',
  },
  es: {
    eyebrow: 'HTTP 404',
    title: 'No encontramos esa página.',
    description: 'El enlace que seguiste puede estar desactualizado, movido o mal escrito.',
    home: 'Volver al inicio',
    docs: 'Explorar la documentación',
  },
  'pt-br': {
    eyebrow: 'HTTP 404',
    title: 'Não encontramos essa página.',
    description: 'O link que você seguiu pode estar desatualizado, movido ou digitado incorretamente.',
    home: 'Voltar ao início',
    docs: 'Explorar a documentação',
  },
  'zh-cn': {
    eyebrow: 'HTTP 404',
    title: '找不到该页面。',
    description: '你访问的链接可能已过期、被移动或拼写错误。',
    home: '返回首页',
    docs: '浏览文档',
  },
};

/** Copy for the localized documentation social cards. */
export const localeOgCopy: Record<
  string,
  { title: string; description: string; eyebrow: string }
> = {
  en: {
    title: 'Documentation',
    description: 'Guides, API references, and examples for the VLRdevAPI Python SDK.',
    eyebrow: 'Docs',
  },
  es: {
    title: 'Documentación',
    description: 'Guías, referencias de API y ejemplos del SDK de Python VLRdevAPI.',
    eyebrow: 'Documentos',
  },
  'pt-br': {
    title: 'Documentação',
    description: 'Guias, referências de API e exemplos do SDK Python VLRdevAPI.',
    eyebrow: 'Documentos',
  },
  'zh-cn': {
    title: '文档',
    description: 'VLRdevAPI Python SDK 的指南、API 参考和示例。',
    eyebrow: '文档中心',
  },
};

/** Locale-aware UI strings. `uiTranslations()` supplies the Fumadocs defaults
 * for every key; `.add()` fills in the localised overrides. */
export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .add({
    en: {
      displayName: 'English',
    },
    'pt-br': {
      displayName: 'Português (Brasil)',
      'Search(search dialog)': 'Pesquisar',
      'Search(search trigger)': 'Pesquisar',
      'No results found(search dialog)': 'Nenhum resultado encontrado',
      'On this page(table of contents)': 'Nesta página',
      'No Headings(table of contents)': 'Sem títulos',
      'Last updated on(page footer)': 'Última atualização em',
      'Choose a language(language switcher)': 'Escolha um idioma',
      'Next Page(pagination)': 'Próxima página',
      'Previous Page(pagination)': 'Página anterior',
      'Edit on GitHub(edit page)': 'Editar no GitHub',
      'Skip to Content(skip link)': 'Pular para o conteúdo',
      'Copy Markdown(page actions)': 'Copiar Markdown',
      'Copied Markdown(page actions)': 'Markdown copiado',
      'Open(page actions)': 'Abrir',
    },
    es: {
      displayName: 'Español',
      'Search(search dialog)': 'Buscar',
      'Search(search trigger)': 'Buscar',
      'No results found(search dialog)': 'No se encontraron resultados',
      'On this page(table of contents)': 'En esta página',
      'No Headings(table of contents)': 'Sin encabezados',
      'Last updated on(page footer)': 'Última actualización el',
      'Choose a language(language switcher)': 'Elegir un idioma',
      'Next Page(pagination)': 'Página siguiente',
      'Previous Page(pagination)': 'Página anterior',
      'Edit on GitHub(edit page)': 'Editar en GitHub',
      'Skip to Content(skip link)': 'Saltar al contenido',
      'Copy Markdown(page actions)': 'Copiar Markdown',
      'Copied Markdown(page actions)': 'Markdown copiado',
      'Open(page actions)': 'Abrir',
    },
    'zh-cn': {
      displayName: '简体中文',
      'Search(search dialog)': '搜索',
      'Search(search trigger)': '搜索',
      'No results found(search dialog)': '未找到结果',
      'On this page(table of contents)': '本页内容',
      'No Headings(table of contents)': '无标题',
      'Last updated on(page footer)': '最后更新于',
      'Choose a language(language switcher)': '选择语言',
      'Next Page(pagination)': '下一页',
      'Previous Page(pagination)': '上一页',
      'Edit on GitHub(edit page)': '在 GitHub 上编辑',
      'Skip to Content(skip link)': '跳到正文',
      'Copy Markdown(page actions)': '复制 Markdown',
      'Copied Markdown(page actions)': '已复制 Markdown',
      'Open(page actions)': '打开',
    },
  });
