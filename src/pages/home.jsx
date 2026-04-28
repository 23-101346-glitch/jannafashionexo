import React, { useEffect, useRef } from 'react';
import './home.css';

import i1 from '../assets/img1.png';
import i2 from '../assets/img2.png';
import i3 from '../assets/img3.png';
import i4 from '../assets/img4.png';
import i5 from '../assets/img19.png';
import i6 from '../assets/img4.png';
import i7 from '../assets/img4.png';
import i8 from '../assets/img9.png';
import i9 from '../assets/img19.png';

import d1 from '../assets/d1.png';
import d2 from '../assets/d2.png';
import d3 from '../assets/d3.png';

import w1 from '../assets/w1.png';
import w2 from '../assets/w2.png';
import w3 from '../assets/w3.png';

import Nav from '../components/layout/nav';
import Arrowbt from '../components/common/arrowbt';
import Designers from '../components/common/designers';
import Wte from '../components/common/wte';

const images = [i1, i2, i3, i4, i5, i6, i7, i8, i9];

const designers = [
  { img: d1, name: "Ahmed Hamdy" },
  { img: d2, name: "Maison Farah Wali" },
  { img: d3, name: "Salma Khalil" }
];

const Home = () => {
  const cardsRef = useRef([]);
  const s2Ref = useRef(null);
  const designersRef = useRef(null);
  const designersCardsRef = useRef([]);
  const s4Ref = useRef(null);
  const s5Ref = useRef(null);

  useEffect(() => {

    const cards = document.querySelectorAll('.card');

    cards.forEach((el, i) => {
      const total = cards.length;

      const angle = (i - total / 2) * 12;
      const offsetX = (i - total / 2) * 110;
      const offsetY = (i % 2 === 0 ? -1 : 1) * 90;

      el.style.setProperty('--x', `${offsetX}px`);
      el.style.setProperty('--y', `${offsetY}px`);
      el.style.setProperty('--r', `${angle}deg`);
    });

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / 700, 1);

      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        const cols = 3;
        const spacing = 340;

        const row = Math.floor(i / cols);
        const col = i % cols;

        const gridX = (col - 1) * spacing;
        const gridY = row * spacing * 1.1;

        const startX = parseFloat(card.style.getPropertyValue('--x'));
        const startY = parseFloat(card.style.getPropertyValue('--y'));
        const startR = parseFloat(card.style.getPropertyValue('--r'));

        const x = startX + (gridX - startX) * progress;
        const y = startY + (gridY - startY) * progress;

        card.style.transform = `
          translate(-50%, -50%)
          translate(${x}px, ${y}px)
          rotate(${startR * (1 - progress)}deg)
          scale(${1 - progress * 0.15})
        `;
      });

      if (s2Ref.current) {
        const revealStart = 300;

        const s2Progress = Math.min(
          Math.max((scrollY - revealStart) / 500, 0),
          1
        );

        s2Ref.current.style.opacity = s2Progress;
        s2Ref.current.style.transform = `
          translateY(${(1 - s2Progress) * 80}px)
          scale(${0.95 + s2Progress * 0.05})
        `;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const designersTitle = designersRef.current;

    const titleObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      },
      { threshold: 0.4 }
    );

    if (designersTitle) titleObserver.observe(designersTitle);

    const designerCards = designersCardsRef.current;

    const cardsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.3 });

    designerCards.forEach(el => el && cardsObserver.observe(el));

    const s4Observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      },
      { threshold: 0.2 }
    );

    if (s4Ref.current) s4Observer.observe(s4Ref.current);

    const s5Observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      },
      { threshold: 0.25 }
    );

    if (s5Ref.current) s5Observer.observe(s5Ref.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (designersTitle) titleObserver.disconnect();
      designerCards.forEach(el => el && cardsObserver.unobserve(el));
      if (s4Ref.current) s4Observer.unobserve(s4Ref.current);
      if (s5Ref.current) s5Observer.unobserve(s5Ref.current);
    };

  }, []);

  return (
    <>
      <Nav />

      <div className="page">

        <div className="stage">
          <div className="title"></div>

          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className="card"
              alt=""
              ref={(el) => (cardsRef.current[i] = el)}
            />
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
              <div
                key={i}
                className="designerItem"
                ref={(el) => (designersCardsRef.current[i] = el)}
              >
                <Designers dphoto={d.img} dtext={d.name} />
              </div>
            ))}

          </div>

          <h6 className="designers" ref={designersRef}>
            Featured Designers
          </h6>

          <Arrowbt arrr="VIEW ALL" />

        </section>

        <section className='s4' ref={s4Ref}>
          <div className='s4div'>
            <h5 className='eaa'>Exclusive Access Awaits</h5>
            <p className='pe'>
              Subscribe to receive early access to tickets, designer announcements, and exclusive backstage content.
            </p>
            <div className='emaildiv'>
              <div className='email'>Enter your email</div>
              <button className='ebt'>SUBSCRIBE</button>
            </div>
          </div>
        </section>

        <section className='s5' ref={s5Ref}>
          <div className='s5div'>
            <div className='tiledd'>
              <h2>Experience</h2>
              <h4>What to Expect</h4>
            </div>

            <div className='whattoex'>
              <Wte wte={w1} wtet='World-Class Shows' wtep='Experience runway presentations that rival fashion capitals worldwide with professional production and staging.'/>
              <Wte wte={w2} wtet='Exclusive Access' wtep='Get behind-the-scenes access to designers, collections, and fashion week moments.'/>
              <Wte wte={w3} wtet='Cultural Fusion' wtep='Where modern design meets Egyptian heritage in a unique global showcase.'/>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Home;