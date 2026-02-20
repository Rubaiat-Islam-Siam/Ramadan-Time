"use client";

import { useState } from "react";
import {
  getSchedule,
  getTodayRoza,
  translations,
  divisions,
  getRamadanPhase,
  type Division,
  type Lang,
} from "./data/ramadanData";
import Navbar from "./components/Navbar";
import CountdownTimer from "./components/CountdownTimer";
import DivisionSelector from "./components/DivisionSelector";
import ScheduleTable from "./components/ScheduleTable";
import DuasSection from "./components/DuasSection";
import PrayerTracker from "./components/PrayerTracker";

export default function Home() {
  const [lang, setLang] = useState<Lang>("bn");
  const [selectedDivision, setSelectedDivision] = useState<Division>("dhaka");

  const t = translations[lang];
  const schedule = getSchedule(selectedDivision);
  const todayRoza = getTodayRoza();
  const todaySchedule = schedule.find((d) => d.day === todayRoza);
  const divInfo = divisions.find((d) => d.id === selectedDivision)!;

  // Bangla number helper
  const toBn = (n: number): string => {
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(n)
      .split("")
      .map((c) => bnDigits[parseInt(c)] ?? c)
      .join("");
  };

  const formatTime12 = (time24: string): string => {
    const [h, m] = time24.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    const timeStr = `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
    if (lang === "bn") {
      const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
      return timeStr.replace(/[0-9]/g, (d) => bnDigits[parseInt(d)]);
    }
    return timeStr;
  };

  return (
    <div className="min-h-screen crescent-bg">
      <Navbar lang={lang} onLangChange={setLang} />

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* ─── Hero Header ─────────────────────────── */}
        <section className="text-center py-8 animate-fade-in-up">
          <div className="text-6xl mb-4 animate-float">🌙</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gold-400 mb-2">
            {t.title}
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">{t.subtitle}</p>
        </section>

        {/* ─── Division Selector ───────────────────── */}
        <section id="times" className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <h2 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
            📍 {t.selectDivision}
          </h2>
          <DivisionSelector
            selected={selectedDivision}
            onSelect={setSelectedDivision}
            lang={lang}
          />
        </section>

        {/* ─── Today's Card ────────────────────────── */}
        {todaySchedule && (
          <section className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            <div className="glass-card rounded-2xl p-6 sm:p-8 animate-pulse-glow">
              {/* Division & Roza info */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 bg-gold-500/15 text-gold-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
                  {lang === "bn" ? divInfo.nameBn : divInfo.nameEn}
                </div>
                <div className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-1">
                  {t[getRamadanPhase(todayRoza)]}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {t.roza} #{lang === "bn" ? toBn(todayRoza) : todayRoza}
                </h2>
                <p className="text-slate-400 text-sm mt-1">{t.today}</p>
              </div>

              {/* Sehri / Iftar times */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="text-center p-4 rounded-xl bg-emerald-400/5 border border-emerald-400/10">
                  <p className="text-xs text-emerald-400/70 uppercase tracking-wider mb-1">
                    🌙 {t.sehriEnds}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-emerald-400 font-mono">
                    {formatTime12(todaySchedule.sehri)}
                  </p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gold-400/5 border border-gold-400/10">
                  <p className="text-xs text-gold-400/70 uppercase tracking-wider mb-1">
                    🌅 {t.iftarBegins}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-gold-400 font-mono">
                    {formatTime12(todaySchedule.iftar)}
                  </p>
                </div>
              </div>

              {/* Countdown */}
              <CountdownTimer
                sehriTime={todaySchedule.sehri}
                iftarTime={todaySchedule.iftar}
                lang={lang}
                rozaNumber={todayRoza}
              />
            </div>
          </section>
        )}

        {/* Before Ramadan / After Ramadan message */}
        {!todaySchedule && (
          <section className="text-center py-12 animate-fade-in-up">
            <div className="glass-card rounded-2xl p-8 inline-block">
              <p className="text-2xl text-gold-400">☪️</p>
              <p className="text-lg text-slate-300 mt-3">{t.ramadanMubarak}</p>
              <p className="text-sm text-slate-500 mt-1">
                {todayRoza === 0 ? t.ramadanNotStarted : t.ramadanEnded}
              </p>
            </div>
          </section>
        )}

        {/* ─── Duas Section ────────────────────────── */}
        <section id="duas">
          <h2 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
            🤲 {t.duas}
          </h2>
          <DuasSection lang={lang} />
        </section>

        {/* ─── Prayer Tracker ─────────────────────── */}
        <section id="prayers">
          <PrayerTracker lang={lang} rozaNumber={todayRoza || 1} />
        </section>

        {/* ─── Full Schedule Table ─────────────────── */}
        <section id="schedule">
          <h2 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
            📋 {t.fullSchedule} — {lang === "bn" ? divInfo.nameBn : divInfo.nameEn}
          </h2>
          <ScheduleTable
            schedule={schedule}
            todayRoza={todayRoza}
            lang={lang}
          />
        </section>

        {/* ─── Footer ─────────────────────────────── */}
        <footer className="text-center py-8 border-t border-white/5">
          <p className="text-sm text-slate-500">
            ☪️ {t.ramadanMubarak} • {lang === "bn" ? "রমজান ১৪৪৭ হিজরী" : "Ramadan 1447 AH"}
          </p>
        </footer>
      </main>
    </div>
  );
}
