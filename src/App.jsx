import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import GrainOverlay from './components/GrainOverlay';
import Loader from './components/Loader';
import ScrollToHash from './components/ScrollToHash';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';

export default function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('lv_loaded'));
  const location = useLocation();

  const handleDone = () => {
    sessionStorage.setItem('lv_loaded', '1');
    setLoading(false);
  };

  return (
    <>
      {loading && <Loader onDone={handleDone} />}
      <SmoothScroll />
      <a href="#main" className="skip-link">Przejdź do treści</a>
      <ScrollToHash />
      <GrainOverlay />
      <Nav key={location.pathname} />
      <main id="main" key={location.pathname} className="page-fade">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/o-nas" element={<About />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/galeria" element={<Gallery />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
