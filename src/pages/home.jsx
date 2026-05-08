import React, { useEffect, useRef, useState } from 'react';
import './home.css';


import i9 from '../assets/img19.png';

import d1 from '../assets/d1.png';
import d2 from '../assets/d2.png';
import d3 from '../assets/d3.png';

import w1 from '../assets/w1.png';
import w2 from '../assets/w2.png';
import w3 from '../assets/w3.png';

import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';
import p3 from '../assets/p3.png';
import p4 from '../assets/p4.png';
import p5 from '../assets/p5.png';
import p6 from '../assets/p6.png';
import p7 from '../assets/p7.png';
import p8 from '../assets/p8.png';

import g1 from '../assets/g1.png';
import g2 from '../assets/g2.png';
import g3 from '../assets/g3.png';
import g4 from '../assets/g4.png';
import g5 from '../assets/g5.png';
import g6 from '../assets/g6.png';
import g7 from '../assets/g7.png';
import g8 from '../assets/g8.png';

import Nav from '../components/layout/nav';
import Arrowbt from '../components/common/arrowbt';
import Designers from '../components/common/designers';
import Wte from '../components/common/wte';
import Footer from '../components/layout/Footer';
const images = [g1, g2, g3, g4, g5, g6, g7, g8, i9];

const galleryImages  = [p1, p2, p3, p4, p5, p6, p7, p8];
const galleryLabels  = ['Opening Night', 'SS25 Collection', 'Backstage', 'Front Row', 'Runway', 'After Party', 'Couture', 'Editorial'];
const galleryAspects = ['tall', 'wide', 'square', 'square', 'tall', 'wide', 'square', 'square'];

const scheduleEvents = [
  { date: 'OCT 12', day: 'Sunday',    time: '18:00', title: 'Opening Ceremony',  designer: 'Ahmed Hamdy',        venue: 'Cairo Opera House',      type: 'RUNWAY'   },
  { date: 'OCT 13', day: 'Monday',    time: '19:30', title: 'Desert Couture',     designer: 'Maison Farah Wali',  venue: 'The Grand Nile Tower',   type: 'COUTURE'  },
  { date: 'OCT 14', day: 'Tuesday',   time: '20:00', title: 'Heritage & Threads', designer: 'Salma Khalil',       venue: 'Museum of Egyptian Art', type: 'SHOWCASE' },
  { date: 'OCT 15', day: 'Wednesday', time: '17:00', title: 'New Voices',         designer: 'Emerging Designers', venue: 'D-CAF Warehouse',        type: 'EMERGING' },
  { date: 'OCT 16', day: 'Thursday',  time: '21:00', title: 'Closing Gala',       designer: 'All Designers',      venue: 'Cairo Citadel',          type: 'GALA'     },
];

const sponsors = [
  'VOGUE ARABIA', 'CARTIER', 'EL GOUNA FILM', 'BANQUE MISR',
  'NESPRESSO', 'CAIRO FESTIVAL', 'ALDAR', 'EMAAR',
];

const pressQuotes = [
  { text: 'Cairo has firmly established itself as one of the most exciting fashion capitals in the world. The energy is unlike anything we have ever witnessed.', author: 'Vogue Arabia', role: 'November 2024' },
  { text: 'A stunning convergence of ancient civilisation and cutting-edge design. The designers are rewriting what contemporary fashion means in the Arab world.', author: "Harper's Bazaar", role: 'October 2024' },
  { text: 'From the opening ceremony to the closing gala beneath the Citadel, every moment felt like a masterclass in cultural storytelling through cloth.', author: 'Wallpaper*', role: 'October 2024' },
  { text: 'If you are not watching what is emerging from Cairo right now, you are missing the most important fashion movement of this decade.', author: 'Business of Fashion', role: 'September 2024' },
];

