import { useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 w-full">
      <nav
        className={cn(
          'flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-full max-w-5xl border border-transparent',
          scrolled
            ? 'bg-background/80 backdrop-blur-xl text-primary border-border shadow-md'
            : 'bg-transparent text-white'
        )}
      >
        <a href="#top" className="font-sans font-bold text-xl tracking-tight">Ekamone</a>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          <a href="#products" className="hover:-translate-y-[1px] transition-transform">Products</a>
          <a href="#approach" className="hover:-translate-y-[1px] transition-transform">How we build</a>
          <a href="#studio" className="hover:-translate-y-[1px] transition-transform">Studio</a>
          <a href="#contact" className="hover:-translate-y-[1px] transition-transform">Contact</a>
        </div>

        <a
          href="https://deskwala.ekamone.com"
          className={cn(
            'magnetic-btn px-5 py-2 text-sm',
            scrolled ? 'bg-accent text-white' : 'bg-white text-primary hover:text-white'
          )}
        >
          Try Deskwala
        </a>
      </nav>
    </div>
  );
}
