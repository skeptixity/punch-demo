import React, { useEffect, useRef, useState } from 'react';
import { Copy, ArrowRight, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PUNCH_CONTRACT = "0xPUNCHpunchPUNCHpunchPUNCHpunch0001";

function App() {
  const mainRef = useRef(null);
  const navRef = useRef(null);
  const heroTextRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy');
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from(".hero-line", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.2
      });

      // Navbar Morphing
      ScrollTrigger.create({
        trigger: ".hero-section",
        start: "bottom top",
        onEnter: () => {
          gsap.to(navRef.current, { backgroundColor: "rgba(17, 17, 17, 0.8)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.1)", duration: 0.3 });
        },
        onLeaveBack: () => {
          gsap.to(navRef.current, { backgroundColor: "transparent", backdropFilter: "blur(0px)", border: "1px solid transparent", duration: 0.3 });
        }
      });

      // Section Fade Ups
      gsap.utils.toArray('.fade-up').forEach(section => {
        gsap.from(section, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          }
        });
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen bg-punch-dark text-punch-light font-body selection:bg-punch-orange selection:text-white">
      {/* Noise Overlay */}
      <svg className="noise-overlay pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.04]">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* Navbar - The Floating Pill */}
      <nav ref={navRef} className="fixed top-4 left-1/2 -translate-x-1/2 z-40 px-6 py-3 rounded-full flex items-center gap-6 md:gap-12 transition-all">
        <span className="font-heading font-black text-xl tracking-tighter cursor-pointer text-punch-orange">$PUNCH</span>
        <a href="#tokenomics" className="hidden md:block text-sm font-semibold text-punch-light/80 hover:text-punch-light lift-link uppercase tracking-wider">Tokenomics</a>
        <a href="https://app.uniswap.org" target="_blank" rel="noreferrer" className="bg-punch-orange text-white px-5 py-2 rounded-full font-bold text-sm magnetic-btn flex items-center gap-2 overflow-hidden relative group">
          <span className="relative z-10">Buy Now</span>
          <div className="absolute inset-0 bg-punch-yellow transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
        </a>
      </nav>

      {/* Hero - The Flash Point */}
      <header className="hero-section relative h-[100dvh] flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-12">
        {/* Background Gradient/Image wrapper */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-punch-orange/20 via-punch-dark to-punch-dark"></div>
          {/* Radial gradient overlay for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-punch-orange/30 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl" ref={heroTextRef}>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black font-heading leading-[0.9] tracking-tighter mb-8">
            <div className="hero-line overflow-hidden">
              <span className="block text-punch-light">PUNCH FIRST.</span>
            </div>
            <div className="hero-line overflow-hidden">
              <span className="block text-punch-orange">ASK LATER.</span>
            </div>
          </h1>

          <div className="hero-line flex flex-wrap gap-4 items-center">
            <a href="https://app.uniswap.org" target="_blank" rel="noreferrer" className="bg-punch-orange text-punch-dark px-8 py-4 rounded-full font-black text-lg md:text-xl magnetic-btn shadow-[0_0_40px_rgba(234,88,12,0.3)] hover:shadow-[0_0_60px_rgba(234,88,12,0.5)] transition-shadow">
              Buy $PUNCH
            </a>
            <a href="https://t.me/" target="_blank" rel="noreferrer" className="bg-punch-light/5 text-punch-light px-8 py-4 rounded-full font-bold text-lg md:text-xl backdrop-blur-md border border-punch-light/10 magnetic-btn hover:bg-punch-light/10 transition-colors">
              Join Fight Club
            </a>
          </div>
        </div>
      </header>

      {/* Branding Section - The Identity */}
      <section className="py-32 px-6 md:px-12 max-w-5xl mx-auto text-center fade-up relative z-10">
        {/* Placeholder for Mascot/Meme */}
        <div className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-12 rounded-[3rem] bg-gradient-to-br from-punch-orange to-punch-yellow shadow-2xl shadow-punch-orange/20 flex items-center justify-center rotate-3 transform hover:rotate-6 transition-transform duration-500 overflow-hidden">
          {/* Actual image would go here - using a large P as placeholder */}
          <span className="text-8xl font-black text-punch-dark opacity-80">P</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-black font-heading mb-6 tracking-tight text-white">This is not serious.</h2>
        <p className="text-xl md:text-2xl text-punch-light/60 font-medium max-w-2xl mx-auto leading-relaxed">
          Stupid coin. Serious pump. No roadmap, no fake utility, no promises.
          Just pure unapologetic chaos on the blockchain.
        </p>
      </section>

      {/* Tokenomics - The Only Data That Matters */}
      <section id="tokenomics" className="py-24 px-6 md:px-12 border-t border-punch-light/5 relative z-10 bg-punch-dark/50">
        <div className="max-w-6xl mx-auto fade-up">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight text-punch-orange">Tokenomics.</h2>
            <div className="bg-punch-light/5 border border-punch-light/10 rounded-full px-4 py-2 flex items-center gap-3 w-full md:w-auto overflow-hidden">
              <span className="text-xs uppercase tracking-widest text-punch-light/50 font-bold shrink-0">Contract</span>
              <code className="text-sm font-mono truncate text-punch-light">{PUNCH_CONTRACT}</code>
              <button
                onClick={() => copyToClipboard(PUNCH_CONTRACT)}
                className="ml-auto shrink-0 bg-punch-light/10 p-2 rounded-full hover:bg-punch-light/20 copy-click transition-colors"
                title="Copy Address"
              >
                {copied ? <span className="text-xs font-bold text-green-400 px-1">COPIED</span> : <Copy size={16} />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Supply Card */}
            <div className="bg-punch-dark border border-punch-light/10 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
              <p className="text-punch-light/50 font-bold uppercase tracking-wider text-sm mb-4">Total Supply</p>
              <div className="text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-mono font-black text-white break-words break-all">1,000,000,000</div>
              <p className="text-punch-orange font-medium mt-4">1 Billion $PUNCH</p>
            </div>

            {/* Taxes Card */}
            <div className="bg-punch-dark border border-punch-light/10 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <p className="text-punch-light/50 font-bold uppercase tracking-wider text-sm mb-4">Taxes</p>
              <div className="text-4xl md:text-5xl font-mono font-black text-white">3% / 3%</div>
              <p className="text-punch-light/60 font-medium mt-4 text-sm leading-relaxed">
                1% LP, 1% Marketing, 1% Ops.<br />Standard ERC-20. No BS.
              </p>
            </div>

            {/* Liquidity Card */}
            <div className="bg-punch-dark border border-punch-light/10 rounded-[2rem] p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <p className="text-punch-light/50 font-bold uppercase tracking-wider text-sm mb-4">Allocation & Liquidity</p>
              <div className="text-4xl md:text-5xl font-mono font-black text-white">LOCKED</div>
              <ul className="text-punch-light/60 font-medium mt-4 text-sm space-y-2">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-punch-orange"></div> 80% to LP (Locked 12mo)</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> 10% Burned at Launch</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-punch-yellow"></div> 10% CEX / Multisig</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Primary CTA Block - The Trigger */}
      <section className="py-32 px-6 fade-up relative z-10">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-punch-orange to-punch-orange/80 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl shadow-punch-orange/20 border border-white/10">
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight text-punch-dark mb-10">
            ENTER CHAOS.
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="https://app.uniswap.org" target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-punch-dark text-white px-10 py-5 rounded-full font-black text-xl magnetic-btn flex items-center justify-center gap-3 hover:bg-black transition-colors">
              Buy $PUNCH <ArrowRight size={24} />
            </a>
            <a href="https://www.coingecko.com/en/coins/punch-2" target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-white/20 text-punch-dark px-10 py-5 rounded-full font-bold text-xl magnetic-btn flex items-center justify-center gap-2 backdrop-blur-sm hover:bg-white/30 transition-colors">
              View Chart <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black pt-20 pb-10 px-6 rounded-t-[4rem] relative z-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-black font-heading text-punch-orange mb-2">$PUNCH</h3>
            <p className="text-punch-light/40 font-mono text-sm max-w-sm truncate">
              {PUNCH_CONTRACT}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-6">
              <a href="https://t.me/" target="_blank" rel="noreferrer" className="text-punch-light/60 hover:text-punch-light lift-link font-bold">Telegram</a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="text-punch-light/60 hover:text-punch-light lift-link font-bold">X (Twitter)</a>
            </div>
            <p className="text-punch-light/30 text-xs font-medium">No financial advice. Do your own research.</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-white/10 flex justify-center md:justify-end">
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-bold text-punch-light/60 tracking-wider uppercase">Status: Alive</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
