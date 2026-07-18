import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "プライバシーポリシー | 蒼雷新幹線",
  description: "蒼雷新幹線のプライバシーポリシー（個人情報保護方針）をご確認ください。",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        tag="Privacy Policy"
        title="プライバシーポリシー"
        subtitle="蒼雷新幹線株式会社の個人情報保護方針"
      />

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm prose-invert max-w-none space-y-8 text-silver-300">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">1. 個人情報の収集について</h2>
              <p className="leading-relaxed">
                蒼雷新幹線株式会社（以下「当社」）は、お客様の個人情報を適切に収集・管理・利用いたします。
                当社は、きっぷのご予約、会員登録、お問い合わせ等の際に、お名前、ご住所、メールアドレス、
                電話番号、クレジットカード情報等の個人情報をご提供いただくことがあります。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">2. 個人情報の利用目的</h2>
              <p className="leading-relaxed">当社は、収集した個人情報を以下の目的で利用いたします。</p>
              <ul className="list-disc list-inside space-y-2 mt-3">
                <li>きっぷの予約・発券・変更・払い戻し等の処理</li>
                <li>会員サービスの提供および管理</li>
                <li>お問い合わせへの対応</li>
                <li>サービスの改善および新サービスの開発</li>
                <li>キャンペーン・イベント等のご案内（同意をいただいた場合）</li>
                <li>法令に基づく対応</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">3. 個人情報の第三者提供</h2>
              <p className="leading-relaxed">
                当社は、以下の場合を除き、お客様の個人情報を第三者に提供することはありません。
              </p>
              <ul className="list-disc list-inside space-y-2 mt-3">
                <li>お客様の同意がある場合</li>
                <li>法令に基づく場合</li>
                <li>人の生命、身体または財産の保護のために必要な場合</li>
                <li>業務委託先に対し、必要な範囲で提供する場合（秘密保持契約を締結のうえ）</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">4. 個人情報の安全管理</h2>
              <p className="leading-relaxed">
                当社は、個人情報への不正アクセス、紛失、破壊、改ざん、漏洩等を防止するため、
                適切な安全管理措置を講じます。従業員に対しては個人情報保護に関する教育を実施し、
                委託先に対しては適切な監督を行います。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">5. Cookie（クッキー）の使用</h2>
              <p className="leading-relaxed">
                当社ウェブサイトでは、サービス向上を目的としてCookieを使用しています。
                Cookieの使用に同意いただけない場合は、ブラウザの設定により無効にすることができますが、
                一部のサービスがご利用いただけない場合があります。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">6. 個人情報の開示・訂正・削除</h2>
              <p className="leading-relaxed">
                お客様は、当社が保有するお客様の個人情報について、開示・訂正・利用停止・削除を
                請求することができます。ご請求の際は、ご本人確認をさせていただいたうえで、
                合理的な期間内に対応いたします。
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">7. お問い合わせ窓口</h2>
              <p className="leading-relaxed">
                個人情報の取り扱いに関するお問い合わせは、下記までご連絡ください。
              </p>
              <div className="mt-3 p-4 bg-white/5 rounded-xl">
                <p>蒼雷新幹線株式会社 個人情報保護窓口</p>
                <p className="mt-1">〒100-0005 東京都千代田区丸の内一丁目1-1 蒼雷ビルディング25F</p>
                <p className="mt-1">メール：privacy@sorai-shinkansen.jp</p>
                <p className="mt-1">電話：0120-380-380</p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5">
              <p className="text-xs text-silver-400">
                制定日：2020年4月1日<br />
                最終改定日：2026年1月1日<br />
                蒼雷新幹線株式会社 代表取締役社長 青山 雷太
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
