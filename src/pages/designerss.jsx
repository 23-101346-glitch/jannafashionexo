import React, { useEffect, useState } from 'react';
import './designerss.css';

import Nav from '../components/layout/nav';
import Designers from '../components/common/designers';
import Footer from '../components/layout/Footer';
import Arrowbt from '../components/common/arrowbt';

import { supabase } from '../supabase';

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

const imageMap = {
  d1,
  d2,
  d3,
  d4,
  d5,
  d6,
  d7,
  d8,
  d9,
  d10,
  d11,
  d12
};

const Ourdesigners = () => {
  const [designers, setDesigners] = useState([]);

  useEffect(() => {
    const fetchDesigners = async () => {
      const { data, error } = await supabase
        .from('designers')
        .select('*');

      if (error) {
        console.error(error);
        return;
      }

      setDesigners(data || []);
    };

    fetchDesigners();
  }, []);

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
  }, [designers]);

  return (
    <>
      <Nav />

      <section className="dsection1 show">
        <div className="ddesigners1">
          <h4 className="h44">Our Designers</h4>
          <p className="desp">
            Meet the visionary designers showcasing at Egypt Fashion Week 2026.
          </p>
        </div>
      </section>

      <section className="designers-section dsection1">
        <div className="designersgrid">

          {designers.map((d) => (
            <div className="designerItem" key={d.id}>
              <Designers
                dphoto={imageMap[d.img_key]}
                dtext={d.name}
              />
            </div>
          ))}

        </div>

        <Arrowbt arrr="VIEW ALL" />
      </section>

      <Footer />
    </>
  );
};

export default Ourdesigners;