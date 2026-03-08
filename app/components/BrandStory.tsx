'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function BrandStory() {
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
        <section id="story" ref={sectionRef}>
            <div className="story-visual fade-in">
                <div className="story-frame">
                    <div className="story-frame-inner">
                        <div className="story-monogram">Ì</div>
                    </div>
                </div>
                <div className="story-accent">
                    <span>Made<br />in<br />Lagos</span>
                </div>
            </div>

            <div className="story-content fade-in">
                <p className="section-label">Our Origin</p>
                <h2 className="story-title">Joy Has<br /><em>Come Home</em></h2>
                <p className="story-body">Ìbídùn was born in Lagos from a simple belief — that Nigerian hands create the most extraordinary things. We bridge the precision of tailoring and the soul of handcraft, giving both traditions the luxury platform they deserve.<br /><br />Every piece carries our heritage. Every stitch carries our name.</p>

                <div className="story-stats">
                    <div>
                        <span className="stat-num">3+</span>
                        <span className="stat-label">Years of Craft</span>
                    </div>
                    <div>
                        <span className="stat-num">200+</span>
                        <span className="stat-label">Pieces Made</span>
                    </div>
                    <div>
                        <span className="stat-num">12</span>
                        <span className="stat-label">Artisans</span>
                    </div>
                </div>

                <Link href="#story" className="btn-ghost">Read Our Story</Link>
            </div>
        </section>
    );
}
