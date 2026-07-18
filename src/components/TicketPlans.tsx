import ScrollReveal from "./ScrollReveal";

const plans = [
  {
    name: "普通車指定席",
    en: "Reserved Standard",
    price: "¥13,870",
    route: "東京 → 新大阪",
    features: [
      "指定席確保",
      "車内Wi-Fi無料",
      "電源コンセント完備",
      "リクライニングシート",
    ],
    popular: false,
  },
  {
    name: "グリーン車",
    en: "Green Car",
    price: "¥19,590",
    route: "東京 → 新大阪",
    features: [
      "広々としたシートピッチ",
      "フットレスト付きリクライニング",
      "おしぼり・ドリンクサービス",
      "専用ラウンジ利用可",
      "車内Wi-Fi無料",
      "静粛性強化車両",
    ],
    popular: true,
  },
  {
    name: "グランクラス",
    en: "Gran Class",
    price: "¥38,880",
    route: "東京 → 新大阪",
    features: [
      "完全個室型プレミアムシート",
      "専属アテンダントサービス",
      "季節の和食フルコース",
      "シャンパン・日本酒・ソフトドリンク飲み放題",
      "アメニティキット",
      "優先乗降・専用改札",
      "到着地での手荷物配送",
    ],
    popular: false,
  },
];

export default function TicketPlans() {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs text-electric-400 tracking-widest uppercase">Tickets</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">きっぷ・料金</h2>
          <p className="mt-4 text-silver-400 max-w-xl mx-auto">
            ご旅行のスタイルに合わせた3つのクラスをご用意しています。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <ScrollReveal key={plan.name} className="h-full">
              <div
                className={`ticket-card h-full p-6 md:p-8 flex flex-col ${
                  plan.popular ? "ring-1 ring-electric-500/40" : ""
                }`}
              >
                {plan.popular && (
                  <div className="inline-flex self-start px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/30 text-electric-400 text-xs font-medium mb-4">
                    一番人気
                  </div>
                )}

                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="text-xs text-silver-400 mb-4">{plan.en}</p>

                <div className="mb-6">
                  <span className="text-3xl font-bold bg-gradient-to-r from-electric-400 to-electric-500 bg-clip-text text-transparent">
                    {plan.price}
                  </span>
                  <span className="text-xs text-silver-400 ml-2">〜 {plan.route}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <svg
                        className="w-4 h-4 text-electric-400 mt-0.5 shrink-0"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M3 8L6.5 11.5L13 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-sm text-silver-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-r from-electric-500 to-electric-600 text-white hover:shadow-lg hover:shadow-electric-500/30 hover:-translate-y-0.5"
                      : "bg-white/5 border border-white/10 text-silver-200 hover:bg-white/10"
                  }`}
                >
                  予約する
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
