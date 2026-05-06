import React, { useEffect, useState } from 'react';
import './tickets.css';
import Nav from '../components/layout/nav';
import Ticcket from '../components/common/ticcket';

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
                  <Ticcket 
                    ticctitle='SINGLE SHOW'
                    ticcp='Access to one runway show of your choice'
                    yelltext1='One show access'
                    yelltext2='General seating'
                    yelltext3='Event program'
                    ticprice='50 EGP'
                    
                    />
        </div>
      
      </section>
    </>
  );
};

export default Tickets;