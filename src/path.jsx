import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route} from 'react-router-dom';

import Loading from './pages/loading';
import Home from './pages/home';
import Start from './pages/start';
import About from './pages/about';
import Ourdesigners from './pages/designerss';
import Schedule from './pages/schedule';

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

        {/* Loading route */}
        {loading && <Route path="*" element={<Loading />} />}

        {/* App routes */}
        {!loading && (
          <>
            <Route path="/" element={<Start />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/designers" element={<Ourdesigners />} />
              <Route path="/schedule" element={<Schedule />} />
          </>
        )}

      </Routes>
    </BrowserRouter>
  );
}

export default Paths;