const venues = [
  { name: 'Cairo Opera House',      district: 'Zamalek, Cairo',     role: 'Opening & Closing Ceremony' },
  { name: 'The Grand Nile Tower',   district: 'Garden City, Cairo', role: 'Main Runway Shows'           },
  { name: 'Museum of Egyptian Art', district: 'Downtown Cairo',     role: 'Heritage Showcase'           },
  { name: 'Cairo Citadel',          district: 'Islamic Cairo',      role: 'Closing Gala'                },
];

const designers = [
  { img: d1, name: 'Ahmed Hamdy'        },
  { img: d2, name: 'Maison Farah Wali'  },
  { img: d3, name: 'Salma Khalil'       },
];

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('revealed'); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

function useRevealMany(count, threshold = 0.1) {
  const refs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
    }, { threshold });
    refs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, [count, threshold]);
  return refs;
}

const Home = () => {
  const [showPopup, setShowPopup] = useState(true);
  const cardsRef         = useRef([]);
  const s2Ref            = useRef(null);
  const designersRef     = useRef(null);
  const designersCardsRef = useRef([]);
  const s4Ref            = useRef(null);
  const s5Ref            = useRef(null);
  const galleryHeaderRef  = useReveal(0.1);
  const galleryItemRefs   = useRevealMany(galleryImages.length, 0.08);
  const schedHeaderRef    = useReveal(0.1);
  const schedLineRef      = useReveal(0.05);
  const schedItemRefs     = useRevealMany(scheduleEvents.length, 0.08);
  const sponsorHeaderRef  = useReveal(0.1);
  const pressRef          = useReveal(0.15);
  const venueHeaderRef    = useReveal(0.1);
  const venueMapRef       = useReveal(0.1);
  const venueItemRefs     = useRevealMany(venues.length, 0.08);
  const [pressIdx,  setPressIdx]  = useState(0);
  const [pressAnim, setPressAnim] = useState('enter');

  const advancePress = (dir) => {
    setPressAnim(dir > 0 ? 'exit-left' : 'exit-right');
    setTimeout(() => {
      setPressIdx(p => (p + dir + pressQuotes.length) % pressQuotes.length);
      setPressAnim('enter');
    }, 380);
  };

  useEffect(() => {
    const id = setInterval(() => advancePress(1), 6000);
    return () => clearInterval(id);
  }, [pressIdx]);
  useEffect(() => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((el, i) => {
      const total = cards.length;
      el.style.setProperty('--x', `${(i - total / 2) * 110}px`);
      el.style.setProperty('--y', `${(i % 2 === 0 ? -1 : 1) * 90}px`);
      el.style.setProperty('--r', `${(i - total / 2) * 12}deg`);
    });

    const handleScroll = () => {
      const scrollY  = window.scrollY;
      const progress = Math.min(scrollY / 700, 1);

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const cols = 3, spacing = 340;
        const row  = Math.floor(i / cols), col = i % cols;
        const gridX = (col - 1) * spacing, gridY = row * spacing * 1.1;
        const startX = parseFloat(card.style.getPropertyValue('--x'));
        const startY = parseFloat(card.style.getPropertyValue('--y'));
        const startR = parseFloat(card.style.getPropertyValue('--r'));
        const x = startX + (gridX - startX) * progress;
        const y = startY + (gridY - startY) * progress;
        card.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${startR * (1 - progress)}deg) scale(${1 - progress * 0.15})`;
      });

      if (s2Ref.current) {
        const s2p = Math.min(Math.max((scrollY - 300) / 500, 0), 1);
        s2Ref.current.style.opacity   = s2p;
        s2Ref.current.style.transform = `translateY(${(1 - s2p) * 80}px) scale(${0.95 + s2p * 0.05})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const titleObs = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('show'); }, { threshold: 0.4 });
    if (designersRef.current) titleObs.observe(designersRef.current);

    const cardsObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
    }, { threshold: 0.3 });
    designersCardsRef.current.forEach(el => el && cardsObs.observe(el));

    const s4Obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('show'); }, { threshold: 0.2 });
    if (s4Ref.current) s4Obs.observe(s4Ref.current);

    const s5Obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('show'); }, { threshold: 0.25 });
    if (s5Ref.current) s5Obs.observe(s5Ref.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      titleObs.disconnect(); cardsObs.disconnect(); s4Obs.disconnect(); s5Obs.disconnect();
    };
  }, []);

  return (
    <>
      <Nav />
      {showPopup && (
    <div className="popupOverlay">
      <div className="popup">
        
        <button
          className="closePopup"
          onClick={() => setShowPopup(false)}
        >
          ×
        </button>

        <h2 className="popupTitle">Egypt Fashion Week</h2>

        <p className="popupText">
          Get exclusive access to runway shows, backstage content,
          and designer announcements.
        </p>

        <button
          className="popupBtn"
          onClick={() => setShowPopup(false)}
        >
          ENTER EXPERIENCE
        </button>

      </div>
    </div>
  )}
      <div className="page">

        <div className="stage">
          <div className="title" />
          {images.map((img, i) => (
            <img key={i} src={img} className="card" alt=""
              ref={el => (cardsRef.current[i] = el)} />
          ))}
        </div>
        <section className="s2">
          <div className="s2div" ref={s2Ref}>
            <h6 className="vision">Where Vision Meets Tradition</h6>
            <p className="p1">
              Experience the convergence of contemporary design and cultural heritage.
              Egypt Fashion Week showcases the finest emerging and established designers.
            </p>
            <Arrowbt arrr="EXPLORE COLLECTION" />
          </div>
        </section>

        <section className="s3">
          <div className="designersOverlay">
            {designers.map((d, i) => (
              <div key={i} className="designerItem"
                ref={el => (designersCardsRef.current[i] = el)}>
                <Designers dphoto={d.img} dtext={d.name} />
              </div>
            ))}
          </div>
          <h6 className="designers" ref={designersRef}>Featured Designers</h6>
          <Arrowbt arrr="VIEW ALL" />
        </section>

        <section className="s4" ref={s4Ref}>
          <div className="s4div">
            <h5 className="eaa">Exclusive Access Awaits</h5>
            <p className="pe">
              Subscribe to receive early access to tickets, designer announcements, and exclusive backstage content.
            </p>
            <div className="emaildiv">
              <div className="email">Enter your email</div>
              <button className="ebt">SUBSCRIBE</button>
            </div>
          </div>
        </section>

        <section className="s5" ref={s5Ref}>
          <div className="s5div">
            <div className="tiledd">
              <h2>Experience</h2>
              <h4>What to Expect</h4>
            </div>
            <div className="whattoex">
              <Wte wte={w1} wtet="World-Class Shows"  wtep="Experience runway presentations that rival fashion capitals worldwide with professional production and staging." />
              <Wte wte={w2} wtet="Exclusive Access"   wtep="Get behind-the-scenes access to designers, collections, and fashion week moments." />
              <Wte wte={w3} wtet="Cultural Fusion"    wtep="Where modern design meets Egyptian heritage in a unique global showcase." />
            </div>
          </div>
        </section>

  
        <section className="s7">
          <div className="s7-inner">
            <div className="sec-header" ref={galleryHeaderRef}>
              <h2>Gallery</h2>
              <h4>Visual Highlights</h4>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((img, i) => (
                <div key={i}
                  className={`gallery-item gallery-${galleryAspects[i]}`}
                  ref={el => (galleryItemRefs.current[i] = el)}
                  style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="gallery-wrap">
                    <img src={img} alt={galleryLabels[i]} className="gallery-img" />
                    <div className="gallery-overlay">
                      <span className="gallery-label">{galleryLabels[i]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="s8">
          <div className="s8-inner">
            <div className="sec-header" ref={schedHeaderRef}>
              <h2>Programme</h2>
              <h4>Event Schedule</h4>
            </div>
            <div className="sch-timeline">
              <div className="sch-line" ref={schedLineRef} />
              {scheduleEvents.map((ev, i) => (
                <div key={i}
                  className={`sch-item ${i % 2 === 0 ? 'sch-left' : 'sch-right'}`}
                  ref={el => (schedItemRefs.current[i] = el)}
                  style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="sch-dot" />
                  <div className="sch-card">
                    <div className="sch-meta">
                      <span className="sch-type">{ev.type}</span>
                      <span className="sch-time">{ev.time}</span>
                    </div>
                    <div className="sch-date">{ev.date} · {ev.day}</div>
                    <p className="sch-title">{ev.title}</p>
                    <div className="sch-info">
                      <span>{ev.designer}</span>
                      <span className="sch-sep">·</span>
                      <span>{ev.venue}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="s9">
          <div className="sec-header sp-header" ref={sponsorHeaderRef}>
            <h2>Partners</h2>
            <h4>Our Sponsors</h4>
          </div>
          <div className="sp-wrap">
            <div className="sp-fade-l" /><div className="sp-fade-r" />
            <div className="sp-track">
              {[...sponsors, ...sponsors].map((s, i) => (
                <div key={i} className="sp-logo"><span>{s}</span></div>
              ))}
            </div>
          </div>
          <div className="sp-wrap">
            <div className="sp-fade-l" /><div className="sp-fade-r" />
            <div className="sp-track sp-track-r">
              {[...sponsors, ...sponsors].map((s, i) => (
                <div key={i} className="sp-logo"><span>{s}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="s10" ref={pressRef}>
          <div className="s10-inner">
            <div className="sec-header">
              <h2>Press</h2>
              <h4>What They Said</h4>
            </div>
            <div className="press-stage">
              <div className={`press-card ${pressAnim}`}>
                <div className="press-qmark">&ldquo;</div>
                <p className="press-text">{pressQuotes[pressIdx].text}</p>
                <div className="press-byline">
                  <span className="press-author">{pressQuotes[pressIdx].author}</span>
                  <span className="press-role">{pressQuotes[pressIdx].role}</span>
                </div>
              </div>
            </div>
            <div className="press-controls">
              <button className="press-btn" onClick={() => advancePress(-1)} aria-label="Prev">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <div className="press-dots">
                {pressQuotes.map((_, i) => (
                  <button key={i}
                    className={`press-dot${i === pressIdx ? ' active' : ''}`}
                    onClick={() => { setPressAnim('exit-left'); setTimeout(() => { setPressIdx(i); setPressAnim('enter'); }, 380); }}
                  />
                ))}
              </div>
              <button className="press-btn" onClick={() => advancePress(1)} aria-label="Next">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
        </section>

        <section className="s11">
          <div className="s11-inner">
            <div className="sec-header" ref={venueHeaderRef}>
              <h2>Location</h2>
              <h4>Venues &amp; Spaces</h4>
            </div>
            <div className="venue-split">
              <div className="venue-map" ref={venueMapRef}>
                <div className="venue-map-bg">
                  <div className="venue-city-bg">CAIRO</div>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={`h${i}`} className="map-line map-h" style={{ top: `${16 * (i + 1)}%` }} />
                  ))}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={`v${i}`} className="map-line map-v" style={{ left: `${16 * (i + 1)}%` }} />
                  ))}
                  {[
                    { top: '28%', left: '44%', label: 'Opera House'   },
                    { top: '50%', left: '36%', label: 'Grand Nile'    },
                    { top: '42%', left: '62%', label: 'EG Art Museum' },
                    { top: '68%', left: '70%', label: 'Citadel'       },
                  ].map((pin, i) => (
                    <div key={i} className="map-pin" style={{ top: pin.top, left: pin.left }}>
                      <div className="map-pin-dot" />
                      <div className="map-pin-pulse" />
                      <span className="map-pin-label">{pin.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="venue-list">
                {venues.map((v, i) => (
                  <div key={i} className="venue-item"
                    ref={el => (venueItemRefs.current[i] = el)}
                    style={{ transitionDelay: `${i * 0.1}s` }}>
                    <span className="venue-num">0{i + 1}</span>
                    <div className="venue-info">
                      <p className="venue-name">{v.name}</p>
                      <span className="venue-district">{v.district}</span>
                      <span className="venue-role-text">{v.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>

      <Footer />
    </>
  );
};

export default Home;