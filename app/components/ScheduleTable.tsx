"use client";

import { type DaySchedule, type Lang, translations } from "../data/ramadanData";

interface ScheduleTableProps {
    schedule: DaySchedule[];
    todayRoza: number;
    lang: Lang;
}

function formatDate(dateStr: string, lang: Lang): string {
    const d = new Date(dateStr);
    if (lang === "bn") {
        const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
        const day = String(d.getDate()).split("").map(c => bnDigits[parseInt(c)]).join("");
        const months = ["জানু", "ফেব", "মার্চ", "এপ্রি", "মে", "জুন", "জুলা", "আগ", "সেপ", "অক্টো", "নভে", "ডিসে"];
        return `${day} ${months[d.getMonth()]}`;
    }
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function toBnNumber(n: number): string {
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(n).split("").map(c => bnDigits[parseInt(c)] ?? c).join("");
}

function formatTime12(time24: string, lang: Lang): string {
    const [h, m] = time24.split(":").map(Number);
    const ampm = h >= 12 ? (lang === "bn" ? "PM" : "PM") : (lang === "bn" ? "AM" : "AM");
    const h12 = h % 12 || 12;
    const timeStr = `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
    if (lang === "bn") {
        const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
        return timeStr.replace(/[0-9]/g, (d) => bnDigits[parseInt(d)]);
    }
    return timeStr;
}

export default function ScheduleTable({ schedule, todayRoza, lang }: ScheduleTableProps) {
    const t = translations[lang];

    return (
        <div className="overflow-x-auto rounded-xl border border-gold-400/10">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-navy-800/80 text-gold-400">
                        <th className="py-3 px-4 text-left font-semibold">#</th>
                        <th className="py-3 px-4 text-left font-semibold">{t.date}</th>
                        <th className="py-3 px-4 text-center font-semibold">Phase</th>
                        <th className="py-3 px-4 text-center font-semibold">🌙 {t.sehri}</th>
                        <th className="py-3 px-4 text-center font-semibold">🌅 {t.iftar}</th>
                    </tr>
                </thead>
                <tbody>
                    {schedule.map((day) => {
                        const isToday = day.day === todayRoza;
                        return (
                            <tr
                                key={day.day}
                                className={`
                  border-t border-white/5 transition-colors
                  ${isToday ? "today-row" : "hover:bg-white/[0.03]"}
                `}
                            >
                                <td className="py-3 px-4 font-bold" style={{ color: isToday ? "#f6c445" : "#94a3b8" }}>
                                    {lang === "bn" ? toBnNumber(day.day) : day.day}
                                    {isToday && (
                                        <span className="ml-2 text-[10px] bg-gold-400/20 text-gold-400 px-2 py-0.5 rounded-full">
                                            {t.today}
                                        </span>
                                    )}
                                </td>
                                <td className="py-3 px-4 text-slate-300">{formatDate(day.date, lang)}</td>
                                <td className="py-3 px-4 text-center">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${day.day <= 10 ? "bg-emerald-500/20 text-emerald-400" :
                                        day.day <= 20 ? "bg-gold-500/20 text-gold-400" :
                                            "bg-rose-500/20 text-rose-400"
                                        }`}>
                                        {t[day.day <= 10 ? "rahmat" : day.day <= 20 ? "magfirat" : "najat"]}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-center font-mono text-emerald-400">
                                    {formatTime12(day.sehri, lang)}
                                </td>
                                <td className="py-3 px-4 text-center font-mono text-gold-400">
                                    {formatTime12(day.iftar, lang)}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
