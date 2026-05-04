import React from 'react';
import './schedule.css';
import Nav from '../components/layout/nav';
import Shc from '../components/common/sch';
import Footer from '../components/layout/Footer';

const Schedule = () => {
  return (
    <>
      <Nav />

      <section className="dsection1 show">
        <div className="ddesigners1">
          <h4 className="h44">Runway Schedule</h4>
          <p className="desppp">
           Cairo Fashion District — May 15-20, 2026
          </p>
        </div>
      </section>
      <section className='sectionsch'>
        <div className='schedulediv'>
            <Shc 
            month1='May 15'
            wed1='wednesday'
             month2='May 16'
            wed2='thursday'
             month3='May 17'
            wed3='friday'
             month4='May 18'
            wed4='saturday'/>
        </div>
      </section>
    <section className='schs22'>
        <div className='importantn'>
            <h2>IMPORTANT NOTICE</h2>
            <p className='inp'>Schedule subject to change. Ticket holders will receive updates via email. Doors open 30 minutes prior to show time. Late arrivals may not be seated.</p>
        </div>
    </section>
    <Footer />
    </>
  );
};

export default Schedule;