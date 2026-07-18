import ScrollReveal from "./ScrollReveal";

const stations = [
  { name: "東京", en: "Tokyo", time: "00:00", platform: "1番線" },
  { name: "品川", en: "Shinagawa", time: "00:07", platform: "2番線" },
  { name: "新横浜", en: "Shin-Yokohama", time: "00:18", platform: "3番線" },
  { name: "名古屋", en: "Nagoya", time: "01:34", platform: "1番線" },
  { name: "京都", en: "Kyoto", time: "02:08", platform: "2番線" },
  { name: "新大阪", en: "Shin-Osaka", time: "02:22", platform: "1番線" },
  { name: "岡山", en: "Okayama", time: "03:05", platform: "3番線" },
  { name: "広島", en: "Hiroshima", time: "03:44", platform: "2番線" },
  { name: "博多", en: "Hakata", time: "04:50", platform: "1番線" },
];

export default function RouteTimeline() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs text-electric-400 tracking-widest uppercase">Routes</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">
            主要路線
            <span className="text-silver-400 text-lg ml-3 font-normal">東海道・山陽蒼雷ライン</span>
          </h2>
          <p className="mt-4 text-silver-400 max-w-xl mx-auto">
            東京から博多まで、日本の大動脈を最速で結ぶ蒼雷新幹線の主力路線。
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 route-line" />

          {stations.map((station, i) => (
            <ScrollReveal
              key={station.name}
              direction={i % 2 === 0 ? "left" : "right"}
              className="relative pl-16 md:pl-20 pb-10 last:pb-0"
            >
              {/* Station dot */}
              <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-electric-500 border-2 border-navy-900 shadow-[0_0_12px_rgba(59,130,246,0.5)] z-10">
                {(i === 0 || i === stations.length - 1) && (
                  <div className="absolute -inset-2 rounded-full border border-electric-500/30 animate-station-ping" />
                )}
              </div>

              {/* Station card */}
              <div className="glass-card p-4 md:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">{station.name}</h3>
                    <p className="text-xs text-silver-400">{station.en}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-electric-400">{station.time}</p>
                    <p className="text-xs text-silver-400">{station.platform}</p>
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
