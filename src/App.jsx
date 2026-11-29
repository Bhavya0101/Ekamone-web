import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Approach from './components/Approach';
import Studio from './components/Studio';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {});
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background text-textDark font-sans relative">
      <Navbar />
      <Hero />
      <Products />
      <Approach />
      <Studio />
      <Footer />
    </div>
  );
}

export default App;
