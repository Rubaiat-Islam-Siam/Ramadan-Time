"use client";

import { type Lang } from "../data/ramadanData";

interface NavbarProps {
    lang: Lang;
    onLangChange: (l: Lang) => void;
}

export default function Navbar({ lang, onLangChange }: NavbarProps) {
    const links = lang === "bn"
        ? [
            { href: "#times", label: "সময়সূচী" },
            { href: "#duas", label: "দোয়া" },
            { href: "#prayers", label: "নামাজ" },
            { href: "#schedule", label: "সম্পূর্ণ তালিকা" },
        ]
        : [
            { href: "#times", label: "Times" },
            { href: "#duas", label: "Duas" },
            { href: "#prayers", label: "Prayers" },
            { href: "#schedule", label: "Schedule" },
        ];

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-navy-950/80 border-b border-gold-400/10">
            <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 text-gold-400 font-bold text-lg">
                    <span className="text-2xl">☪️</span>
                    <span className="hidden sm:inline">
                        {lang === "bn" ? "রমজান ২০২৬" : "Ramadan 2026"}
                    </span>
                </a>

                {/* Nav links */}
                <div className="hidden sm:flex items-center gap-5">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-slate-300 hover:text-gold-400 transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Language toggle */}
                <div className="flex items-center gap-1 bg-navy-800/80 rounded-lg p-0.5 border border-white/10">
                    <button
                        onClick={() => onLangChange("en")}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${lang === "en"
                                ? "bg-gold-500/20 text-gold-400"
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                    >
                        EN
                    </button>
                    <button
                        onClick={() => onLangChange("bn")}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${lang === "bn"
                                ? "bg-gold-500/20 text-gold-400"
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                    >
                        বাং
                    </button>
                </div>
            </div>
        </nav>
    );
}
