import React, { useEffect } from 'react';
import './designerss.css';

import Nav from '../components/layout/nav';
import Designers from '../components/common/designers';
import Footer from '../components/layout/Footer';


import d1 from '../assets/d1.png';
import d2 from '../assets/d2.png';
import d3 from '../assets/d3.png';
import d4 from '../assets/d4.jpg';
import d5 from '../assets/d5.jpg';
import d6 from '../assets/d6.jpg';
import d7 from '../assets/d7.jpg';
import d8 from '../assets/d8.jpg';
import d9 from '../assets/d9.jpg';
import d10 from '../assets/d10.jpg';
import d11 from '../assets/d11.jpg';
import d12 from '../assets/d12.jpg';
import Arrowbt from '../components/common/arrowbt';

const Ourdesigners = () => {
  useEffect(() => {
    const sections = document.querySelectorAll('.dsection1');
    const cards = document.querySelectorAll('.designerItem');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach((el) => observer.observe(el));
    cards.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />

 
      <section className="dsection1 show">
        <div className="ddesigners1">
          <h4 className="h44">Our Designers</h4>
          <p className="desp">
            Meet the visionary designers showcasing at Egypt Fashion Week 2026.
            Each brings a unique perspective blending contemporary innovation
            with cultural heritage.
          </p>
        </div>
      </section>

      <section className="designers-section dsection1">
        <div className="designersgrid">

          <div className="designerItem">
            <Designers dphoto={d1} dtext="Ahmed Hamdy" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d2} dtext="Maison Farah Wali" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d3} dtext="Salma Khalil" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d11} dtext="MARIE LOUIS" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d4} dtext="CHRISTINE MASSARANY" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d5} dtext="CONCRETE" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d6} dtext="DANIELA ASHBA" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d7} dtext="EXXY" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d8} dtext="MAISON FARAH WALI" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d9} dtext="LOULOU ESSENTIALS" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d10} dtext="MANZA" />
          </div>

          <div className="designerItem">
            <Designers dphoto={d12} dtext="NURIA TELPIAN" />
          </div>

        </div>
        <Arrowbt 
        arrr='VIEW ALL'/>
      </section>

      <Footer />
    </>
  );
};

export default Ourdesigners;