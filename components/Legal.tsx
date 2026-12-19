import { PageHero } from "./ui";

export default function Legal({ title, slug, children }: { title: string; slug: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} image="/images/projects/paver-patio-mountain-view.webp" crumbs={[{ name: title, href: `/${slug}` }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x max-w-3xl">
          <p className="mb-8 rounded-xl border border-dashed border-sand bg-sand/10 px-4 py-3 text-sm text-charcoal/70">
            Template provided for review. Apex Landscaping LLC should have this page reviewed by a qualified professional before launch.
          </p>
          <div className="prose-apex">{children}</div>
        </div>
      </section>
    </>
  );
}
