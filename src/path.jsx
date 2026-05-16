import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route} from 'react-router-dom';

import Loading from './pages/loading';
import Home from './pages/home';
import Start from './pages/start';
import About from './pages/about';
import Ourdesigners from './pages/designerss';
import Schedule from './pages/schedule';
import Tickets from './pages/tickets';
import Error from './pages/error';
import Booking from './pages/booking';

function Paths() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <Routes>

 
        {loading && <Route path="*" element={<Loading />} />}

        {!loading && (
          <>
            <Route path="/" element={<Start />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/designers" element={<Ourdesigners />} />
              <Route path="/schedule" element={<Schedule />} />
               <Route path="/tickets" element={<Tickets />} />
                 <Route path="*" element={<Error />} />
                 <Route path="/booking" element={<Booking />} />
          </>
        )}

      </Routes>
    </BrowserRouter>
  );
}

export default Paths;