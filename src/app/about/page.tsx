import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import { CTABanner } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "私たちについて | 蒼雷新幹線",
  description: "蒼雷新幹線の企業理念、歴史、ビジョンについてご紹介します。",
};

const milestones = [
  { year: "1964", event: "初代新幹線が東海道で運行開始" },
  { year: "1987", event: "蒼雷鉄道株式会社として分社化・発足" },
  { year: "2003", event: "蒼雷S700投入、最高速度300km/hを達成" },
  { year: "2015", event: "北陸蒼雷ライン開業、金沢まで延伸" },
  { year: "2020", event: "蒼雷S1000投入、最高速度380km/hを達成" },
  { year: "2024", event: "年間乗客数4億人突破" },
  { year: "2026", event: "蒼雷S500みらい試験運行開始" },
];

const values = [
  { title: "安全第一", en: "Safety First", desc: "62年間の無事故記録。すべての判断の最優先事項は安全です。" },
  { title: "正確さ", en: "Precision", desc: "平均遅延わずか12秒。日本品質の時間管理を体現します。" },
  { title: "革新", en: "Innovation", desc: "常に次世代の技術を追求し、鉄道の未来を創造します。" },
  { title: "おもてなし", en: "Hospitality", desc: "すべてのお客様に最高の旅の体験をお届けします。" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        tag="About"
        title="私たちについて"
        subtitle="1964年の開業以来、蒼雷新幹線は日本の高速鉄道の未来を切り拓いてきました。"
      />

      {/* Mission */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">企業理念</h2>
              <p className="text-lg md:text-xl text-silver-200 leading-relaxed">
                「速さの先にある、人と人を繋ぐ価値を。」
              </p>
              <p className="mt-4 text-silver-400 max-w-2xl mx-auto leading-relaxed">
                蒼雷新幹線は、単なる移動手段ではなく、人と人、街と街を繋ぐ架け橋として、
                日本の未来を走り続けます。安全・快適・正確さを極め、すべてのお客様に
                最高の旅の体験をお届けすることが私たちの使命です。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-navy-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">私たちの価値観</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <ScrollReveal key={v.title}>
                <div className="glass-card p-6 h-full text-center">
                  <h3 className="text-lg font-bold mb-1">{v.title}</h3>
                  <p className="text-xs text-electric-400 mb-3">{v.en}</p>
                  <p className="text-sm text-silver-300">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">沿革</h2>
            <p className="text-xs text-electric-400 uppercase tracking-widest mt-2">History</p>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 route-line" />
            {milestones.map((m) => (
              <ScrollReveal key={m.year} className="relative pl-14 md:pl-16 pb-8 last:pb-0">
                <div className="absolute left-2 md:left-4 top-1 w-4 h-4 rounded-full bg-electric-500 border-2 border-navy-900 shadow-[0_0_12px_rgba(59,130,246,0.5)] z-10" />
                <div className="flex items-baseline gap-4">
                  <span className="text-lg font-bold text-electric-400 font-mono">{m.year}</span>
                  <p className="text-sm text-silver-300">{m.event}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-16 bg-navy-800/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "4億+", label: "年間乗客数" },
              { value: "2,400+", label: "運行本数/日" },
              { value: "62年", label: "無事故運行" },
              { value: "45,000+", label: "従業員数" },
            ].map((s) => (
              <ScrollReveal key={s.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-electric-400 to-electric-500 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-xs text-silver-400 mt-2">{s.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
