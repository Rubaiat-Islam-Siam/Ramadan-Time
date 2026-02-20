"use client";

import { useState, useEffect } from "react";
import { prayers, translations, type Lang } from "../data/ramadanData";

interface PrayerTrackerProps {
    lang: Lang;
    rozaNumber: number;
}

export default function PrayerTracker({ lang, rozaNumber }: PrayerTrackerProps) {
    const t = translations[lang];
    const storageKey = `prayer-tracker-day-${rozaNumber}`;

    const [checked, setChecked] = useState<Record<string, boolean>>({});

    // Load from localStorage
    useEffect(() => {
        if (typeof window !== "undefined") {
            try {
                const saved = localStorage.getItem(storageKey);
                if (saved) setChecked(JSON.parse(saved));
            } catch { }
        }
    }, [storageKey]);

    function toggle(prayerId: string) {
        setChecked((prev) => {
            const next = { ...prev, [prayerId]: !prev[prayerId] };
            if (typeof window !== "undefined") {
                localStorage.setItem(storageKey, JSON.stringify(next));
            }
            return next;
        });
    }

    const completedCount = prayers.filter((p) => checked[p.id]).length;
    const progressPercent = (completedCount / prayers.length) * 100;

    return (
        <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold text-gold-400 mb-2 flex items-center gap-2">
                ☑️ {t.prayerTracker}
            </h3>

            {/* Progress bar */}
            <div className="mb-5">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>{completedCount}/{prayers.length} {t.completed}</span>
                    <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="h-2 rounded-full bg-navy-800 overflow-hidden">
                    <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                            width: `${progressPercent}%`,
                            background: "linear-gradient(90deg, #34d399, #f6c445)",
                        }}
                    />
                </div>
            </div>

            {/* Prayer checkboxes */}
            <div className="space-y-2">
                {prayers.map((prayer) => {
                    const isDone = !!checked[prayer.id];
                    return (
                        <label
                            key={prayer.id}
                            className={`
                flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200
                ${isDone
                                    ? "bg-emerald-400/10 border border-emerald-400/20"
                                    : "bg-white/[0.03] border border-transparent hover:bg-white/[0.06]"
                                }
              `}
                        >
                            <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => toggle(prayer.id)}
                                className="sr-only"
                            />
                            <div
                                className={`
                  w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all
                  ${isDone
                                        ? "bg-emerald-500 border-emerald-500"
                                        : "border-slate-500"
                                    }
                `}
                            >
                                {isDone && (
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span className="text-xl">{prayer.emoji}</span>
                            <span className={`font-medium ${isDone ? "text-emerald-400 line-through" : "text-slate-200"}`}>
                                {lang === "bn" ? prayer.nameBn : prayer.nameEn}
                            </span>
                            {isDone && <span className="ml-auto text-emerald-400 text-xs">✓</span>}
                        </label>
                    );
                })}
            </div>
        </div>
    );
}
