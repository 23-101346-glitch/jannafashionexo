import React, { useEffect, useState } from 'react';
import './tickets.css';
import Nav from '../components/layout/nav';

const Tickets = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Nav />

      <section className='titlesec1'>
        <div className='ticketstitle'></div>
      </section>

      <section className='tickets-grid'>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`ticketpng ${loaded ? 'show' : ''}`}
            style={{ '--i': i }}
          />
        ))}
      </section>
    </>
  );
};

export default Tickets;