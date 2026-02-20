"use client";

import { duas, translations, type Lang } from "../data/ramadanData";

interface DuasSectionProps {
    lang: Lang;
}

export default function DuasSection({ lang }: DuasSectionProps) {
    const t = translations[lang];

    const duaCards = [
        { title: t.sehriDua, dua: duas.sehri, gradient: "from-emerald-500/10 to-teal-800/30", accent: "#34d399" },
        { title: t.iftarDua, dua: duas.iftar, gradient: "from-gold-500/10 to-navy-800/30", accent: "#f6c445" },
    ];

    return (
        <div className="grid md:grid-cols-2 gap-5">
            {duaCards.map((card, i) => (
                <div
                    key={i}
                    className={`rounded-2xl p-6 bg-gradient-to-br ${card.gradient} border animate-fade-in-up`}
                    style={{
                        borderColor: `${card.accent}22`,
                        animationDelay: `${i * 0.15}s`,
                    }}
                >
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: card.accent }}>
                        {i === 0 ? "🤲" : "🌙"} {card.title}
                    </h3>

                    {/* Arabic */}
                    <p
                        className="text-xl leading-10 text-right font-serif mb-4 p-4 rounded-lg"
                        style={{
                            direction: "rtl",
                            background: "rgba(0,0,0,0.2)",
                            color: "#f1f5f9",
                        }}
                    >
                        {card.dua.arabic}
                    </p>

                    {/* Transliteration */}
                    <p className="text-sm italic text-slate-400 mb-2">
                        {card.dua.transliteration}
                    </p>

                    {/* Translation */}
                    <p className="text-sm text-slate-300 leading-relaxed p-3 rounded-lg bg-white/[0.03]">
                        {lang === "bn" ? card.dua.bn : card.dua.en}
                    </p>
                </div>
            ))}
        </div>
    );
}
