type PageBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0a1628] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(37,99,235,0.28),transparent_45%,rgba(6,182,212,0.2))]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-cyan-300">{eyebrow}</span>
        <h1 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>
      </div>
    </section>
  );
}
