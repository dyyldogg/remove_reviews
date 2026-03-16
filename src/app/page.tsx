"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight, Shield, EyeOff, Activity, DollarSign, Calculator, Zap } from "lucide-react";
import Link from "next/link";

function RevenueCalculator() {
  const [rating, setRating] = useState(3.2);
  const [revenue, setRevenue] = useState(2.5);

  const starsBelow5 = 5 - rating;
  const lostPercentage = starsBelow5 * 0.27;
  const potentialRevenue = revenue / (1 - lostPercentage);
  const lostRevenue = potentialRevenue - revenue;

  const formatCurrency = (val: number) => {
    if (val >= 1) return `$${val.toFixed(1)}M`;
    return `$${(val * 1000).toFixed(0)}K`;
  };

  return (
    <div className="bg-zinc-900/60 border border-white/10 p-8 md:p-10 rounded-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Calculator className="w-5 h-5 text-white/50" />
        <h3 className="text-xl font-medium">Lost Revenue Calculator</h3>
      </div>

      <div className="space-y-8">
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-white/60 text-sm">Current Star Rating</label>
            <span className="text-lg font-medium">{rating.toFixed(1)} Stars</span>
          </div>
          <input
            type="range"
            min={1}
            max={4.9}
            step={0.1}
            value={rating}
            onChange={(e) => setRating(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-xs text-white/30 mt-1">
            <span>1.0</span>
            <span>5.0</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-white/60 text-sm">Annual Revenue</label>
            <span className="text-lg font-medium">{formatCurrency(revenue)}</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={50}
            step={0.5}
            value={revenue}
            onChange={(e) => setRevenue(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-xs text-white/30 mt-1">
            <span>$500K</span>
            <span>$50M</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="text-white/60 text-sm mb-2">You&apos;re Losing Approximately</div>
          <div className="text-4xl md:text-5xl font-medium text-red-400 tracking-tight">
            ~{formatCurrency(lostRevenue)} <span className="text-lg text-white/40">/ year</span>
          </div>
          <p className="text-white/40 text-sm mt-3">
            Studies show that every star increases revenue by 27% on average.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Check if we've scrolled past the top
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Hide on scroll down, show on scroll up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      {/* Navigation */}
      <motion.nav 
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" }
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 md:px-12 md:py-6 transition-colors duration-300 ${
          isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "mix-blend-difference"
        }`}
      >
        <Link href="/" className="text-xl md:text-2xl tracking-tight" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
          ReputationWarrior
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <Link href="#calculator" className="hover:text-white transition-colors">Calculator</Link>
          <Link href="#services" className="hover:text-white transition-colors">Services</Link>
          <Link href="#guarantee" className="hover:text-white transition-colors">Our Guarantee</Link>
        </div>
        <button className="text-xs md:text-sm font-medium bg-white text-black px-4 py-2 md:px-5 md:py-2.5 rounded-full hover:bg-white/90 transition-colors">
          Book a Call
        </button>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        
        <div className="relative z-10 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-[1.1]"
          >
            Remove damaging reviews.<br />
            <span className="text-white/50">Grow your law firm.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 md:mt-8 text-lg md:text-2xl text-white/60 max-w-2xl font-light leading-relaxed"
          >
            We exclusively specialize in immediate and permanent Google review removals for legal professionals. You only pay for successful removals.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <button className="group flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-white/90 transition-all">
              Get a Free Audit
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <Link href="#calculator" className="flex items-center justify-center gap-2 bg-white/5 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/10 transition-all border border-white/10">
              Calculate Lost Revenue
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Stat */}
      <section className="px-6 md:px-12 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center">
          <div>
            <div className="text-5xl md:text-6xl font-medium tracking-tight mb-3">87%</div>
            <p className="text-white/50 text-lg leading-relaxed">of potential clients read Google reviews <span className="text-white/80 font-medium">before</span> contacting a law firm</p>
          </div>
          <div>
            <div className="text-5xl md:text-6xl font-medium tracking-tight mb-3">#1</div>
            <p className="text-white/50 text-lg leading-relaxed">factor clients use when choosing between lawyers is their <span className="text-white/80 font-medium">online reviews</span></p>
          </div>
          <div>
            <div className="text-5xl md:text-6xl font-medium tracking-tight mb-3">3.3★</div>
            <p className="text-white/50 text-lg leading-relaxed">or lower and most clients <span className="text-white/80 font-medium">won&apos;t even call</span> your office</p>
          </div>
        </div>
      </section>

      {/* Exclusivity Banner */}
      <section className="px-6 md:px-12 py-20 border-t border-white/10 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center shrink-0">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">
              The only firm in the world with a solution for Google&apos;s 2026 policy update.
            </h2>
            <p className="text-lg text-white/50 leading-relaxed mb-6">
              Google fundamentally changed how review disputes are processed. Most reputation management companies lost their ability to remove reviews overnight. We rebuilt our entire framework from scratch to work within the new system — and right now, we&apos;re the only ones who have.
            </p>
            <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
              Speak to an Expert
            </button>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="px-6 md:px-12 py-32 border-t border-white/10 bg-zinc-950/50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-medium leading-tight tracking-tight mb-6">
              How much money are bad reviews costing you?
            </h2>
            <p className="text-xl text-white/60 leading-relaxed mb-8">
              Potential clients are attracted to firms with higher star ratings. The impact of bad reviews cannot be overstated: fewer clients, less money, and slower growth.
            </p>
            <p className="text-white/80 text-lg font-medium mb-8">
              Use the calculator to see the real cost of your current rating.
            </p>
            <button className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-white/90 transition-all">
              Stop Losing Revenue <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <RevenueCalculator />
        </div>
      </section>

      {/* Guarantee Section */}
      <section id="guarantee" className="px-6 md:px-12 py-32 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
            Only pay for successful removals.
          </h2>
          <p className="text-xl text-white/60 leading-relaxed mb-10">
            We only charge for the reviews we succeed in removing. Our team fights tirelessly to defend your firm from defamatory and disparaging reviews with absolutely zero risk to you.
          </p>
          <button className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all">
            Start Your Risk-Free Removal
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 md:px-12 py-32 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group bg-zinc-900/40 border border-white/5 p-8 rounded-3xl hover:bg-zinc-900/60 transition-colors">
            <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-16">
              <EyeOff className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-medium text-white/50 mb-2 uppercase tracking-wider">Service</h3>
            <h4 className="text-2xl font-medium mb-4">Immediate Removal</h4>
            <p className="text-white/60 leading-relaxed mb-8">
              Utilizing experience from thousands of removals, we navigate Google&apos;s complex process with industry-leading speed and success rates.
            </p>
          </div>

          <div className="group bg-zinc-900/40 border border-white/5 p-8 rounded-3xl hover:bg-zinc-900/60 transition-colors">
            <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-16">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-medium text-white/50 mb-2 uppercase tracking-wider">Service</h3>
            <h4 className="text-2xl font-medium mb-4">Meticulous Tracking</h4>
            <p className="text-white/60 leading-relaxed mb-8">
              Our experts check your listings daily to ensure that any new defamatory reviews are handled and escalated immediately.
            </p>
          </div>

          <div className="group bg-zinc-900/40 border border-white/5 p-8 rounded-3xl hover:bg-zinc-900/60 transition-colors">
            <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-16">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-medium text-white/50 mb-2 uppercase tracking-wider">Service</h3>
            <h4 className="text-2xl font-medium mb-4">Nonstop Effort</h4>
            <p className="text-white/60 leading-relaxed mb-8">
              We never stop working to get your reviews down, no matter how much work it takes. Completely done for you.
            </p>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-white/90 transition-all">
            Get a Free Review Audit
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-40 bg-white text-black text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-sm font-medium text-black/50 uppercase tracking-widest mb-6">Reputation Warrior</h2>
          <h3 className="text-5xl md:text-7xl font-medium tracking-tight mb-12 leading-tight">
            Take control of your<br />firm&apos;s reputation.
          </h3>
          <button className="bg-black text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-black/90 transition-all hover:scale-105 active:scale-95">
            Book a Free Consultation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <Link href="/" className="text-2xl tracking-tight block mb-2" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
            ReputationWarrior
          </Link>
          <p className="text-white/40 text-sm">© 2026 Reputation Warrior.<br />All Rights Reserved.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-8 md:gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-medium text-white/50 mb-1">Legal</h4>
            <Link href="/privacy" className="text-sm text-white/80 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-white/80 hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
