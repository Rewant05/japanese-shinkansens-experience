import ScrollReveal from "./ScrollReveal";

const safetyItems = [
  {
    title: "地震早期検知システム",
    en: "Early Earthquake Detection",
    desc: "P波を検知し、S波到達前に自動ブレーキを作動。最大10秒前に減速を開始します。",
  },
  {
    title: "AI統合運行管理",
    en: "AI-Integrated Operations",
    desc: "リアルタイムAI分析により、軌道状態・気象条件・車両状態を常時監視し、最適な運行判断を行います。",
  },
  {
    title: "多重安全ブレーキ",
    en: "Multi-Redundant Braking",
    desc: "電気ブレーキ・回生ブレーキ・ディスクブレーキの3系統が独立して機能し、いかなる状況でも安全に停車。",
  },
  {
    title: "脱線防止ガード",
    en: "Anti-Derailment System",
    desc: "全区間の軌道にL字型ガイドレールを設置。地震時でも車両の脱線を物理的に防止します。",
  },
];

export default function SafetySection() {
  return (
    <section className="py-20 md:py-32 bg-navy-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs text-accent-red tracking-widest uppercase">Safety</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">安全への取り組み</h2>
          <p className="mt-4 text-silver-400 max-w-xl mx-auto">
            62年間、一度も乗客の死亡事故ゼロ。世界最高水準の安全技術が、あなたの旅を守ります。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {safetyItems.map((item, i) => (
            <ScrollReveal key={item.title} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="glass-card p-6 h-full group border-accent-red/10 hover:border-accent-red/30">
                <div className="w-10 h-10 rounded-lg bg-accent-red/10 flex items-center justify-center mb-4 group-hover:bg-accent-red/20 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-silver-300 leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
