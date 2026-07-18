import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

const trains = [
  {
    name: "蒼雷 S1000",
    en: "Sōrai S1000",
    speed: "380 km/h",
    seats: "1,323席",
    feature: "フラグシップモデル",
    desc: "最新の空力設計と静粛性を兼ね備えた蒼雷のフラグシップ車両。全車両にアクティブサスペンション搭載。",
    color: "from-electric-500 to-electric-600",
    accent: "border-electric-500/30",
    image: "/images/shinkansen_s1000.png",
  },
  {
    name: "蒼雷 S700",
    en: "Sōrai S700",
    speed: "320 km/h",
    seats: "1,100席",
    feature: "主力モデル",
    desc: "東海道蒼雷ラインの主力車両。長年の運行実績と信頼性を誇る、蒼雷の標準モデル。",
    color: "from-silver-300 to-silver-400",
    accent: "border-silver-300/30",
    image: "/images/shinkansen_s700.png",
  },
  {
    name: "蒼雷 S500 みらい",
    en: "Sōrai S500 Mirai",
    speed: "350 km/h",
    seats: "800席",
    feature: "次世代試験車両",
    desc: "超電導リニア技術を応用した次世代試験車両。環境負荷を50%削減する革新的なエコシステムを搭載。",
    color: "from-accent-red to-accent-redLight",
    accent: "border-accent-red/30",
    image: "/images/shinkansen_s500.png",
  },
];

export default function FleetShowcase() {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs text-electric-400 tracking-widest uppercase">Fleet</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">車両紹介</h2>
          <p className="mt-4 text-silver-400 max-w-xl mx-auto">
            最先端技術と日本の匠が融合した、蒼雷新幹線の車両ラインナップ。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {trains.map((train, i) => (
            <ScrollReveal key={train.name} className="h-full">
              <div className={`glass-card h-full flex flex-col border ${train.accent} group overflow-hidden`}>
                {/* Train Image */}
                <div className="relative h-48 w-full shrink-0">
                  <Image src={train.image} alt={train.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1629] to-transparent opacity-50 group-hover:opacity-10 transition-opacity duration-500" />
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-1 pt-4 md:pt-6">
                  {/* Badge */}
                  <span className="inline-flex self-start px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-silver-300 mb-4">
                  {train.feature}
                </span>

                <h3 className="text-xl font-bold mb-1">{train.name}</h3>
                <p className="text-xs text-silver-400 mb-4">{train.en}</p>

                <p className="text-sm text-silver-300 leading-relaxed mb-6">{train.desc}</p>

                {/* Specs */}
                <div className="flex gap-6 mt-auto">
                  <div>
                    <p className="text-xs text-silver-400">最高速度</p>
                    <p className="text-sm font-semibold text-electric-400">{train.speed}</p>
                  </div>
                  <div>
                    <p className="text-xs text-silver-400">座席数</p>
                    <p className="text-sm font-semibold">{train.seats}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
