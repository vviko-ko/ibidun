'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCurrency } from '../context/CurrencyContext';

export default function NewArrivals() {
    const sectionRef = useRef<HTMLElement>(null);
    const { formatPrice } = useCurrency();

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
                }
            });
        }, { threshold: 0.1 });

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    return (
        <section id="arrivals" ref={sectionRef}>
            <div className="arrivals-header fade-in">
                <div>
                    <p className="section-label">Just Landed</p>
                    <h2 className="arrivals-title">New Arrivals</h2>
                </div>
                <Link href="#arrivals" className="btn-ghost">View All</Link>
            </div>

            <div className="arrivals-grid">
                {/* Card 1 */}
                <div className="product-card fade-in">
                    <div className="product-img">
                        <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
                            <path d="M150 40 C180 40 220 80 220 140 C220 200 195 220 190 260 C185 300 200 340 200 380 L100 380 C100 340 115 300 110 260 C105 220 80 200 80 140 C80 80 120 40 150 40Z" stroke="#C9963A" strokeWidth="1.5" fill="rgba(201,150,58,0.05)" />
                            <line x1="110" y1="280" x2="190" y2="280" stroke="#C9963A" strokeWidth="0.8" opacity="0.6" />
                            <line x1="107" y1="295" x2="193" y2="295" stroke="#C9963A" strokeWidth="0.8" opacity="0.5" />
                            <line x1="104" y1="310" x2="196" y2="310" stroke="#C9963A" strokeWidth="0.8" opacity="0.4" />
                        </svg>
                        <div className="product-badge">New In</div>
                        <div className="product-hover">
                            <Link href="#arrivals" className="btn-primary" style={{ fontSize: '10px', padding: '12px 24px' }}>Quick View</Link>
                        </div>
                    </div>
                    <p className="product-type">Sewn · Ankara</p>
                    <h3 className="product-name">Ìyàwó Blazer Set</h3>
                    <p className="product-price"><span className="currency">{formatPrice(185000).symbol}</span><span>{formatPrice(185000).value}</span></p>
                </div>

                {/* Card 2 */}
                <div className="product-card fade-in">
                    <div className="product-img">
                        <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
                            <path d="M150 50 C170 50 190 70 190 100 L210 160 L240 160 L240 380 L60 380 L60 160 L90 160 L110 100 C110 70 130 50 150 50Z" stroke="#E8C97A" strokeWidth="1.5" fill="rgba(232,201,122,0.05)" />
                            <ellipse cx="150" cy="220" rx="20" ry="12" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.5" />
                            <ellipse cx="110" cy="240" rx="20" ry="12" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.4" />
                            <ellipse cx="190" cy="240" rx="20" ry="12" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.4" />
                            <ellipse cx="130" cy="265" rx="20" ry="12" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.35" />
                            <ellipse cx="170" cy="265" rx="20" ry="12" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.35" />
                            <ellipse cx="150" cy="290" rx="20" ry="12" fill="none" stroke="#C9963A" strokeWidth="0.8" opacity="0.3" />
                        </svg>
                        <div className="product-badge">Handmade</div>
                        <div className="product-hover">
                            <Link href="#arrivals" className="btn-primary" style={{ fontSize: '10px', padding: '12px 24px' }}>Quick View</Link>
                        </div>
                    </div>
                    <p className="product-type">Handmade · Crochet</p>
                    <h3 className="product-name">Àṣà Co-ord Set</h3>
                    <p className="product-price"><span className="currency">{formatPrice(95000).symbol}</span><span>{formatPrice(95000).value}</span></p>
                </div>

                {/* Card 3 */}
                <div className="product-card fade-in">
                    <div className="product-img">
                        <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
                            <path d="M80 60 L150 40 L220 60 L240 120 L200 120 L200 380 L100 380 L100 120 L60 120 Z" stroke="#C9963A" strokeWidth="1.5" fill="rgba(201,150,58,0.05)" />
                            <path d="M100 160 L200 160" stroke="#E8C97A" strokeWidth="0.8" opacity="0.6" />
                            <path d="M100 180 L200 180" stroke="#E8C97A" strokeWidth="0.8" opacity="0.5" />
                            <path d="M100 200 L200 200" stroke="#E8C97A" strokeWidth="0.8" opacity="0.4" />
                            <path d="M100 220 L200 220" stroke="#E8C97A" strokeWidth="0.8" opacity="0.35" />
                        </svg>
                        <div className="product-badge">Pre-order</div>
                        <div className="product-hover">
                            <Link href="#arrivals" className="btn-primary" style={{ fontSize: '10px', padding: '12px 24px' }}>Pre-order</Link>
                        </div>
                    </div>
                    <p className="product-type">Corporate · Sewn</p>
                    <h3 className="product-name">Ọláolú Power Suit</h3>
                    <p className="product-price"><span className="currency">{formatPrice(240000).symbol}</span><span>{formatPrice(240000).value}</span></p>
                </div>

                {/* Card 4 */}
                <div className="product-card fade-in">
                    <div className="product-img">
                        <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
                            <path d="M150 50 C175 50 200 75 200 110 C200 145 175 165 175 200 C175 240 190 280 185 330 C180 365 165 385 150 385 C135 385 120 365 115 330 C110 280 125 240 125 200 C125 165 100 145 100 110 C100 75 125 50 150 50Z" stroke="#E8C97A" strokeWidth="1.5" fill="rgba(232,201,122,0.04)" />
                            <path d="M130 220 Q140 210 150 220 Q160 230 170 220" stroke="#C9963A" strokeWidth="1" fill="none" opacity="0.6" />
                            <path d="M128 240 Q140 228 150 240 Q160 252 172 240" stroke="#C9963A" strokeWidth="1" fill="none" opacity="0.5" />
                            <path d="M126 260 Q140 246 150 260 Q160 274 174 260" stroke="#C9963A" strokeWidth="1" fill="none" opacity="0.4" />
                            <path d="M124 280 Q140 264 150 280 Q160 296 176 280" stroke="#C9963A" strokeWidth="1" fill="none" opacity="0.35" />
                        </svg>
                        <div className="product-badge">Handmade</div>
                        <div className="product-hover">
                            <Link href="#arrivals" className="btn-primary" style={{ fontSize: '10px', padding: '12px 24px' }}>Quick View</Link>
                        </div>
                    </div>
                    <p className="product-type">Handmade · Knit</p>
                    <h3 className="product-name">Ìmọ̀lẹ̀ Knit Dress</h3>
                    <p className="product-price"><span className="currency">{formatPrice(78000).symbol}</span><span>{formatPrice(78000).value}</span></p>
                </div>
            </div>
        </section>
    );
}
