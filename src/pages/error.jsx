import React from 'react';
import './error.css';
import Nav from '../components/layout/nav';

const Error = () => {
  return (
    <>
      <Nav />

      <div className="errorsection">
        <div className="noise" />
        <div className="glow-orb orb1" />
        <div className="glow-orb orb2" />

        <div className="errorcard">

          <div className="error-topline">
            SYSTEM / COLLECTION ERROR
          </div>

          <h1 className="glitch" data-text="404">
            404
          </h1>

          <h2>
            This collection was not found on the runway
          </h2>

          <p>
            The page you are looking for has been removed, relocated, or never existed in this season’s archive.
          </p>

          <div className="error-actions">
            <button onClick={() => window.location.href = "/"}>
              RETURN TO RUNWAY
            </button>

            <button onClick={() => window.history.back()}>
              GO BACK
            </button>
          </div>

          <div className="error-footer">
            EGYPT FASHION ARCHIVE / DIGITAL SHOWROOM
          </div>

        </div>
      </div>
    </>
  );
};

export default Error;