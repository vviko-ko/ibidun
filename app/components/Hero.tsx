'use client';
import Link from 'next/link';

export default function Hero() {
    return (
        <section id="hero">
            <div className="hero-bg"></div>
            <div className="hero-texture"></div>
            <div className="hero-glow"></div>

            {/* Abstract silhouette */}
            <svg className="hero-shape" viewBox="0 0 320 520" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M160 20 C200 20 240 60 240 120 C240 180 210 200 200 240 C190 280 220 300 220 360 C220 440 190 500 160 500 C130 500 100 440 100 360 C100 300 130 280 120 240 C110 200 80 180 80 120 C80 60 120 20 160 20Z" stroke="#C9963A" strokeWidth="1" fill="rgba(201,150,58,0.03)" />
                <path d="M160 60 C185 60 210 85 210 120 C210 165 190 185 182 215" stroke="#E8C97A" strokeWidth="0.5" />
                {/* crochet detail lines */}
                <path d="M130 300 Q160 290 190 300 Q160 310 130 300Z" stroke="#C9963A" strokeWidth="0.5" fill="none" opacity="0.5" />
                <path d="M125 320 Q160 308 195 320 Q160 332 125 320Z" stroke="#C9963A" strokeWidth="0.5" fill="none" opacity="0.4" />
                <path d="M120 340 Q160 326 200 340 Q160 354 120 340Z" stroke="#C9963A" strokeWidth="0.5" fill="none" opacity="0.3" />
            </svg>

            <div className="hero-content">
                <p className="hero-eyebrow">New Collection — 2025</p>
                <h1 className="hero-title">
                    Elevated<br />
                    <em>Elegance</em>
                </h1>
                <p className="hero-sub">Where Nigerian craft meets contemporary luxury. Sewn with precision. Made with hands. Worn with pride.</p>
                <div className="hero-ctas">
                    <Link href="#split" className="btn-primary">Explore Collection</Link>
                    <Link href="#story" className="btn-ghost">Our Story</Link>
                </div>
            </div>

            <div className="hero-scroll">
                <div className="scroll-line"></div>
                <span>Scroll</span>
            </div>
            <div className="hero-bar"></div>
        </section>
    );
}
