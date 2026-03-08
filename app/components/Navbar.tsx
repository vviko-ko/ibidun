'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCurrency } from '../context/CurrencyContext';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { currency, setCurrency } = useCurrency();
    const [size, setSize] = useState('UK');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
            <Link href="/" className="nav-logo">Ìbídùn</Link>

            <ul className="nav-links">
                <li><Link href="#arrivals">New In</Link></li>
                <li><Link href="#split">Sewn</Link></li>
                <li><Link href="#split">Handmade</Link></li>
                <li><Link href="#corporate">Corporate</Link></li>
                <li><Link href="#story">About</Link></li>
                <li><Link href="#instagram">Blog</Link></li>
            </ul>

            <div className="nav-utils">
                {/* Currency Switcher */}
                <div className="switcher" id="currencySwitcher">
                    <button className={currency === 'NGN' ? 'active' : ''} onClick={() => setCurrency('NGN')}>NGN</button>
                    <button className={currency === 'USD' ? 'active' : ''} onClick={() => setCurrency('USD')}>USD</button>
                    <button className={currency === 'GBP' ? 'active' : ''} onClick={() => setCurrency('GBP')}>GBP</button>
                </div>

                {/* Size Switcher */}
                <div className="switcher" id="sizeSwitcher">
                    <button className={size === 'UK' ? 'active' : ''} onClick={() => setSize('UK')}>UK</button>
                    <button className={size === 'US' ? 'active' : ''} onClick={() => setSize('US')}>US</button>
                    <button className={size === 'EU' ? 'active' : ''} onClick={() => setSize('EU')}>EU</button>
                </div>

                {/* Search */}
                <div className="nav-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="11" cy="11" r="7" /><path d="m21 21-4.35-4.35" />
                    </svg>
                </div>

                {/* Cart */}
                <div className="nav-icon cart-count">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    <div className="cart-badge">0</div>
                </div>
            </div>
        </nav>
    );
}
