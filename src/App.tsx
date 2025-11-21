import { useState } from 'react';
import Hero from './components/Hero';
import Heritage from './components/Heritage';
import Featured from './components/Featured';
import Appetizers from './components/Appetizers';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-white">
      <Hero onNavigate={setActiveSection} />
      <Heritage />
      <Featured />
      <Appetizers />
      <About />
      <Menu />
      <Gallery />
      <Reservation />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
