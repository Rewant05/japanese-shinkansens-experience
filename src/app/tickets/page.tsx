import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TicketPlans from "@/components/TicketPlans";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "きっぷ・料金 | 蒼雷新幹線",
  description: "蒼雷新幹線のきっぷ料金、購入方法、割引プランをご案内します。",
};

const faqs = [
  {
    q: "きっぷはどこで購入できますか？",
    a: "蒼雷新幹線の公式ウェブサイト、モバイルアプリ、各駅の窓口・券売機でご購入いただけます。オンライン予約は乗車日の1ヶ月前から可能です。",
  },
  {
    q: "きっぷの変更・払い戻しはできますか？",
    a: "乗車日の前日までは無料で1回のみ変更可能です。払い戻しは乗車日の2日前まで手数料なし、前日・当日は手数料として運賃の30%がかかります。",
  },
  {
    q: "子供料金はありますか？",
    a: "6歳〜12歳のお子様は大人料金の半額です。6歳未満のお子様は、大人1名につき2名まで無料（指定席を利用しない場合）。",
  },
  {
    q: "回数券や定期券はありますか？",
    a: "蒼雷ビジネスパス（6回回数券・最大15%割引）、蒼雷通勤定期（1ヶ月・3ヶ月・6ヶ月）をご用意しています。",
  },
  {
    q: "外国人旅行者向けのパスはありますか？",
    a: "はい。蒼雷レールパス（7日間・14日間・21日間）を海外在住の方向けに販売しています。グリーン車対応のプレミアムパスもございます。",
  },
];

export default function TicketsPage() {
  return (
    <>
      <PageHeader
        tag="Tickets"
        title="きっぷ・料金"
        subtitle="ご旅行のスタイルに合わせた最適なプランをお選びください。"
      />

      <TicketPlans />

      {/* Discount Plans */}
      <section className="py-16 bg-navy-800/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <span className="text-xs text-electric-400 tracking-widest uppercase">Discount</span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">お得なプラン</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "蒼雷早割21", en: "Early Bird 21", desc: "21日前までのご予約で最大35%割引", price: "¥9,015〜" },
              { name: "蒼雷早割7", en: "Early Bird 7", desc: "7日前までのご予約で最大20%割引", price: "¥11,096〜" },
              { name: "蒼雷レールパス", en: "Rail Pass", desc: "外国人旅行者向け乗り放題パス（7日間）", price: "¥33,000〜" },
            ].map((plan) => (
              <ScrollReveal key={plan.name}>
                <div className="glass-card p-6 h-full">
                  <h3 className="font-bold mb-1">{plan.name}</h3>
                  <p className="text-xs text-electric-400 mb-3">{plan.en}</p>
                  <p className="text-sm text-silver-300 mb-4">{plan.desc}</p>
                  <p className="text-xl font-bold bg-gradient-to-r from-electric-400 to-electric-500 bg-clip-text text-transparent">
                    {plan.price}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <span className="text-xs text-electric-400 tracking-widest uppercase">FAQ</span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold">よくあるご質問</h2>
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <ScrollReveal key={faq.q}>
                <div className="glass-card p-6">
                  <h3 className="font-bold mb-2 text-sm">{faq.q}</h3>
                  <p className="text-sm text-silver-300 leading-relaxed">{faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
