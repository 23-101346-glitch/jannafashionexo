import React, { useEffect } from 'react';
import './schedule.css';
import Nav from '../components/layout/nav';
import Shc from '../components/common/sch';
import Footer from '../components/layout/Footer';

const Schedule = () => {

  useEffect(() => {
    const elements = document.querySelectorAll('.re');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      <Nav />

      <section className="dsection1 re">
        <div className="ddesigners1">
          <h4 className="h44">Runway Schedule</h4>
          <p className="desppp">
            Cairo Fashion District — May 15-20, 2026
          </p>
        </div>
      </section>

      <section className="sectionsch re">
        <div className="schedulediv">
          <Shc 
            month1='May 15'
            wed1='Wednesday'
            month2='May 16'
            wed2='Thursday'
            month3='May 17'
            wed3='Friday'
            month4='May 18'
            wed4='Saturday'
          />
        </div>
      </section>

      <section className="schs22 re">
        <div className="importantn">
          <h2>IMPORTANT NOTICE</h2>
          <p className="inp">
            Schedule subject to change. Ticket holders will receive updates via email.
            Doors open 30 minutes prior to show time. Late arrivals may not be seated.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Schedule;