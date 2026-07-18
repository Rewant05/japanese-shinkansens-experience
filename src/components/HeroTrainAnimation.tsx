"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HeroTrainAnimation() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900" />

      {/* Speed lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[15, 25, 35, 50, 60, 70, 80, 90].map((top, i) => (
          <div
            key={i}
            className="speed-line"
            style={{
              top: `${top}%`,
              width: `${30 + Math.random() * 40}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full bg-electric-500/5 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Subtitle */}
          <div
            className={`transition-all duration-700 delay-200 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-electric-500/30 bg-electric-500/10 text-electric-400 text-xs tracking-widest uppercase">
              Next Generation Shinkansen
            </span>
          </div>

          {/* Main heading */}
          <h1
            className={`mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight transition-all duration-700 delay-400 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block">未来を、</span>
            <span className="block bg-gradient-to-r from-electric-400 via-electric-500 to-accent-red bg-clip-text text-transparent">
              走り抜ける。
            </span>
          </h1>

          <p
            className={`mt-6 text-lg md:text-xl text-silver-300 max-w-2xl leading-relaxed transition-all duration-700 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            蒼雷新幹線 — 最高速度380km/hの次世代高速鉄道。
            <br className="hidden sm:block" />
            安全・快適・正確さを極めた旅をお届けします。
          </p>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Link
              href="/tickets"
              className="px-8 py-3.5 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-medium rounded-full hover:shadow-xl hover:shadow-electric-500/30 transition-all duration-300 hover:-translate-y-0.5 text-center"
            >
              きっぷを予約する
            </Link>
            <Link
              href="/routes"
              className="px-8 py-3.5 bg-white/5 border border-white/10 text-silver-200 font-medium rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-center"
            >
              路線を見る
            </Link>
          </div>

          {/* Train SVG Animation */}
          <div
            className={`mt-12 w-full max-w-4xl transition-all duration-[1.5s] delay-700 ${
              loaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-full"
            }`}
          >
            <svg
              viewBox="0 0 800 120"
              fill="none"
              className="w-full h-auto train-body"
              aria-label="蒼雷新幹線の車両イラスト"
            >
              {/* Track */}
              <rect x="0" y="100" width="800" height="2" fill="rgba(148,163,184,0.2)" rx="1" />
              <rect x="0" y="104" width="800" height="1" fill="rgba(148,163,184,0.1)" rx="0.5" />

              {/* Train body */}
              <path
                d="M80 98 L80 55 Q80 40 95 35 L180 25 Q200 22 220 22 L650 22 Q670 22 680 32 L700 55 L700 98 Z"
                fill="url(#trainGradient)"
                stroke="rgba(148,163,184,0.3)"
                strokeWidth="0.5"
              />

              {/* Nose */}
              <path
                d="M80 98 L80 55 Q80 40 95 35 L180 25 Q160 40 80 98"
                fill="url(#noseGradient)"
              />

              {/* Windshield */}
              <path
                d="M120 50 L160 35 Q170 32 180 30 L200 28 L200 50 Q200 55 195 55 L125 55 Q120 55 120 50Z"
                fill="rgba(59,130,246,0.3)"
                stroke="rgba(96,165,250,0.5)"
                strokeWidth="0.5"
              />

              {/* Blue stripe */}
              <rect x="80" y="60" width="620" height="6" fill="url(#stripeGradient)" rx="1" />

              {/* Red accent line */}
              <rect x="90" y="68" width="610" height="2" fill="#e63946" opacity="0.7" rx="1" />

              {/* Windows */}
              {Array.from({ length: 14 }, (_, i) => (
                <rect
                  key={i}
                  x={220 + i * 32}
                  y="32"
                  width="22"
                  height="18"
                  rx="3"
                  fill="rgba(59,130,246,0.15)"
                  stroke="rgba(148,163,184,0.2)"
                  strokeWidth="0.5"
                />
              ))}

              {/* Door */}
              <rect x="350" y="30" width="16" height="66" rx="2" fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.15)" strokeWidth="0.5" />
              <rect x="520" y="30" width="16" height="66" rx="2" fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.15)" strokeWidth="0.5" />

              {/* Headlight */}
              <ellipse cx="95" cy="70" rx="6" ry="4" fill="rgba(250,250,250,0.9)">
                <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
              </ellipse>

              {/* Wheels / bogies */}
              {[150, 300, 500, 650].map((x) => (
                <g key={x}>
                  <rect x={x - 20} y="98" width="40" height="6" rx="2" fill="rgba(71,85,105,0.6)" />
                  <circle cx={x - 10} cy="106" r="5" fill="rgba(100,116,139,0.5)" stroke="rgba(148,163,184,0.3)" strokeWidth="0.5" />
                  <circle cx={x + 10} cy="106" r="5" fill="rgba(100,116,139,0.5)" stroke="rgba(148,163,184,0.3)" strokeWidth="0.5" />
                </g>
              ))}

              {/* Gradients */}
              <defs>
                <linearGradient id="trainGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="50%" stopColor="#cbd5e1" />
                  <stop offset="100%" stopColor="#94a3b8" />
                </linearGradient>
                <linearGradient id="noseGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#cbd5e1" />
                </linearGradient>
                <linearGradient id="stripeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#60a5fa" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Stats bar */}
          <div
            className={`mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full max-w-3xl transition-all duration-700 delay-[900ms] ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {[
              { value: "380", unit: "km/h", label: "最高速度" },
              { value: "99.7", unit: "%", label: "定時運行率" },
              { value: "62", unit: "年", label: "無事故記録" },
              { value: "24", unit: "駅", label: "停車駅" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold">
                  <span className="bg-gradient-to-r from-electric-400 to-electric-500 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  <span className="text-sm text-silver-400 ml-1">{stat.unit}</span>
                </div>
                <p className="text-xs text-silver-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-900 to-transparent pointer-events-none" />
    </section>
  );
}
