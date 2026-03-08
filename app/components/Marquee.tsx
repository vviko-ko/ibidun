'use client';

export default function Marquee() {
    const items = [
        "Sewn in Lagos",
        "Handmade with Love",
        "Ìbídùn — Joy Has Come",
        "Nigerian Luxury Fashion",
        "Ankara · Aso-oke · Crochet · Knit",
        "Bespoke Orders Welcome",
    ];

    return (
        <div className="marquee-wrap">
            <div className="marquee-track">
                {/* Render the items twice for seamless scrolling */}
                {items.map((item, index) => (
                    <span key={`first-${index}`}>
                        {item} <span className="dot">✦</span>
                    </span>
                ))}
                {items.map((item, index) => (
                    <span key={`second-${index}`}>
                        {item} <span className="dot">✦</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
