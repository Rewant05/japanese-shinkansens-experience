import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SpeedExperience from "@/components/SpeedExperience";
import SafetySection from "@/components/SafetySection";
import ScrollReveal from "@/components/ScrollReveal";
import { CTABanner } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "乗車体験 | 蒼雷新幹線",
  description: "蒼雷新幹線の乗車体験、車内サービス、おもてなしをご紹介します。",
};

const journeySteps = [
  {
    step: "01",
    title: "きっぷの購入",
    desc: "オンライン・駅窓口・券売機から簡単にご購入いただけます。モバイルきっぷならスマートフォンでスムーズに改札を通過。",
  },
  {
    step: "02",
    title: "駅でのひととき",
    desc: "蒼雷ラウンジ（グリーン車・グランクラスご利用者専用）でお飲み物とお食事をお楽しみいただけます。",
  },
  {
    step: "03",
    title: "乗車",
    desc: "足元のラインに沿ってホームドア前へ。定刻通りにドアが開き、アテンダントがお迎えいたします。",
  },
  {
    step: "04",
    title: "車内での旅",
    desc: "静かで快適な車内で、車窓の景色、Wi-Fi、お食事をお楽しみください。富士山の絶景ポイントでは車内アナウンスでお知らせ。",
  },
  {
    step: "05",
    title: "到着",
    desc: "目的地に正確に到着。駅構内の案内表示と多言語サポートで、スムーズにお乗り換え・ご出発いただけます。",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        tag="Experience"
        title="乗車体験"
        subtitle="きっぷの購入から到着まで、蒼雷新幹線の旅をご案内します。"
      />

      {/* Journey Steps */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <span className="text-xs text-electric-400 tracking-widest uppercase">Journey</span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">ご乗車の流れ</h2>
          </ScrollReveal>

          <div className="space-y-6">
            {journeySteps.map((step, i) => (
              <ScrollReveal key={step.step} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="glass-card p-6 md:p-8 flex gap-5">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center text-lg font-bold">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                    <p className="text-sm text-silver-300 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />
      <SpeedExperience />
      <div className="section-divider" />
      <SafetySection />
      <CTABanner />
    </>
  );
}
