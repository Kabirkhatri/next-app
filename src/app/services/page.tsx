"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WebsitePricing from "@/components/WebsitePricing";
import { useCart } from "@/context/CartContext";

export default function ServicesPage() {
  const { addToCart } = useCart();
  return (
    <>
      <Header transparent={false} />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-16">
        {/* Hero Section */}
        <div className="mb-20 text-center">
          <span className="text-accent font-bold tracking-[0.4em] uppercase text-[10px]">Excellence Guaranteed</span>
          <h1 className="text-5xl md:text-7xl font-black serif-heading text-primary mt-6 mb-8 uppercase">Our Professional Services</h1>
          <p className="text-slate-500 dark:text-slate-400 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Premium, structured solutions tailored for modern businesses with a timeless touch.
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-12"></div>
        </div>

        {/* Section 1: Branding & Design */}
        <section className="mb-32">
          <div className="flex items-center gap-6 mb-12 border-b border-primary/10 pb-6">
            <span className="material-symbols-outlined text-accent text-4xl">brush</span>
            <h2 className="text-4xl font-black serif-heading text-primary">Branding &amp; Design</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-8 items-stretch">
            {/* Package 1 */}
            <div className="bg-white dark:bg-slate-900 p-8 border-t-4 border-accent shadow-xl rounded-lg hover-gold-animate border border-primary/5 flex flex-col">
              <h3 className="text-xs font-bold mb-2 text-slate-500 dark:text-slate-400 uppercase tracking-[0.3em]">Starter</h3>
              <div className="text-4xl xl:text-5xl font-black text-primary mb-2">₹3,999</div>
              <div className="text-sm text-accent mb-8 font-medium">For Basic Pack</div>
              <ul className="space-y-4 mb-10 text-slate-600 dark:text-slate-300 font-light text-sm flex-grow">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>3 Logo design options</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Customized logo</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>2 Revisions (font + color)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Final (CDR + PNG + JPEG + PDF)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>3 – 4 working days</span></li>
              </ul>
              <button onClick={() => addToCart({id: 'brand-starter', name: 'Branding - Starter', price: 3999, category: 'Branding & Design'})} className="w-full mt-auto py-4 border-2 border-primary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all">Select Package</button>
            </div>
            
            {/* Package 2 (Highlighted) */}
            <div className="bg-primary text-white p-8 border-4 border-accent shadow-2xl rounded-xl relative md:scale-105 z-10 transition-transform hover:scale-[1.07] flex flex-col">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-primary text-[9px] font-black px-6 py-2 rounded-full uppercase tracking-[0.3em] whitespace-nowrap">Most Popular</div>
              <h3 className="text-xs font-bold mb-2 mt-2 text-white/70 uppercase tracking-[0.3em]">Growth</h3>
              <div className="text-4xl xl:text-5xl font-black text-white mb-2">₹8,999</div>
              <div className="text-sm text-accent mb-8 font-medium">For Business Pack</div>
              <ul className="space-y-4 mb-10 text-white/80 font-light text-sm flex-grow">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>3-4 Logo design options</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Customized logo</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>4 revision (Fonts + color)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Business Card Design</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Letterhead design</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Envelop Design</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Logo Reveal Video (5-7 second)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Final (CDR / PDF / JPEG / PNG)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>4-5 working days</span></li>
              </ul>
              <button onClick={() => addToCart({id: 'brand-growth', name: 'Branding - Growth', price: 8999, category: 'Branding & Design'})} className="w-full mt-auto py-4 bg-accent text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-white hover:text-primary transition-all shadow-lg">Select Package</button>
            </div>

            {/* Package 3 */}
            <div className="bg-white dark:bg-slate-900 p-8 border-t-4 border-accent shadow-xl rounded-lg hover-gold-animate border border-primary/5 flex flex-col">
              <h3 className="text-xs font-bold mb-2 text-slate-500 dark:text-slate-400 uppercase tracking-[0.3em]">Premium</h3>
              <div className="text-4xl xl:text-5xl font-black text-primary mb-2">₹14,999</div>
              <div className="text-sm text-accent mb-8 font-medium">For Corporate Pack</div>
              <ul className="space-y-4 mb-10 text-slate-600 dark:text-slate-300 font-light text-sm flex-grow">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>4 – 5 logo design options</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Customized Logo</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>4 – 5 revision (Fonts + Shape)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Business Card Design</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Letterhead design</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Envelop</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Brand Guideline</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Logo reveal video( 5-8 seconds)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>ID card design</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Final (CDR / PDF / JPEG / PNG)</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>4 – 5 working days</span></li>
              </ul>
              <button onClick={() => addToCart({id: 'brand-premium', name: 'Branding - Premium', price: 14999, category: 'Branding & Design'})} className="w-full mt-auto py-4 border-2 border-primary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all">Select Package</button>
            </div>
          </div>

        </section>

        {/* Section 2: Marketing Strategy */}
        <section className="mb-32">
          <div className="flex items-center gap-6 mb-12 border-b border-primary/10 pb-6">
            <span className="material-symbols-outlined text-accent text-4xl">trending_up</span>
            <h2 className="text-4xl font-black serif-heading text-primary">Marketing Strategy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-8 items-stretch">
            {/* Package 1 */}
            <div className="bg-white dark:bg-slate-900 p-8 border-t-4 border-accent shadow-xl rounded-lg hover-gold-animate border border-primary/5 flex flex-col">
              <h3 className="text-xs font-bold mb-2 text-slate-500 dark:text-slate-400 uppercase tracking-[0.3em]">Starter</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl xl:text-5xl font-black text-primary">₹6,999</span>
                <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">/month</span>
              </div>
              <div className="text-sm text-accent mb-8 font-medium pb-8 border-b border-slate-100 dark:border-slate-800 whitespace-nowrap">Instagram + Facebook</div>
              <ul className="space-y-4 mb-10 text-slate-600 dark:text-slate-300 font-light text-sm flex-grow">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>2 reels + 2 posts per week</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Only strategy</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Calendar &ndash; extra charges</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Influencer &ndash; extra charges</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Occasional post &ndash; 250 / post</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>3 -4 working days</span></li>
              </ul>
              <button onClick={() => addToCart({id: 'mkt-starter', name: 'Marketing - Starter', price: 6999, category: 'Marketing Strategy'})} className="w-full mt-auto py-4 border-2 border-primary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all">Select Package</button>
            </div>
            
            {/* Package 2 (Highlighted) */}
            <div className="bg-primary text-white p-8 border-4 border-accent shadow-2xl rounded-xl relative md:scale-105 z-10 transition-transform hover:scale-[1.07] flex flex-col">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-primary text-[9px] font-black px-6 py-2 rounded-full uppercase tracking-[0.3em] whitespace-nowrap">Most Popular</div>
              <h3 className="text-xs font-bold mb-2 mt-2 text-white/70 uppercase tracking-[0.3em]">Growth</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl xl:text-5xl font-black text-white">₹9,999</span>
                <span className="text-white/70 text-sm font-medium">/month</span>
              </div>
              <div className="text-sm text-accent mb-8 font-medium pb-8 border-b border-white/20 whitespace-nowrap">Instagram + Facebook</div>
              <ul className="space-y-4 mb-10 text-white/80 font-light text-sm flex-grow">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>2 reels + 3 posts + occasional per week</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Content Calendar</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Brand Strategy</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Brand research</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>Influencer &ndash; extra charges</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-lg shrink-0">check_circle</span> <span>4-5 working days</span></li>
              </ul>
              <button onClick={() => addToCart({id: 'mkt-growth', name: 'Marketing - Growth', price: 9999, category: 'Marketing Strategy'})} className="w-full mt-auto py-4 bg-accent text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-white hover:text-primary transition-all shadow-lg">Select Package</button>
            </div>

            {/* Package 3 */}
            <div className="bg-white dark:bg-slate-900 p-8 border-t-4 border-accent shadow-xl rounded-lg hover-gold-animate border border-primary/5 flex flex-col">
              <h3 className="text-xs font-bold mb-2 text-slate-500 dark:text-slate-400 uppercase tracking-[0.3em]">Premium</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl xl:text-5xl font-black text-primary">₹13,999</span>
                <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">/month</span>
              </div>
              <div className="text-sm text-accent mb-8 font-medium pb-8 border-b border-slate-100 dark:border-slate-800 whitespace-nowrap">Instagram + facebook</div>
              <ul className="space-y-4 mb-10 text-slate-600 dark:text-slate-300 font-light text-sm flex-grow">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>3 reels + 4 posts +occasional per week</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Social media management</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Content calendar</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Brand Strategy</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Brand research</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>Influencer &ndash; extra charges</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>4-5 working days</span></li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-lg shrink-0">check_circle</span> <span>LinkedIn 3000 / month</span></li>
              </ul>
              <button onClick={() => addToCart({id: 'mkt-premium', name: 'Marketing - Premium', price: 13999, category: 'Marketing Strategy'})} className="w-full mt-auto py-4 border-2 border-primary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all">Select Package</button>
            </div>
          </div>

          <div className="mt-12 bg-primary/5 dark:bg-slate-900 rounded-2xl p-8 border border-primary/10 text-center">
            <h3 className="text-xl font-bold text-primary mb-8 flex items-center justify-center gap-3">
              <span className="material-symbols-outlined text-accent">extension</span>
              Platform Add-ons
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
                <svg viewBox="0 0 24 24" className="w-10 h-10 mb-3 drop-shadow-sm fill-[#0A66C2]">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-widest text-[10px]">LinkedIn</div>
                <div className="text-xl font-black text-primary">₹3,000<span className="text-sm font-normal text-slate-500 dark:text-slate-400">/mo</span></div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
                <img src="https://cdn.simpleicons.org/snapchat/FFFC00" alt="Snapchat logo" className="w-10 h-10 mb-3 drop-shadow-sm transition-transform hover:scale-110" />
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-widest text-[10px]">Snapchat</div>
                <div className="text-xl font-black text-primary">₹2,500<span className="text-sm font-normal text-slate-500 dark:text-slate-400">/mo</span></div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
                <img src="https://cdn.simpleicons.org/youtube/FF0000" alt="YouTube logo" className="w-10 h-10 mb-3 drop-shadow-sm transition-transform hover:scale-110" />
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-widest text-[10px]">YouTube</div>
                <div className="text-xl font-black text-primary">₹750-1,500<span className="text-sm font-normal text-slate-500 dark:text-slate-400">/video</span></div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-1">
                <img src="https://cdn.simpleicons.org/x/111111" alt="X logo" className="w-10 h-10 mb-3 dark:invert drop-shadow-sm transition-transform hover:scale-110" />
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-2 uppercase tracking-widest text-[10px]">X (Twitter)</div>
                <div className="text-xl font-black text-primary">₹3,000<span className="text-sm font-normal text-slate-500 dark:text-slate-400">/mo</span></div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 py-4 px-6 rounded-lg md:flex md:w-max mx-auto shadow-md border border-slate-200 dark:border-slate-700">
            All packages Include onboarding call &bull; Monthly performance report &bull; Revisions included &bull; Cancel anytime
          </div>
        </section>
        <WebsitePricing />

        {/* SEO Section */}
        <section className="bg-slate-50 dark:bg-slate-950 py-32 px-6 lg:px-10 border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-16">
              <span className="material-symbols-outlined text-accent text-5xl mb-6 inline-block">search_insights</span>
              <h2 className="serif-heading text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">Search Engine Optimization</h2>
              <p className="max-w-2xl mx-auto text-lg font-light text-slate-500 dark:text-slate-400">
                Dominate the search results and drive high-intent organic traffic directly to your brand.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:px-10">
              {/* Basic SEO */}
              <div className="bg-white dark:bg-slate-900 p-10 md:p-12 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl transition-transform hover:-translate-y-2 relative overflow-hidden group flex flex-col">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400 mb-4">Basic</h3>
                <div className="text-5xl font-black text-primary mb-2">₹8,000<span className="text-lg font-medium text-slate-500 dark:text-slate-400">/month</span></div>
                <p className="text-slate-500 dark:text-slate-400 mb-10 font-light text-sm">Essential optimization to build your initial search footprint.</p>
                <ul className="space-y-4 mb-10 text-slate-600 dark:text-slate-300 font-light text-sm flex-grow">
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-xl shrink-0">check_circle</span> <span>Keyword Research &amp; Tracking</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-xl shrink-0">check_circle</span> <span>On-Page SEO Optimization</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-500 text-xl shrink-0">check_circle</span> <span>Monthly Performance Report</span></li>
                </ul>
                <button onClick={() => addToCart({id: 'seo-basic', name: 'SEO - Basic', price: 8000, category: 'Search Engine Optimization'})} className="w-full mt-auto py-4 border-2 border-primary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all">Get Started</button>
              </div>

              {/* Premium SEO */}
              <div className="bg-primary p-10 md:p-12 rounded-2xl border flex flex-col border-accent shadow-2xl transition-transform hover:-translate-y-2 relative overflow-hidden group md:scale-105 z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
                <div className="absolute top-6 right-6 bg-accent text-primary text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] whitespace-nowrap">Most Popular</div>
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-white/70 mb-4">Premium</h3>
                <div className="text-5xl font-black text-white mb-2">₹12,000<span className="text-lg font-medium text-white/70">/month</span></div>
                <p className="text-white/80 mb-10 font-light text-sm">Aggressive growth strategy for dominating competitive search landscapes.</p>
                <ul className="space-y-4 mb-10 text-white/80 font-light text-sm flex-grow">
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-xl shrink-0">check_circle</span> <span>Advanced Keyword Strategy</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-xl shrink-0">check_circle</span> <span>Deep On-Page &amp; Technical SEO</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-xl shrink-0">check_circle</span> <span>High-Authority Backlink Building</span></li>
                  <li className="flex items-start gap-3"><span className="material-symbols-outlined text-green-400 text-xl shrink-0">check_circle</span> <span>Competitor Analysis &amp; Tracking</span></li>
                </ul>
                <button onClick={() => addToCart({id: 'seo-premium', name: 'SEO - Premium', price: 12000, category: 'Search Engine Optimization'})} className="w-full mt-auto py-4 bg-accent text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-white hover:text-primary transition-all shadow-lg">Upgrade Now</button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mb-16">
          <div className="bg-gradient-premium rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-grain"></div>
            <div className="relative z-10">
              <h2 className="serif-heading text-4xl md:text-5xl font-black text-white mb-6">Ready to Elevate Your Brand?</h2>
              <p className="mx-auto max-w-xl text-lg font-light text-slate-200 mb-10">
                Let&apos;s discuss which package fits your vision best.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a href="/services" className="bg-accent hover:bg-white text-primary font-black uppercase tracking-[0.2em] text-[10px] px-12 py-5 rounded-full transition-all inline-block">
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
