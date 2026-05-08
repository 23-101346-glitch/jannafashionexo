import React, { useEffect, useState } from 'react';
import './tickets.css';
import Nav from '../components/layout/nav';
import Ticcket from '../components/common/ticcket';
import Footer from '../components/layout/Footer';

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
      <section className='ticketss2'>
        <div className='ticketss2d'>
               <h4 className="h44">Choose your ticket</h4>
                <p className="desp">
                    Select the perfect pass for your Egypt Fashion Week experience
                </p>
                  <Ticcket />
                   <div className='imortanttefw'>
                        <h2>IMPORTANT NOTICE</h2>
                        <p className="inp">
                        Schedule subject to change. Ticket holders will receive updates via email. Doors open 30 minutes prior to show time. Late arrivals may not be seated. All tickets are non-refundable. Children under 12 must be accompanied by an adult. VIP ticket holders gain access to exclusive backstage areas and designer meet-and-greets.
                        </p>
                    </div>
        </div>
       
      </section>
      <Footer />
    </>
  );
};

export default Tickets;