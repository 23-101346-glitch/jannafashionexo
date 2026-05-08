import React, { useEffect, useState } from 'react';
import './schedule.css';
import Nav from '../components/layout/nav';
import Shc from '../components/common/sch';
import Footer from '../components/layout/Footer';
import { supabase } from '../supabase';

const Schedule = () => {
  const [scheduleData, setScheduleData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchedule = async () => {
      const { data, error } = await supabase
        .from('schedule')
        .select('*')
        .order('date', { ascending: true })
        .order('time', { ascending: true });

      if (!error) setScheduleData(data);
      else console.error(error);

      setLoading(false);
    };

    fetchSchedule();

    // CSS scroll animation trigger
    const elements = document.querySelectorAll('.re');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.15 });

    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />

      <section className="dsection1 re">
        <div className="ddesigners1">
          <h4 className="h44">Runway Schedule</h4>
          <p className="desppp">Cairo Fashion District — May 15-20, 2026</p>
        </div>
      </section>

      <section className="sectionsch re">
        <div className="schedulediv">
          {loading ? (
            <p className="loading-text">Loading schedule...</p>
          ) : (
            <Shc data={scheduleData} />
          )}
        </div>
      </section>

      <section className="schs22 re">
        <div className="importantn">
          <h2>IMPORTANT NOTICE</h2>
          <p className="inp">
            Schedule subject to change. Ticket holders will receive updates via email.
            Doors open 30 minutes prior.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Schedule;