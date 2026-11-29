import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const principles = [
  {
    num: '01',
    title: 'Start with one job',
    copy: 'Not an AI platform. One task a business already pays someone to do, like answering the phone, done reliably enough to trust.',
  },
  {
    num: '02',
    title: 'Built for how India works',
    copy: 'Hindi and English in the same sentence. WhatsApp instead of email. Pricing a small business can say yes to without a meeting.',
  },
  {
    num: '03',
    title: 'Sit with the people using it',
    copy: 'We set it up in person, watch it work, and fix what breaks. The product gets better in the clinic, not in a slide deck.',
  },
  {
    num: '04',
    title: 'Hand off to humans on purpose',
    copy: 'Every product knows what it shouldn’t handle and passes it to a person, with the context they need to pick it up.',
  },
];

export default function Approach() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.approach-anim',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: container.current, start: 'top 70%' },
        }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="approach" ref={container} className="py-24 lg:py-32 px-6 lg:px-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto">
        <div className="approach-anim mb-16 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">How we build</p>
          <h2 className="font-sans font-bold text-4xl md:text-6xl tracking-tight leading-[1.05]">
            Useful first. <span className="font-drama italic font-normal text-accent">Clever later.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-px bg-white/10 rounded-[2rem] overflow-hidden">
          {principles.map((p) => (
            <div key={p.num} className="approach-anim bg-primary p-8 md:p-12">
              <p className="font-mono text-sm text-accent mb-6">{p.num}</p>
              <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
              <p className="text-white/65 leading-relaxed">{p.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
