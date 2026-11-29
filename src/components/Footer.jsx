import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-[#08080B] text-white/70 py-16 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 border-b border-white/10 pb-16">
          
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-6 items-start">
            <Logo className="w-12 h-12" />
            <p className="font-medium text-sm leading-loose max-w-xs">
              An AI product studio in Jaipur, India.
              <br/><br/>
              Small products that do real work.
            </p>
          </div>

          <div className="col-span-1 lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-semibold text-white tracking-widest text-xs uppercase mb-2">Navigation</h4>
            <a href="#products" className="text-sm hover:text-white transition-colors">Products</a>
            <a href="#approach" className="text-sm hover:text-white transition-colors">How we build</a>
            <a href="#studio" className="text-sm hover:text-white transition-colors">Studio</a>
            <a href="#contact" className="text-sm hover:text-white transition-colors">Contact</a>
          </div>

          <div className="col-span-1 lg:col-span-4 flex flex-col gap-4">
            <h4 className="font-semibold text-white tracking-widest text-xs uppercase mb-2">Products</h4>
            <a href="https://deskwala.ekamone.com" className="text-sm hover:text-white transition-colors">Deskwala · AI receptionist for clinics</a>
            <a href="mailto:hello@ekamone.com" className="group mt-6 inline-flex items-center gap-2 text-sm text-white border-b border-white/20 pb-1 w-fit hover:border-white transition-colors">
              hello@ekamone.com
              <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-white/40">
          <p>© {new Date().getFullYear()} Ekamone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
