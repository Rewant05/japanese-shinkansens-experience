import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function SectionHeading({
  tag,
  title,
  subtitle,
  className = "",
}: {
  tag: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <ScrollReveal className={`text-center mb-16 ${className}`}>
      <span className="text-xs text-electric-400 tracking-widest uppercase">{tag}</span>
      <h2 className="mt-2 text-3xl md:text-4xl font-bold">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-silver-400 max-w-xl mx-auto">{subtitle}</p>
      )}
    </ScrollReveal>
  );
}

export function CTABanner() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* BG glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full bg-electric-500/5 blur-3xl" />
      </div>
      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            次の旅を、<span className="bg-gradient-to-r from-electric-400 to-electric-500 bg-clip-text text-transparent">蒼雷</span>で。
          </h2>
          <p className="text-silver-400 mb-8 max-w-lg mx-auto">
            蒼雷新幹線で、日本中の景色と出会う旅に出かけませんか。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tickets"
              className="px-8 py-3.5 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-medium rounded-full hover:shadow-xl hover:shadow-electric-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              きっぷを予約する
            </Link>
            <Link
              href="/routes"
              className="px-8 py-3.5 bg-white/5 border border-white/10 text-silver-200 font-medium rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              路線案内
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
