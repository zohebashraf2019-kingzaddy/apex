import Link from "next/link";

export default function NotFound() {
  return (
    <section className="topo-bg flex min-h-[80vh] items-center bg-forest pt-24 text-white">
      <div className="container-x text-center">
        <p className="font-serif text-8xl italic text-sand">404</p>
        <h1 className="mt-4 text-4xl font-extrabold">This path leads nowhere.</h1>
        <p className="mt-4 text-white/70">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Back to Home</Link>
          <Link href="/services" className="btn btn-ghost-light">View Services</Link>
        </div>
      </div>
    </section>
  );
}
