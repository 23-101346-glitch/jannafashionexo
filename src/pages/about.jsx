import React, { useState, useEffect, useRef } from 'react';
import './about.css';

import Nav from '../components/layout/nav';
import Footer from '../components/layout/Footer';

import img1 from '../assets/g3.png';
import img2 from '../assets/g5.png';
import img3 from '../assets/g4.png';
import b1 from '../assets/b1Icon.svg';

import d1 from '../assets/d1.png';
import d2 from '../assets/d2.png';
import d3 from '../assets/d3.png';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center } from '@react-three/drei';

import Designers from '../components/common/designers';
import Arrowbt from '../components/common/arrowbt';
import Wc from '../components/common/wc';


function Model() {
  const { scene } = useGLTF('/fashion.glb');
  return <primitive object={scene} scale={0.03} />;
}


const designers = [
  { img: d1, name: 'Ahmed Hamdy' },
  { img: d2, name: 'Maison Farah Wali' },
  { img: d3, name: 'Salma Khalil' },
];

function AnimatedNumber({ target }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const numberRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (numberRef.current) {
      observer.observe(numberRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

 
  useEffect(() => {
    if (!hasAnimated) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 30);

    const timer = setInterval(() => {
      start += increment;

      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [hasAnimated, target]);

  return (
    <h5 className="ananumber" ref={numberRef}>
      {count}+
    </h5>
  );
}

const About = () => {
  const [showTitle, setShowTitle] = useState(false);

  const designersRef = useRef(null);
  const designersCardsRef = useRef([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTitle(true);
    }, 2600);

    return () => clearTimeout(timer);
  }, []);
  const s4Ref            = useRef(null);

  useEffect(() => {
    const titleObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      },
      { threshold: 0.3 }
    );

    const cardsObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (designersRef.current) {
      titleObs.observe(designersRef.current);
    }

    designersCardsRef.current.forEach((card) => {
      if (card) cardsObs.observe(card);
    });

    return () => {
      titleObs.disconnect();
      cardsObs.disconnect();
    };
  }, []);

  return (
    <>
      <Nav />


      <section className="about-section">
        <div className="about-left">
          <h1 className="about-title">ABOUT US</h1>

          <p className="about-text">
            Egypt Fashion Week blends fashion, culture,
            innovation, and immersive digital experiences
            into a futuristic platform celebrating creativity
            and modern designers.
          </p>
        </div>

        <div className="about-right">
          <Canvas camera={{ position: [0, 0.5, 8], fov: 65 }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[3, 3, 3]} intensity={2} />

            <Center>
              <Model />
            </Center>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={2}
              target={[0, -0.5, 0]}
            />
          </Canvas>
        </div>
      </section>

      <section className="s22">
        <div className="s22-bg">
          <img src={img1} className="bg-img img1" alt="" />
          <img src={img2} className="bg-img img2" alt="" />
          <img src={img3} className="bg-img img3" alt="" />
        </div>

        <div className={`titlesddd ${showTitle ? 'show' : ''}`}>
          <h2>The Event</h2>
          <h4>Where Vision Meets Tradition</h4>
        </div>

        <p className="atp">
          Egypt Fashion Week is a premier fashion event that brings together designers,
          creatives, and industry leaders to showcase innovative collections that blend
          contemporary design with rich cultural heritage.
        </p>

        <p className="atpp">
          From emerging talents to established names, our platform celebrates the creativity
          and craftsmanship that define Egyptian fashion on the global stage. Each year,
          we curate an exceptional showcase of artistry, innovation, and cultural storytelling.
        </p>
      </section>

    
      <section className="s22">
        <div className="abts3div">
          <div className="ad1">
            <h5 className="smalltext">Our Vision</h5>
            <h4 className="h44">A Global Fashion Hub</h4>

            <p className="app1">
              To position Egypt as a global fashion hub, where innovation meets tradition,
              and where designers have the platform to share their unique perspectives with the world.
            </p>

            <p className="app1">
              We envision a thriving ecosystem that nurtures creativity, celebrates cultural identity,
              and establishes Egyptian fashion as a force in the international industry.
            </p>
          </div>

          <div className="ad1">
            <h5 className="smalltext">Our Mission</h5>
            <h4 className="h44">Empowering Creativity</h4>

            <p className="app1">
              To support designers, promote creativity, and connect fashion communities
              through world-class events that showcase the best of Egyptian design.
            </p>

            <p className="app1">
              We are committed to providing emerging and established designers with opportunities
              to present their collections, build networks, and access resources that accelerate their growth.
            </p>
          </div>
        </div>
      </section>

   
      <section className="abts3">
        <div className="abts3div">

          <div className="analsis">
            <div className="anadiv3">
              <img className="anaicon" src={b1} alt="" />
              <AnimatedNumber target={70} />
              <h5 className="smalltext">Our Mission</h5>
              <p className="anap">
                Showcasing collections from across the MENA region
              </p>
            </div>
          </div>

          <div className="analsis">
            <div className="anadiv3">
              <img className="anaicon" src={b1} alt="" />
              <AnimatedNumber target={60} />
              <h5 className="smalltext">Brands</h5>
              <p className="anap">
                Featuring established and emerging fashion houses
              </p>
            </div>
          </div>

          <div className="analsis">
            <div className="anadiv3">
              <img className="anaicon" src={b1} alt="" />
              <AnimatedNumber target={25} />
              <h5 className="smalltext">Countries</h5>
              <p className="anap">
                International presence and global reach
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="s3">
        <div className="designersOverlay">
          {designers.map((d, i) => (
            <div
              key={i}
              className="designerItem"
              ref={(el) => (designersCardsRef.current[i] = el)}
            >
              <Designers
                dphoto={d.img}
                dtext={d.name}
              />
            </div>
          ))}
        </div>

        <h6 className="designers" ref={designersRef}>
          Featured Designers
        </h6>

        <Arrowbt arrr="VIEW ALL" />
      </section>
          <section className='abts5'>
              <div className='abts5d'> 
                  <div className='abts5p'></div>
                  <div className='abts5d2'>
                      <h5 className="smalltext">The Experience</h5>
                      <h4 className="h44">Immersive Fashion Storytelling</h4>
                      <p className="app1">
                        Egypt Fashion Week offers an unparalleled experience where fashion meets art, culture, and innovation. Our runway shows are carefully curated theatrical presentations that bring each designer's vision to life.
                      </p>
                      <p className="app1">
                        From the moment attendees enter our venue at the Cairo International Convention Centre, they are transported into a world of elegance and creativity. Each show is a masterclass in design, featuring cutting-edge collections, innovative styling, and breathtaking presentations.
                      </p>
                      <div className='worldclassdiv'>
                        <Wc 
                        wcp1='World-Class Runway Shows'
                        wcp2='Professional production with international standards'/>
                         <Wc 
                        wcp1='Networking Opportunities'
                        wcp2='Connect with industry leaders and fashion professionals'/>
                             <Wc 
                        wcp1='Exclusive After-Parties'
                        wcp2='Celebrate with designers and fashion enthusiasts'/>
                      </div>
                      <Arrowbt 
                      arrr='EXPLORE MORE'/>
                  </div>
              </div>
          </section>
        
        <section className='s6abt'>
          <div className='blackdiv'>
             <div className='bd2'>
              <h4 className='h55'>Be Part of the Experience</h4>
              <p className='pbd'>Join us for an unforgettable celebration of fashion, creativity, and culture at Egypt Fashion Week 2026.</p>
              <div className='blackdivbtdiv'>
                  <div className="emaildiv">
                    <div className="email">Enter your email</div>
                    <button className="ebt">SUBSCRIBE</button>
                  </div>
              </div>
            </div>
          </div>
           
        </section>
      <Footer />
    </>
  );
};

export default About;