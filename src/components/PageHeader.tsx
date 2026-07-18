export default function PageHeader({
  tag,
  title,
  subtitle,
}: {
  tag: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-800 to-navy-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-electric-500/5 blur-3xl pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full border border-electric-500/30 bg-electric-500/10 text-electric-400 text-xs tracking-widest uppercase mb-4">
          {tag}
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-4 text-silver-400 max-w-xl mx-auto leading-relaxed">{subtitle}</p>
      </div>
    </section>
  );
}
