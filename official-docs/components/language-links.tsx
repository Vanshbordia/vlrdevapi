import type { LanguageVariant } from '@/lib/seo-i18n';
import { localeLandingCopy } from '@/lib/i18n';

/**
 * Server-rendered language links.
 *
 * The Fumadocs switcher is client-side (`router.push`), so crawlers cannot
 * follow it. These plain anchors make every translation discoverable in the
 * static HTML in addition to the hreflang tags.
 */
export function LanguageLinks({
  variants,
  current,
}: {
  variants: LanguageVariant[];
  current: string;
}) {
  if (variants.length < 2) return null;

  return (
    <nav
      aria-label="Other languages"
      className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-5 text-[13px] text-fd-muted"
    >
      <span className="uppercase tracking-[0.14em]">
        {localeLandingCopy[current]?.alsoAvailable ?? localeLandingCopy.en.alsoAvailable}
      </span>
      {variants.map((variant) => (
        <a
          key={variant.lang}
          href={variant.href}
          hrefLang={variant.hreflang}
          aria-current={variant.lang === current ? 'page' : undefined}
          className={
            variant.lang === current
              ? 'font-medium text-fd-foreground'
              : 'transition-colors hover:text-fd-foreground'
          }
        >
          {variant.label}
        </a>
      ))}
    </nav>
  );
}
