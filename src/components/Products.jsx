import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Check, FlaskConical, PhoneCall } from 'lucide-react';

const deskwalaPoints = [
  'Picks up every call, in Hindi and English',
  'Books appointments and tells patients your timings and fees',
  'Sends WhatsApp confirmations and reminders, and rebooks no-shows',
  'Passes anything it can’t handle to your staff, with the number and a note',
];

// Illustrative call, shown as a product sample.
const sampleCall = [
  { who: 'Patient', text: 'Kal subah doctor sahab available hain?' },
  { who: 'Deskwala', text: 'Haan ji, kal 10:30 aur 11:15 khaali hain. Kaunsa time aapke liye theek rahega?' },
  { who: 'Patient', text: '11:15 kar dijiye.' },
  { who: 'Deskwala', text: 'Ho gaya. Confirmation WhatsApp par bhej diya hai.' },
];

function CallCard() {
  return (
    <div className="relative bg-primary rounded-[2rem] p-6 md:p-8 text-white shadow-2xl overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{ background: 'radial-gradient(circle at 85% 0%, rgba(201,168,76,0.35), transparent 55%)' }}
      />
      <div className="relative flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <PhoneCall size={18} className="text-accent" />
          </div>
          <div>
            <p className="text-sm font-semibold">Incoming call · Clinic front desk</p>
            <p className="font-mono text-[11px] text-white/50 uppercase tracking-widest">Answered by Deskwala</p>
          </div>
        </div>
        <span className="flex items-center gap-2 font-mono text-[11px] text-white/60">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> LIVE
        </span>
      </div>
      <div className="relative flex flex-col gap-3">
        {sampleCall.map((line, i) => (
          <div
            key={i}
            className={
              line.who === 'Deskwala'
                ? 'self-start max-w-[85%] bg-white/10 rounded-2xl rounded-tl-sm px-4 py-3'
                : 'self-end max-w-[85%] bg-accent/90 text-primary rounded-2xl rounded-tr-sm px-4 py-3'
            }
          >
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 mb-1">{line.who}</p>
            <p className="text-sm leading-relaxed">{line.text}</p>
          </div>
        ))}
      </div>
      <p className="relative mt-6 font-mono text-[10px] uppercase tracking-widest text-white/40">Sample conversation</p>
    </div>
  );
}

export default function Products() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-anim',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: container.current, start: 'top 70%' },
        }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="products" ref={container} className="py-24 lg:py-32 px-6 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="product-anim mb-16 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">Products</p>
          <h2 className="font-sans font-bold text-4xl md:text-6xl tracking-tight text-primary leading-[1.05]">
            One job each. <span className="font-drama italic font-normal text-accent">Done well.</span>
          </h2>
        </div>

        <article className="product-anim feature-card grid lg:grid-cols-2 gap-12 items-center [&>*]:min-w-0">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-primary/50">Product 01</span>
              <span className="text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1 bg-accent/15 text-[#8a6d1f]">
                Launching in Jaipur
              </span>
            </div>
            <h3 className="font-sans font-bold text-4xl md:text-5xl tracking-tight text-primary mb-3">Deskwala</h3>
            <p className="text-xl font-semibold text-primary mb-4">The AI receptionist for clinics.</p>
            <p className="text-textDark/75 leading-relaxed mb-8">
              Busy clinics miss calls, and every missed call can be a patient who books somewhere else.
              Deskwala answers when your front desk can’t, so the calls turn into appointments.
            </p>
            <ul className="flex flex-col gap-3 mb-10">
              {deskwalaPoints.map((point) => (
                <li key={point} className="flex gap-3 text-textDark">
                  <Check size={18} className="text-accent shrink-0 mt-[3px]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-3">
              <a
                href="https://deskwala.ekamone.com"
                className="magnetic-btn magnetic-btn-primary px-4 min-[380px]:px-5 sm:px-7 py-4 text-[13px] min-[380px]:text-sm sm:text-base gap-2 text-center min-[340px]:whitespace-nowrap w-full sm:w-auto"
              >
                Hear Deskwala answer a call <ArrowUpRight size={16} />
              </a>
              <p className="text-sm text-textDark/60">From ₹4,999/month. First 30 days free.</p>
            </div>
          </div>
          <CallCard />
        </article>

        <article className="product-anim mt-8 rounded-[2rem] border border-dashed border-primary/20 p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
          <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0">
            <FlaskConical size={24} className="text-primary/60" />
          </div>
          <div className="flex-1">
            <p className="font-mono text-xs uppercase tracking-widest text-primary/50 mb-2">Product 02 · In the lab</p>
            <p className="text-lg text-textDark/80 leading-relaxed max-w-2xl">
              We find the next product by spending time inside real businesses and watching where the work piles up.
              Run a business with a job like that? We’d like to hear about it.
            </p>
          </div>
          <a href="#contact" className="text-sm font-semibold text-primary border-b border-primary/30 pb-1 w-fit hover:border-primary transition-colors">
            Tell us about it
          </a>
        </article>
      </div>
    </section>
  );
}
