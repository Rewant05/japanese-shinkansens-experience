import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import FleetShowcase from "@/components/FleetShowcase";
import ScrollReveal from "@/components/ScrollReveal";
import { CTABanner } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "車両紹介 | 蒼雷新幹線",
  description: "蒼雷新幹線の車両ラインナップ、技術仕様、設備をご紹介します。",
};

const specs = [
  { label: "車体材質", value: "アルミニウム合金ダブルスキン構造" },
  { label: "編成長", value: "約404.7m（16両編成）" },
  { label: "最大出力", value: "17,080 kW" },
  { label: "ブレーキ方式", value: "回生ブレーキ + 空気ディスクブレーキ" },
  { label: "台車方式", value: "ボルスタレス台車 + アクティブサスペンション" },
  { label: "先頭形状", value: "エアロ・ダブルウィング（全長22m）" },
  { label: "騒音レベル", value: "75dB以下（時速380km走行時）" },
  { label: "車内気圧制御", value: "トンネル進入時の気圧変動を90%軽減" },
];

export default function FleetPage() {
  return (
    <>
      <PageHeader
        tag="Fleet"
        title="車両紹介"
        subtitle="最先端技術と日本の匠が融合した蒼雷新幹線の車両ラインナップ。"
      />

      <FleetShowcase />

      {/* Technical Specs */}
      <section className="py-20 md:py-28 bg-navy-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <span className="text-xs text-electric-400 tracking-widest uppercase">Specifications</span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">蒼雷 S1000 技術仕様</h2>
          </ScrollReveal>

          <ScrollReveal>
            <div className="glass-card overflow-hidden">
              <div className="divide-y divide-white/5">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col sm:flex-row sm:items-center px-6 py-4 hover:bg-white/5 transition-colors">
                    <span className="text-sm text-silver-400 sm:w-48 shrink-0 mb-1 sm:mb-0">{spec.label}</span>
                    <span className="text-sm font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interior Features */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <span className="text-xs text-electric-400 tracking-widest uppercase">Interior</span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">車内設備</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "グランクラス", desc: "完全個室型シート、専属アテンダント、フルコース食事サービス", image: "/images/gran_class_interior.png" },
              { title: "グリーン車", desc: "広々シートピッチ116cm、フットレスト、読書灯、おしぼりサービス", image: "/images/green_car_interior.png" },
              { title: "普通車", desc: "快適なリクライニングシート、全席コンセント・USB完備", image: "/images/standard_car_interior.png" },
              { title: "車内販売", desc: "季節の駅弁、ドリンク、限定スイーツを車内でお楽しみいただけます", image: "/images/onboard_service_interior.png" },
              { title: "多目的室", desc: "授乳・着替え・体調不良時にご利用いただける個室スペース", image: "/images/multipurpose_room_interior.png" },
              { title: "大型荷物スペース", desc: "スーツケース対応の予約制荷物置場を各車両に設置", image: "/images/luggage_space_interior.png" },
            ].map((feature) => (
              <ScrollReveal key={feature.title}>
                <div className="glass-card h-full flex flex-col overflow-hidden group">
                  <div className="relative h-40 w-full shrink-0">
                    <Image src={feature.image} alt={feature.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6 flex-1 pt-4">
                    <h3 className="font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-silver-300">{feature.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
