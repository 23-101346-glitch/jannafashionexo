import React, { useEffect, useState } from 'react';
import './loading.css';

import img1 from '../assets/image 1.png';
import img2 from '../assets/image 2.png';
import img3 from '../assets/image 3.png';
import img4 from '../assets/image 4.png';
import img5 from '../assets/image 5.png';
import img6 from '../assets/image 6.png';

const images = [img1, img2, img3, img4, img5, img6];

function Loading() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 500);

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1;
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="sectionl">
      <div className="divl">

       
        <div className="bracket-wrapper">
          <span className="bracket">(</span>

          <img
            src={images[index]}
            alt="loading"
            className="loading-img"
          />

          <span className="bracket">)</span>
        </div>

       
        <div className="loading-bar">
          <div
            className="loading-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

       
        <div className="loading-info">
          <span className="loading-text">Loading</span>
          <span className="loading-percent">{progress}%</span>
        </div>

      </div>
    </section>
  );
}

export default Loading;