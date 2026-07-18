import ScrollReveal from "./ScrollReveal";

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
      </svg>
    ),
    title: "グランクラス",
    en: "Gran Class",
    desc: "ファーストクラスを超える、究極のプレミアムシート。専属アテンダントによるおもてなしと、季節の和食コースをお楽しみいただけます。",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: "車内Wi-Fi & ワークスペース",
    en: "Onboard Wi-Fi & Workspace",
    desc: "全席で高速Wi-Fiを無料でご利用いただけます。ビジネスパーソン向けの個室ワークスペースも完備。",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
    title: "静粛性",
    en: "Whisper Quiet",
    desc: "アクティブノイズキャンセリング技術と革新的な車体設計により、380km/hでもささやき声のような静かさ。",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "安全システム",
    en: "Safety Systems",
    desc: "地震検知システム、AI自動ブレーキ、多重安全装置により、開業以来62年間の無事故記録を達成。",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "定時運行",
    en: "On-Time Performance",
    desc: "平均遅延時間わずか12秒。世界最高水準の99.7%定時運行率を維持しています。",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    ),
    title: "バリアフリー",
    en: "Barrier-Free",
    desc: "全駅・全車両でユニバーサルデザインを徹底。車椅子対応スペース、多言語案内、触覚ブロックを完備。",
  },
];

export default function SpeedExperience() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Tunnel background */}
      <div className="absolute inset-0 tunnel-bg pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs text-electric-400 tracking-widest uppercase">Experience</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">乗車体験</h2>
          <p className="mt-4 text-silver-400 max-w-xl mx-auto">
            速さだけではない。蒼雷新幹線が提供する、五感で味わう旅の体験。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <ScrollReveal key={feature.title}>
              <div className="glass-card p-6 h-full group">
                <div className="w-12 h-12 rounded-xl bg-electric-500/10 border border-electric-500/20 flex items-center justify-center text-electric-400 mb-5 group-hover:bg-electric-500/20 group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-silver-300 leading-relaxed">{feature.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
