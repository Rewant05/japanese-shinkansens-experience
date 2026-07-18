import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RouteTimeline from "@/components/RouteTimeline";
import ScrollReveal from "@/components/ScrollReveal";
import { CTABanner } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "路線案内 | 蒼雷新幹線",
  description: "蒼雷新幹線の全路線情報、停車駅、所要時間をご案内します。",
};

const routes = [
  {
    name: "東海道蒼雷ライン",
    en: "Tōkaidō Sōrai Line",
    from: "東京",
    to: "新大阪",
    time: "2時間22分",
    distance: "515.4 km",
    trains: "蒼雷S1000 / S700",
    frequency: "毎時10本",
    color: "from-electric-500 to-electric-600",
  },
  {
    name: "山陽蒼雷ライン",
    en: "San'yō Sōrai Line",
    from: "新大阪",
    to: "博多",
    time: "2時間28分",
    distance: "622.3 km",
    trains: "蒼雷S1000 / S700",
    frequency: "毎時6本",
    color: "from-accent-red to-accent-redLight",
  },
  {
    name: "北陸蒼雷ライン",
    en: "Hokuriku Sōrai Line",
    from: "東京",
    to: "金沢",
    time: "2時間28分",
    distance: "450.5 km",
    trains: "蒼雷S700",
    frequency: "毎時3本",
    color: "from-emerald-400 to-teal-500",
  },
];

export default function RoutesPage() {
  return (
    <>
      <PageHeader
        tag="Routes"
        title="路線案内"
        subtitle="蒼雷新幹線が結ぶ、日本の主要都市。正確なダイヤで安心の旅を。"
      />

      {/* Route Cards */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
            {routes.map((route) => (
              <ScrollReveal key={route.name} className="h-full">
                <div className="glass-card h-full p-6 md:p-8 group">
                  <div className={`w-full h-1.5 rounded-full bg-gradient-to-r ${route.color} mb-6`} />
                  <h3 className="text-xl font-bold mb-1">{route.name}</h3>
                  <p className="text-xs text-silver-400 mb-6">{route.en}</p>

                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-lg font-bold text-electric-400">{route.from}</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-electric-500/50 to-transparent relative">
                      <svg className="absolute right-0 -top-1.5 text-electric-400" width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
                        <polygon points="12,4 0,0 0,8" />
                      </svg>
                    </div>
                    <span className="text-lg font-bold text-electric-400">{route.to}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "所要時間", value: route.time },
                      { label: "距離", value: route.distance },
                      { label: "使用車両", value: route.trains },
                      { label: "運行頻度", value: route.frequency },
                    ].map((item) => (
                      <div key={item.label}>
                        <p className="text-xs text-silver-400">{item.label}</p>
                        <p className="text-sm font-medium">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Timeline */}
      <div className="section-divider" />
      <RouteTimeline />

      <CTABanner />
    </>
  );
}
