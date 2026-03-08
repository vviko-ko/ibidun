'use client';

import { useEffect, useState } from 'react';

export default function Loader() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // The CSS animation takes ~6.3s complete, we hide it after 6.5s to be safe
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 6500);

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div id="ibidun-loader">
            <div className="ld-crochet-bg">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                    <defs>
                        <pattern id="ld-cell" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                            <ellipse cx="14" cy="8" rx="5" ry="7" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.14" />
                            <ellipse cx="14" cy="20" rx="7" ry="5" fill="none" stroke="#E8C97A" strokeWidth="0.7" opacity="0.09" />
                            <line x1="14" y1="13" x2="14" y2="16" stroke="#C9963A" strokeWidth="0.8" opacity="0.1" />
                        </pattern>
                        <radialGradient id="ld-glow" cx="50%" cy="50%" r="55%">
                            <stop offset="0%" stopColor="#5C2B58" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#1A0A18" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <rect width="100%" height="100%" fill="#2A0F27" />
                    <rect width="100%" height="100%" fill="url(#ld-glow)" />
                    <rect width="100%" height="100%" fill="url(#ld-cell)" />
                </svg>
            </div>
            <div className="ld-tools">
                <div className="ld-hook">
                    <div className="ld-hook-handle"></div>
                    <div className="ld-hook-shaft"></div>
                    <div className="ld-hook-head"><div className="ld-hook-tip"></div></div>
                </div>
                <div className="ld-needle">
                    <div className="ld-needle-tip"></div>
                    <div className="ld-needle-shaft"></div>
                    <div className="ld-needle-handle"></div>
                    <div className="ld-needle-ball"></div>
                </div>
                <svg className="ld-yarn" viewBox="0 0 80 30" fill="none">
                    <path d="M5 25 Q20 2 40 8 Q60 14 75 20" stroke="#C9963A" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="120" strokeDashoffset="120">
                        <animate attributeName="stroke-dashoffset" from="120" to="0" dur="0.8s" begin="2s" fill="freeze" />
                    </path>
                    <circle cx="75" cy="20" r="3.5" fill="none" stroke="#E8C97A" strokeWidth="1.5" opacity="0">
                        <animate attributeName="opacity" from="0" to="1" dur="0.3s" begin="2.7s" fill="freeze" />
                    </circle>
                </svg>
            </div>
            <div className="ld-brand">
                <div className="ld-title" aria-label="Ìbídùn">
                    <span>Ì</span><span>b</span><span>í</span><span>d</span><span>ù</span><span>n</span>
                </div>
                <div className="ld-divider"></div>
                <div className="ld-tagline">Sewn &amp; Handmade &nbsp;·&nbsp; Lagos, Nigeria</div>
            </div>
            <div className="ld-progress">
                <div className="ld-track">
                    <div className="ld-fill"></div>
                    <div className="ld-dot"></div><div className="ld-dot"></div>
                    <div className="ld-dot"></div><div className="ld-dot"></div>
                    <div className="ld-dot"></div>
                </div>
                <div className="ld-label">Weaving your experience…</div>
            </div>
        </div>
    );
}
