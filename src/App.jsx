import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';

// Helper component to handle route change scroll restoration
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isStandalone =
    pathname === '/events/business' ||
    pathname === '/events/aeronex' ||
    pathname === '/events/itophos' ||
    pathname === '/events/revanta' ||
    pathname === '/events/techspark' ||
    pathname === '/events/bids-and-bits' ||
    pathname === '/events/novatrix' ||
    pathname === '/events/voltix' ||
    pathname === '/events/slytherin' ||
    pathname === '/events/sdg-ai-innovate' ||
    pathname === '/events/stratnova' ||
    pathname === '/events/pitch-on';
  const isHome = pathname === '/';

  return (
    <div className={`flex flex-col min-h-screen ${isHome ? 'bg-[#050706]' : 'bg-surface-light'}`}>
      {/* Sticky Global Navigation (hidden on standalone event pages) */}
      {!isStandalone && <Navbar />}

      {/* Dynamic Route View */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:eventId" element={<EventDetails />} />
          {/* Catch-all fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>

      {/* Global Footer (hidden on main landing page and standalone event pages) */}
      {!isStandalone && !isHome && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout />
    </Router>
  );
}
