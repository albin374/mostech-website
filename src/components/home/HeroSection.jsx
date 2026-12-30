import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Calendar, Users, FileText } from 'lucide-react';
import './HeroSection.css';

const videos = [
  "/banner1watermark.mp4",
  "/banner2watermark.mp4",
  "/banner2 final (online-video-cutter.com).mp4"
];

// New Year banner slide (desktop: public/web_banner.webp, mobile: public/web_banner_mobile.webp)
const newYearImage = "/web_banner.webp";
const newYearMobileImage = "/web_banner_mobile.webp";
const newYearSeconds = 6;

const statsData = [
  { icon: Globe, value: '25+', label: 'Countries Served' },
  { icon: Calendar, value: '8+', label: 'Years of Industry Experience' },
  { icon: Users, value: '1,000+', label: 'Clients Served' },
  { icon: FileText, value: '10,000+', label: 'Projects Completed' }
];

const HeroSection = () => {
  // Slide 0 = 2027 banner, slides 1-3 = videos
  const [activeSlide, setActiveSlide] = useState(0);
  const isNewYear = activeSlide === 0;
  const activeVideo = activeSlide - 1;
  const videoRefs = [useRef(null), useRef(null), useRef(null)];
  const statsRef = useRef(null);

  useEffect(() => {
    if (isNewYear) {
      const timer = setTimeout(() => setActiveSlide(1), newYearSeconds * 1000);
      return () => clearTimeout(timer);
    }
    const video = videoRefs[activeVideo].current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(e => console.log("Video auto-play prevented:", e));
    }
  }, [activeSlide]);

  useEffect(() => {
    const scrollInterval = setInterval(() => {
      if (statsRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = statsRef.current;
        if (scrollWidth > clientWidth) {
          const singleSetWidth = scrollWidth / 3;
          // When scrolled deep into the duplicated sets, silently jump back to the first set
          if (scrollLeft >= singleSetWidth * 1.5) {
            statsRef.current.scrollLeft = scrollLeft - singleSetWidth;
          }
          // Then smoothly scroll to the next card
          statsRef.current.scrollBy({ left: 160, behavior: 'smooth' });
        }
      }
    }, 2500);
    return () => clearInterval(scrollInterval);
  }, []);

  const handleVideoEnd = () => {
    setActiveSlide(prev => (prev + 1) % (videos.length + 1));
  };

  return (
    <section className="hero-section">
      {/* Background Videos */}
      <div className="hero-bg-video-wrapper" style={{ position: 'relative', width: '100%', height: '85vh', minHeight: '600px', overflow: 'hidden', backgroundColor: '#030816' }}>
        {videos.map((src, index) => (
          <video
            key={index}
            ref={videoRefs[index]}
            src={src}
            muted
            playsInline
            preload="auto"
            onEnded={index === activeVideo ? handleVideoEnd : undefined}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: activeVideo === index ? 1 : 0,
              zIndex: activeVideo === index ? 2 : 1,
              pointerEvents: 'none'
            }}
          />
        ))}

        {/* 2027 New Year slide - comes in from the right */}
        <div className={`hero-newyear ${isNewYear ? 'is-active' : ''}`}>
          <picture>
            <source media="(max-width: 900px)" srcSet={newYearMobileImage} />
            <img src={newYearImage} alt="Happy New Year 2027" />
          </picture>
        </div>
        <style>{`
          .hero-newyear {
            position: absolute; inset: 0; z-index: 3;
            display: flex; align-items: center; justify-content: flex-end;
            background: linear-gradient(180deg, #002ea8 0%, #0041cf 58%, #0039c4 100%);
            opacity: 0; transform: translateX(100%); pointer-events: none;
            transition: opacity 0.5s ease, transform 0s linear 0.5s;
          }
          .hero-newyear.is-active {
            opacity: 1; transform: translateX(0);
            transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
          }
          .hero-newyear picture {
            display: flex; justify-content: flex-end; width: 100%;
          }
          .hero-newyear img {
            width: 54%; height: auto;
            -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%), linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent);
            -webkit-mask-composite: source-in;
            mask-image: linear-gradient(90deg, transparent, #000 7%), linear-gradient(180deg, transparent, #000 12%, #000 88%, transparent);
            mask-composite: intersect;
          }
          @media (max-width: 900px) {
            .hero-newyear { align-items: flex-end; padding-bottom: 0; }
            .hero-newyear picture { width: 100%; height: 100%; }
            .hero-newyear img {
              width: 100%; height: 100%; object-fit: cover; object-position: center bottom;
              -webkit-mask-image: none; mask-image: none;
            }
          }
        `}</style>

        {/* Blue Shade Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(2, 12, 76, 0.4)',
          zIndex: 5,
          opacity: isNewYear ? 0 : 1,
          pointerEvents: 'none'
        }}></div>
      </div>

      {/* Text Content Overlay */}
      <div className="hero-content">
        <div className="container hero-content-grid">
          {/* Left Side: Text */}
          <div className="hero-text-box">
            <h1 className="hero-main-title">
              <span style={{ display: 'block', color: '#ffffff' }}>Smart Solutions</span>
              <span style={{ display: 'block', color: '#ffffff' }}>Smarter Business.</span>
              <span style={{ display: 'block', color: '#ffffff' }}>Stronger Tomorrow.</span>
            </h1>
            <p className="hero-subtitle">
              We deliver cutting-edge AI, software, and digital{' '}<br />
              solutions designed to automate, optimize, and{' '}<br />
              accelerate your business growth.
            </p>
            <div className="hero-buttons">
              <a href="#services" className="hero-btn hero-btn-primary">
                Explore Solutions <ArrowRight size={18} />
              </a>
              <Link to="/contact" className="hero-btn hero-btn-secondary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Side: Stats Cards */}
          <div
            className="hero-stats-grid"
            ref={statsRef}
            style={{ visibility: isNewYear ? 'hidden' : 'visible' }}
          >
            {[...statsData, ...statsData, ...statsData].map((stat, index) => (
              <div className="hero-stat-card" key={index}>
                <div className="hero-stat-icon">
                  <stat.icon size={22} />
                </div>
                <div className="hero-stat-value">{stat.value}</div>
                <p>{stat.label}</p>
                <div className="hero-stat-line"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;