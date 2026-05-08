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

  // IMAGE ANIMATION
  useEffect(() => {

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 300);

    return () => clearInterval(interval);

  }, []);

  // LOADING %
  useEffect(() => {

    const duration = 2000;
    const totalSteps = 100;
    const stepTime = duration / totalSteps;

    const timer = setInterval(() => {

      setProgress((prev) => {

        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }

        return prev + 1;
      });

    }, stepTime);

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

          <div className="loading-fill"></div>

        </div>

        <div className="loading-info">

          <span className="loading-text">
            Loading
          </span>

          <span className="loading-percent">
            {progress}%
          </span>

        </div>

      </div>

    </section>

  );
}

export default Loading;