"use client";

import { useEffect, useState } from "react";
import { translations, type Lang } from "../data/ramadanData";

interface CountdownTimerProps {
    sehriTime: string; // "HH:MM"
    iftarTime: string; // "HH:MM"
    lang: Lang;
    rozaNumber: number;
}

interface TimeLeft {
    hours: number;
    minutes: number;
    seconds: number;
    label: string;
    isIftar: boolean;
}

function getTimeLeft(sehri: string, iftar: string, t: typeof translations.en): TimeLeft | null {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const [sh, sm] = sehri.split(":").map(Number);
    const [ih, im] = iftar.split(":").map(Number);

    const sehriDate = new Date(`${todayStr}T${String(sh).padStart(2, "0")}:${String(sm).padStart(2, "0")}:00`);
    const iftarDate = new Date(`${todayStr}T${String(ih).padStart(2, "0")}:${String(im).padStart(2, "0")}:00`);

    let diff: number;
    let label: string;
    let isIftar: boolean;

    if (now < sehriDate) {
        diff = sehriDate.getTime() - now.getTime();
        label = t.countdownToSehri;
        isIftar = false;
    } else if (now < iftarDate) {
        diff = iftarDate.getTime() - now.getTime();
        label = t.countdownToIftar;
        isIftar = true;
    } else {
        // After iftar — show countdown to tomorrow's sehri (approx)
        const tomorrowSehri = new Date(sehriDate.getTime() + 24 * 60 * 60 * 1000);
        diff = tomorrowSehri.getTime() - now.getTime();
        label = t.countdownToSehri;
        isIftar = false;
    }

    if (diff <= 0) return null;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { hours, minutes, seconds, label, isIftar };
}

export default function CountdownTimer({ sehriTime, iftarTime, lang, rozaNumber }: CountdownTimerProps) {
    const t = translations[lang];
    const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

    useEffect(() => {
        const update = () => setTimeLeft(getTimeLeft(sehriTime, iftarTime, t));
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, [sehriTime, iftarTime, t]);

    if (rozaNumber === 0) {
        return (
            <div className="text-center py-6">
                <p className="text-gold-400 text-lg">{t.ramadanNotStarted}</p>
            </div>
        );
    }

    if (!timeLeft) return null;

    const boxes = [
        { value: timeLeft.hours, label: t.hours },
        { value: timeLeft.minutes, label: t.minutes },
        { value: timeLeft.seconds, label: t.seconds },
    ];

    return (
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <p className="text-center text-sm font-medium mb-4 tracking-wider uppercase"
                style={{ color: timeLeft.isIftar ? "#34d399" : "#f6c445" }}>
                {timeLeft.label}
            </p>
            <div className="flex justify-center gap-3 sm:gap-5">
                {boxes.map((box, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <div
                            className="animate-countdown-pulse rounded-xl w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-3xl sm:text-4xl font-bold"
                            style={{
                                background: timeLeft.isIftar
                                    ? "linear-gradient(135deg, rgba(16,40,38,0.8), rgba(52,211,153,0.15))"
                                    : "linear-gradient(135deg, rgba(40,32,10,0.8), rgba(246,196,69,0.15))",
                                border: `1px solid ${timeLeft.isIftar ? "rgba(52,211,153,0.3)" : "rgba(246,196,69,0.3)"}`,
                                color: timeLeft.isIftar ? "#34d399" : "#f6c445",
                                animationDelay: `${i * 0.15}s`,
                            }}
                        >
                            {String(box.value).padStart(2, "0")}
                        </div>
                        <span className="text-xs mt-2 text-slate-400">{box.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
