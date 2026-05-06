import React, { useState } from "react";
import "./nav.css";
import { Link } from "react-router-dom";

const Nav = () => {
  const [open, setOpen] = useState(false);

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
        <div
          className={`nav-dot ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <div className="nav-menu">
            <Link onClick={() => setOpen(false)} to="/home">HOME</Link>
            <Link onClick={() => setOpen(false)} to="/designers">DESIGNERS</Link>
            <Link onClick={() => setOpen(false)} to="/schedule">SCHEDULE</Link>
            <Link onClick={() => setOpen(false)} to="/tickets">TICKETS</Link>
            <Link onClick={() => setOpen(false)} to="/about">ABOUT</Link>
          </div>
        </div>
      </div>

      <div className="lan"></div>

    </nav>
  );
};

export default Nav;