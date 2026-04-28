import React, { useRef } from 'react';
import './start.css';
import img1 from '../assets/ChatGPT Image Apr 22, 2026, 11_49_07 AM.png';
import Explore from '../components/common/explore';


const Start = () => {
  const imgRef = useRef(null);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;

    const x = (e.clientX / innerWidth - 0.5) * 120;
    const y = (e.clientY / innerHeight - 0.5) * 120;

    if (imgRef.current) {
      imgRef.current.style.transform = `
        translate(calc(-50% + ${x}px), calc(-50% + ${y}px))
        scale(1.6)
      `;
    }
  };

  return (
    <section>
      <div className="container" onMouseMove={handleMouseMove}>

        <img
          ref={imgRef}
          className="bg-image"
          src={img1}
          alt=""
        />

        <div className="logo"></div>

        <div className="home1">
          <div className="home2">
                <h1>EGYPT</h1>
                <h5 className="fashionweek">FASHION WEEK</h5>
          </div>
            <Explore 
            exp='EXPLORE'/>
        </div>

      </div>
    </section>
  );
};

export default Start;