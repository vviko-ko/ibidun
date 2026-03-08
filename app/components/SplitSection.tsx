'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function SplitSection() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
                }
            });
        }, { threshold: 0.2 });

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section id="split" ref={sectionRef}>
            <div className="split-side split-sewn fade-in">
                <div className="split-number">01</div>
                <span className="split-icon">✂️</span>
                <p className="split-tag">The Atelier</p>
                <h2 className="split-title">Sewn</h2>
                <p className="split-desc">Tailored Ankara suits, structured Aso-oke silhouettes, and precision-cut brocade pieces. Every seam tells a story of craft.</p>
                <Link href="#arrivals" className="split-cta">Explore Sewn</Link>
            </div>

            <div className="split-divider"></div>

            <div className="split-side split-handmade fade-in">
                <div className="split-number">02</div>
                <span className="split-icon">🧶</span>
                <p className="split-tag">The Studio</p>
                <h2 className="split-title">Handmade</h2>
                <p className="split-desc">Crochet co-ords, knitted sets, and woven accessories — each piece unique, each stitch intentional. Limited quantities, always.</p>
                <Link href="#arrivals" className="split-cta">Explore Handmade</Link>
            </div>
        </section>
    );
}
