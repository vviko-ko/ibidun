import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import SplitSection from './components/SplitSection';
import NewArrivals from './components/NewArrivals';
import BrandStory from './components/BrandStory';
import Instagram from './components/Instagram';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Loader />
      <CustomCursor />

      {/* Crochet Background */}
      <div className="crochet-bg">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="crochet-cell" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <ellipse cx="16" cy="9" rx="6" ry="8" fill="none" stroke="#C9963A" strokeWidth="0.7" opacity="0.6" />
              <ellipse cx="16" cy="23" rx="8" ry="6" fill="none" stroke="#E8C97A" strokeWidth="0.6" opacity="0.4" />
              <line x1="16" y1="15" x2="16" y2="18" stroke="#C9963A" strokeWidth="0.7" opacity="0.5" />
              <circle cx="16" cy="16" r="12" fill="none" stroke="#F2EDE4" strokeWidth="0.3" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#crochet-cell)" />
        </svg>
      </div>

      <div className="ibidun-page active" id="page-home">
        <Navbar />
        <Hero />
        <Marquee />
        <SplitSection />
        <NewArrivals />
        <BrandStory />
        <Instagram />
        <Footer />
      </div>
    </>
  );
}
