import React from 'react';
import './schdate.css';

const Schdate = ({ schdate, n1, n2, placetext }) => {
  return (
    <div className="ttschdivbt re">
      <div className="dateee">{schdate}</div>

      <div className="schnameediv">
        <h5 className="n1">{n1}</h5>
        <h5 className="n2">{n2}</h5>
      </div>

      <div className="place">
        <div className="placediv"></div>
        <h5 className="placetext">{placetext}</h5>
      </div>

      <button className="bookbtn">BOOK NOW</button>
    </div>
  );
};

export default Schdate;