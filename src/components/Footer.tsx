import Link from "next/link";

const footerSections = [
  {
    title: "路線情報",
    en: "Routes",
    links: [
      { label: "東海道蒼雷ライン", href: "/routes" },
      { label: "山陽蒼雷ライン", href: "/routes" },
      { label: "北陸蒼雷ライン", href: "/routes" },
      { label: "時刻表", href: "/routes" },
    ],
  },
  {
    title: "サービス",
    en: "Services",
    links: [
      { label: "車両紹介", href: "/fleet" },
      { label: "乗車体験", href: "/experience" },
      { label: "きっぷ・料金", href: "/tickets" },
      { label: "グリーン車", href: "/experience" },
    ],
  },
  {
    title: "企業情報",
    en: "Corporate",
    links: [
      { label: "私たちについて", href: "/about" },
      { label: "お問い合わせ", href: "/contact" },
      { label: "プライバシーポリシー", href: "/privacy-policy" },
      { label: "利用規約", href: "/terms-and-conditions" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M2 16L12 4L22 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 20H18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold tracking-wider">蒼雷新幹線</span>
                <span className="text-[10px] text-silver-400 tracking-widest uppercase">
                  Sōrai Shinkansen
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-silver-400 leading-relaxed max-w-xs">
              未来の高速鉄道で、日本中を繋ぐ。安全・快適・正確な旅をお届けします。
            </p>
            <div className="mt-6 flex gap-4">
              {/* Social Icons */}
              {["X", "IG", "YT"].map((label) => (
                <div
                  key={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-silver-400 hover:bg-electric-500/20 hover:border-electric-500/40 hover:text-electric-400 transition-all cursor-pointer"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-silver-400 hover:text-electric-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-silver-400">
            © 2026 蒼雷新幹線株式会社. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-xs text-silver-400 hover:text-electric-400 transition-colors">
              プライバシーポリシー
            </Link>
            <Link href="/terms-and-conditions" className="text-xs text-silver-400 hover:text-electric-400 transition-colors">
              利用規約
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
