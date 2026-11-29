import { ArrowUpRight, Mail } from 'lucide-react';

export default function Studio() {
  return (
    <>
      <section id="studio" className="py-24 lg:py-32 px-6 lg:px-24 bg-background">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">The studio</p>
            <h2 className="font-sans font-bold text-4xl md:text-5xl tracking-tight text-primary leading-[1.05]">
              A small team in <span className="font-drama italic font-normal text-accent">Jaipur.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6 text-lg text-textDark/80 leading-relaxed">
            <p>
              Ekamone started out building AI workflow systems for client teams. Doing that work, we kept seeing the
              same thing: the jobs that eat a business’s day are small, repetitive and easy to describe, and nobody
              had built a simple product for them.
            </p>
            <p>
              So now we build our own. We stay small on purpose, ship one product at a time, and price for the
              businesses that actually need the help.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 lg:px-24 pb-24 lg:pb-32 bg-background">
        <div className="max-w-7xl mx-auto rounded-[2rem] bg-primary text-white p-10 md:p-16 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 100% 100%, rgba(201,168,76,0.3), transparent 50%)' }}
          />
          <div className="relative max-w-2xl">
            <h2 className="font-sans font-bold text-4xl md:text-5xl tracking-tight leading-[1.05] mb-6">
              Have a job that should <span className="font-drama italic font-normal text-accent">run itself?</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Want Deskwala for your clinic, or have a problem you think a small AI product could solve? Write to us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <a
                href="mailto:hello@ekamone.com"
                className="magnetic-btn bg-accent text-white px-8 py-4 text-lg font-medium gap-2 hover:bg-white hover:text-primary transition-colors"
              >
                <Mail size={18} /> hello@ekamone.com
              </a>
              <a
                href="https://calendly.com/whybhavya/discovery-call"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn border border-white/30 text-white px-8 py-4 text-lg font-medium gap-2 hover:bg-white/10 transition-colors"
              >
                Book a call <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
