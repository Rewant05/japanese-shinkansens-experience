"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs text-electric-400 tracking-widest uppercase">Contact</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">お問い合わせ</h2>
          <p className="mt-4 text-silver-400 max-w-xl mx-auto">
            ご質問・ご要望がございましたら、お気軽にお問い合わせください。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              {[
                { label: "お電話", en: "Phone", value: "0120-380-380", sub: "毎日 6:00〜23:00" },
                { label: "メール", en: "Email", value: "info@sorai-shinkansen.jp", sub: "24時間受付" },
                { label: "本社所在地", en: "Headquarters", value: "東京都千代田区丸の内一丁目1-1", sub: "蒼雷ビルディング 25F" },
              ].map((item) => (
                <div key={item.label} className="glass-card p-5">
                  <p className="text-xs text-electric-400 mb-1">{item.en}</p>
                  <h3 className="font-bold mb-1">{item.label}</h3>
                  <p className="text-sm text-silver-200">{item.value}</p>
                  <p className="text-xs text-silver-400">{item.sub}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="right">
            {submitted ? (
              <div className="glass-card p-8 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-electric-500/10 flex items-center justify-center mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">送信完了</h3>
                <p className="text-sm text-silver-400">
                  お問い合わせありがとうございます。2営業日以内にご返信いたします。
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="glass-card p-6 md:p-8 space-y-5"
              >
                <div>
                  <label className="block text-sm font-medium mb-1.5">お名前 <span className="text-accent-red">*</span></label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-silver-400 focus:border-electric-500 focus:ring-1 focus:ring-electric-500 outline-none transition-colors"
                    placeholder="山田 太郎"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">メールアドレス <span className="text-accent-red">*</span></label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-silver-400 focus:border-electric-500 focus:ring-1 focus:ring-electric-500 outline-none transition-colors"
                    placeholder="taro@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">件名</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-silver-400 focus:border-electric-500 focus:ring-1 focus:ring-electric-500 outline-none transition-colors"
                    placeholder="きっぷの変更について"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">お問い合わせ内容 <span className="text-accent-red">*</span></label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-silver-400 focus:border-electric-500 focus:ring-1 focus:ring-electric-500 outline-none transition-colors resize-none"
                    placeholder="お問い合わせ内容をご記入ください..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-electric-500/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  送信する
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
