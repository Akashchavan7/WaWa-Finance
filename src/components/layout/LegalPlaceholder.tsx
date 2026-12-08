import Link from 'next/link';

export function LegalPlaceholder({ title }: { title: string }) {
  return (
    <section className="container-wide min-h-[70svh] pt-40 pb-28">
      <p className="eyebrow text-gold-dark">Legal</p>
      <h1 className="mt-5 font-serif text-[clamp(2.75rem,5.5vw,5rem)] leading-tight">{title}</h1>
      {/* TODO(legal): replace with the reviewed policy text before launch. */}
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
        This page will carry our {title.toLowerCase()} once it has been reviewed. For questions in the meantime, use
        the enquiry form.
      </p>
      <Link href="/#enquire" className="mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-gold-dark">
        Go to the enquiry form
      </Link>
    </section>
  );
}
