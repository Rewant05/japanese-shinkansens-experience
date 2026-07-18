import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "利用規約 | 蒼雷新幹線",
  description: "蒼雷新幹線のウェブサイトおよびサービスの利用規約をご確認ください。",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        tag="Terms & Conditions"
        title="利用規約"
        subtitle="蒼雷新幹線株式会社のサービス利用規約"
      />

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm prose-invert max-w-none space-y-8 text-silver-300">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">第1条（適用範囲）</h2>
              <p className="leading-relaxed">
                本利用規約（以下「本規約」）は、蒼雷新幹線株式会社（以下「当社」）が提供する
                ウェブサイト、モバイルアプリケーション、およびこれらを通じて提供されるすべての
                サービス（以下「本サービス」）の利用条件を定めるものです。お客様は本サービスを
                ご利用いただくことにより、本規約に同意したものとみなされます。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第2条（きっぷの予約・購入）</h2>
              <ul className="list-decimal list-inside space-y-2">
                <li>きっぷの予約は乗車日の1ヶ月前の午前10時から可能です。</li>
                <li>予約の確定にはクレジットカード決済または指定の支払い方法による決済が必要です。</li>
                <li>予約完了後、登録されたメールアドレスに確認メールをお送りいたします。</li>
                <li>乗車に際しては、きっぷ（紙券またはモバイルきっぷ）をご提示いただく必要があります。</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第3条（変更・払い戻し）</h2>
              <ul className="list-decimal list-inside space-y-2">
                <li>きっぷの変更は、乗車日の前日までに限り、1回のみ無料で承ります。</li>
                <li>払い戻しは以下の手数料が発生します。
                  <ul className="list-disc list-inside ml-5 mt-2 space-y-1">
                    <li>乗車日の2日前まで：手数料なし</li>
                    <li>乗車日の前日・当日：運賃の30%</li>
                    <li>乗車日翌日以降：払い戻し不可</li>
                  </ul>
                </li>
                <li>台風・地震等の自然災害により運行が中止された場合は、全額払い戻しいたします。</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第4条（禁止事項）</h2>
              <p className="leading-relaxed">お客様は、本サービスの利用にあたり、以下の行為を行ってはなりません。</p>
              <ul className="list-disc list-inside space-y-2 mt-3">
                <li>法令または公序良俗に反する行為</li>
                <li>他のお客様または第三者の権利を侵害する行為</li>
                <li>虚偽の情報を登録する行為</li>
                <li>本サービスの運営を妨害する行為</li>
                <li>不正アクセスまたはこれに類する行為</li>
                <li>きっぷの不正な転売行為</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第5条（免責事項）</h2>
              <p className="leading-relaxed">
                当社は、天災・事故・システム障害等のやむを得ない事由により本サービスの提供が
                困難となった場合、お客様に生じた損害について、当社に故意または重過失がある場合を
                除き、責任を負わないものとします。ただし、運行の遅延・中止に伴うきっぷの
                払い戻しについては、第3条に定めるとおり対応いたします。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第6条（知的財産権）</h2>
              <p className="leading-relaxed">
                本サービスに掲載されているすべてのコンテンツ（テキスト、画像、動画、ロゴ、
                デザイン等）の知的財産権は当社または正当な権利者に帰属します。
                お客様は、当社の事前の書面による許可なく、これらのコンテンツを複製・転載・
                改変・配布・販売することはできません。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第7条（規約の変更）</h2>
              <p className="leading-relaxed">
                当社は、必要に応じて本規約を変更することがあります。変更後の規約は、
                当社ウェブサイトに掲載した時点で効力を生じるものとします。重要な変更がある場合は、
                お客様に事前に通知いたします。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">第8条（準拠法・管轄裁判所）</h2>
              <p className="leading-relaxed">
                本規約は日本法に準拠し、日本法に従って解釈されるものとします。
                本規約に関する紛争については、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
              </p>
            </div>

            <div className="pt-6 border-t border-white/5">
              <p className="text-xs text-silver-400">
                制定日：2020年4月1日<br />
                最終改定日：2026年1月1日<br />
                蒼雷新幹線株式会社
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
