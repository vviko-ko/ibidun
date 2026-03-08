'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCurrency } from '../context/CurrencyContext';

export default function Footer() {
    const { currency, setCurrency } = useCurrency();
    const [size, setSize] = useState('UK');

    return (
        <footer>
            <div className="footer-top">
                <div>
                    <Link href="/" className="footer-logo">Ìbídùn</Link>
                    <p className="footer-tagline">Sewn with precision. Made with hands. Rooted in Lagos. Worn by the world.</p>
                    <div className="footer-switchers">
                        <div className="switcher" id="footerCurrency">
                            <button className={currency === 'NGN' ? 'active' : ''} onClick={() => setCurrency('NGN')}>₦ NGN</button>
                            <button className={currency === 'USD' ? 'active' : ''} onClick={() => setCurrency('USD')}>$ USD</button>
                            <button className={currency === 'GBP' ? 'active' : ''} onClick={() => setCurrency('GBP')}>£ GBP</button>
                        </div>
                        <div className="switcher" id="footerSize">
                            <button className={size === 'UK' ? 'active' : ''} onClick={() => setSize('UK')}>UK</button>
                            <button className={size === 'US' ? 'active' : ''} onClick={() => setSize('US')}>US</button>
                            <button className={size === 'EU' ? 'active' : ''} onClick={() => setSize('EU')}>EU</button>
                        </div>
                    </div>
                </div>

                <div>
                    <p className="footer-col-title">Shop</p>
                    <ul className="footer-links">
                        <li><Link href="#arrivals">New In</Link></li>
                        <li><Link href="#split">Sewn</Link></li>
                        <li><Link href="#split">Handmade</Link></li>
                        <li><Link href="#split">Corporate Wears</Link></li>
                        <li><Link href="#arrivals">Pre-orders</Link></li>
                    </ul>
                </div>

                <div>
                    <p className="footer-col-title">Info</p>
                    <ul className="footer-links">
                        <li><Link href="#story">Our Story</Link></li>
                        <li><Link href="#story">Blog</Link></li>
                        <li><Link href="#story">Size Guide</Link></li>
                        <li><Link href="#story">Care Instructions</Link></li>
                        <li><Link href="#story">Fit Quiz</Link></li>
                    </ul>
                </div>

                <div>
                    <p className="footer-col-title">Contact</p>
                    <ul className="footer-links">
                        <li><a href="https://wa.me/2340000000000?text=Hi" target="_blank" rel="noreferrer">WhatsApp Us</a></li>
                        <li><Link href="#instagram">Instagram</Link></li>
                        <li><a href="mailto:hello@ibidun.com">hello@ibidun.com</a></li>
                        <li><Link href="#footer">Shipping Info</Link></li>
                        <li><Link href="#footer">Returns</Link></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p className="footer-copy">© 2025 Ìbídùn. All rights reserved.</p>
                <p className="footer-made">Made in Lagos with Love 🤎</p>
            </div>

            {/* Floating WhatsApp indicator */}
            <a href="https://wa.me/2340000000000" target="_blank" rel="noreferrer" className="wa-float">
                <svg viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0c-6.627 0-12 5.373-12 12 0 2.112.553 4.148 1.543 5.941l-1.543 4.606 4.887-1.231c1.696.861 3.564 1.314 5.513 1.314 6.627 0 12-5.373 12-12s-5.373-12-12-12zm0 21.603c-1.77 0-3.535-.45-5.111-1.304l-.367-.197-2.924.737.925-2.768-.225-.373c-.947-1.566-1.445-3.385-1.445-5.295 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10 0 5.514-4.486 10-10 10z" />
                </svg>
                <div className="wa-tooltip">Message us on WhatsApp</div>
            </a>
        </footer>
    );
}
