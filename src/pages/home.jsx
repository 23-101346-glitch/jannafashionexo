import React, { useEffect, useRef } from 'react';
import './home.css';

import i1 from '../assets/img1.png';
import i2 from '../assets/img2.png';
import i3 from '../assets/img3.png';
import i4 from '../assets/img4.png';
import i5 from '../assets/img5.jpg';
import i6 from '../assets/img6.jpg';
import i7 from '../assets/img7.jpg';
import i8 from '../assets/img7.jpg';
import i9 from '../assets/img6.jpg';

import Nav from '../components/layout/nav';

const images = [i1, i2, i3, i4, i5, i6, i7, i8, i9];

const Home = () => {
  const cardsRef = useRef([]);
  const s2Ref = useRef(null);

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
      const cards = cardsRef.current;

      // 🃏 CARDS TRANSITION
      cards.forEach((card, i) => {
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

        card.style.opacity = 1;
      });

      // ✨ S2 REVEAL ON SCROLL
      const s2 = s2Ref.current;

      if (s2) {
        const revealStart = 300;
        const s2Progress = Math.min(
          Math.max((scrollY - revealStart) / 500, 0),
          1
        );

        s2.style.opacity = s2Progress;
        s2.style.transform = `
          translateY(${(1 - s2Progress) * 80}px)
          scale(${0.95 + s2Progress * 0.05})
        `;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
              Egypt Fashion Week showcases the finest emerging and established designers
              from across the MENA region.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;