import React from "react";
import "./nav.css";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="PP">
      
      <div className="navdiv1">
        <div className="logoo"></div>

        <div className="logotextdi">
          <h6 className="egyy">EGYPT</h6>
          <h6 className="fashionweekk">FASHION WEEK</h6>
        </div>
      </div>

      <div className="nav-wrapper">
        <div className="nav-dot">
          <div className="nav-menu">
            <Link className="navtext" to="/home">HOME</Link>
            <Link className="navtext" to="/designers">DESIGNERS</Link>
            <Link className="navtext" to="/schedule">SCHEDULE</Link>
            <Link className="navtext" to="/tickets">TICKETS</Link>
            <Link className="navtext" to="/about">ABOUT</Link>
          </div>
        </div>
      </div>

      <div className="lan"></div>
    </nav>
  );
};

export default Nav;