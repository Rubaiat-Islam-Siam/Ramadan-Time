"use client";

import { divisions, type Division, type Lang } from "../data/ramadanData";

interface DivisionSelectorProps {
    selected: Division;
    onSelect: (d: Division) => void;
    lang: Lang;
}

export default function DivisionSelector({ selected, onSelect, lang }: DivisionSelectorProps) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {divisions.map((div) => {
                const isActive = div.id === selected;
                return (
                    <button
                        key={div.id}
                        onClick={() => onSelect(div.id)}
                        className={`
              relative rounded-xl px-4 py-3 text-center transition-all duration-300 cursor-pointer
              ${isActive
                                ? "bg-gradient-to-br from-gold-500/20 to-emerald-500/10 border-gold-400/50 shadow-lg shadow-gold-500/10 scale-[1.03]"
                                : "glass-card hover:border-gold-400/30 hover:scale-[1.02]"
                            }
              border
            `}
                        style={{
                            borderColor: isActive ? "rgba(246,196,69,0.5)" : "rgba(246,196,69,0.1)",
                        }}
                    >
                        <span
                            className={`text-sm font-semibold block ${isActive ? "text-gold-400" : "text-slate-300"}`}
                        >
                            {lang === "bn" ? div.nameBn : div.nameEn}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
