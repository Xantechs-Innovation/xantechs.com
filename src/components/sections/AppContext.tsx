import type { PageSEO } from "@/lib/seo";

type Props = {
  seo: PageSEO;
  /** Two or three sentences on what the app does. */
  context: string;
};

/**
 * Compact closing block: a short description plus the page's keyword set.
 *
 * The full Play Store text was removed deliberately — it duplicated the page
 * copy and read like a store listing. This keeps the search terms visible while
 * staying short enough to actually be read.
 */
const AppContext = ({ seo, context }: Props) => (
  <section className="container mx-auto px-4 pb-20">
    <div className="mx-auto max-w-3xl border-t border-border pt-10">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
        In short
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
        {context}
      </p>
      <ul aria-label="What this app covers" className="mt-6 flex flex-wrap gap-2">
        {seo.keywords.map((keyword) => (
          <li
            key={keyword}
            className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            {keyword}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default AppContext;
