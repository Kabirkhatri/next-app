"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";

interface HeaderProps {
  transparent?: boolean;
}

export default function Header({ transparent = false }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled || !transparent 
          ? "bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-xl border-b border-primary/5 py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <Link href="/" className="block transition-transform hover:scale-105">
            <svg 
              className={`h-8 md:h-10 w-auto ${(!isScrolled && transparent) ? "text-white" : "text-[#424da1] dark:text-white"}`} 
              viewBox="0 0 595.3 151.9" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M142.7,114.2l-12-26.8-27.4-61.3h-25.6l-40.1,89.4h26.8l5.9-14.7h40l5.9,14.7h27.1l-.6-1.3ZM78.9,79.6l11.5-28.5,11.4,28.5h-22.9Z" fill="currentColor"/>
              <path d="M206.6,81.8c-4.1-2.8-10-4.8-17.6-6-.9-.2-2.1-.4-3.7-.6-3.6-.5-6.1-.9-7.4-1.3-4.8-.9-7.1-2.3-7.1-4,0-2.9,4.6-4.3,13.8-4.3s8.1.5,12.8,1.5c4.7,1,8.6,2.3,11.7,3.8v-20.8c-9.6-3.3-20.6-5-33-5s-19.7,1.9-25.8,5.8c-6.1,3.9-9.2,8.8-9.2,14.7s2.2,10.5,6.4,13.5c4.3,3,10.2,5,17.6,6.1.2,0,.3,0,.4,0,.1,0,.3,0,.4,0s.3,0,.4,0c0,0,.2,0,.4,0,6.2.9,10.5,1.7,12.8,2.4,2.4.7,3.5,1.8,3.5,3.4,0,3.1-4.6,4.6-13.9,4.6s-19.7-2.9-28.2-8.6l12,26.8c1.5.3,3,.6,4.7.9,7.2,1.3,13.4,2,18.5,2,11.6,0,20.6-2,27-5.9,6.4-4,9.6-9.4,9.6-16.4s-2.1-10.1-6.2-12.9Z" fill="currentColor"/>
              <path d="M220.5,115.3V28.4h28.7v36h.8l1.3-2.4c3.1-6.9,6.8-11.6,11.3-14.1,4.5-2.5,10.6-3.7,18.3-3.7s10.2,1,15.5,2.9l-2.4,21c-3.9-2.6-9.1-4-15.6-4s-14.4,2.9-17.9,8.6l-.4.5.6.5c4.3-2.6,8.7-4,13.4-4s10.8,1.2,13.4,3.6c2.6,2.4,4.7,6.2,6.3,11.4l4.7,14.6c1.6,5.5,4,10.8,7.2,16h-33c-2.8-3.8-5-8.9-6.6-15.3l-2.6-10.1c-1.1-4.1-3.2-6.1-6.1-6.1s-3.1.7-4.5,2l-3.7,6v23.5h-28.7Z" fill="currentColor"/>
              <path d="M384.3,38.5c-8.8-8.4-19.9-12.6-33.3-12.6h-37.8v89.4c16-8.7,27.3-.6,40,0,12.1.6,22.6-4.5,31.1-12.9,8.8-8.5,13.1-19.2,13.1-32.2s-4.4-23.5-13.1-31.9ZM364.4,81.4c-3,2.9-6.3,4.4-9.6,4.4s-.8,0-1.1,0c-.8,0-2.3-.3-3.8-.6-2.4-.4-5.1-1-8.1-1.3v-28.4h10.7c5.1,0,9,1.4,12,4.3,2.9,2.8,4.2,6.1,4.2,10.6s-1.3,8-4.3,11Z" fill="currentColor"/>
              <path d="M534.6,29.6c2.6-2.5,5.7-3.7,9.6-3.7s7,1.2,9.6,3.7,3.8,5.5,3.8,9.1-1.3,6.6-3.8,9.1c-2.6,2.5-5.7,3.7-9.6,3.7s-7-1.2-9.6-3.7c-2.6-2.5-3.8-5.5-3.8-9.1s1.3-6.6,3.8-9.1Z" fill="#e9b121"/>
              <rect x="531.6" y="59.4" width="25.2" height="55.9" fill="currentColor"/>
              <path d="M407.7,111.6c2.6,2.5,5.7,3.7,9.6,3.7s7-1.2,9.6-3.7,3.8-5.5,3.8-9.1-1.3-6.6-3.8-9.1c-2.6-2.5-5.7-3.7-9.6-3.7s-7,1.2-9.6,3.7c-2.6,2.5-3.8,5.5-3.8,9.1s1.3,6.6,3.8,9.1Z" fill="#e9b121"/>
              <rect x="404.7" y="25.9" width="25.2" height="55.9" fill="currentColor"/>
              <path d="M440.5,61.4c0-10,3.3-18.5,9.9-25.3,6.6-6.8,15-10.2,25.1-10.2s22.2,4.9,28.9,14.7h.4l15.3-12.9h3.1v60.8c0,10.4-4.3,19.3-12.8,26.6-8.6,7.3-20.1,11-34.6,11s-11.3-.6-17.8-1.8c-6.5-1.2-11.8-2.7-16.1-4.6l5.1-21.3c7.8,4.3,16.4,6.4,25.8,6.4s13.9-1.8,18.6-6.5c4.7-4.6,6.5-10.7,6.5-17.2v-.2h-1.1c-1.3,5.9-6.9,15.3-25,15.2-9.3,0-16.8-3.2-22.6-9.5-5.8-6.3-8.7-14.7-8.7-25.2ZM471.5,73.5c3.1,3.2,6.9,4.9,11.5,4.9s8.6-1.6,11.7-4.9c3.1-3.3,4.7-7.3,4.7-11.9s-1.5-8.8-4.6-11.9c-3.1-3.2-6.9-4.8-11.6-4.8s-8.6,1.6-11.7,4.9c-3.1,3.2-4.7,7.2-4.7,12s1.6,8.6,4.7,11.9Z" fill="currentColor"/>
            </svg>
          </Link>
        </div>
        
        <nav className="hidden items-center gap-10 md:flex">
          <Link 
            className={`relative text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full ${
              (!isScrolled && transparent) ? "text-white" : "text-slate-900 dark:text-white"
            }`} 
            href="/"
          >
            Home
          </Link>
          <Link 
            className={`relative text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full ${
              (!isScrolled && transparent) ? "text-white" : "text-slate-900 dark:text-white"
            }`} 
            href="/services"
          >
            Services
          </Link>
          <Link 
            className={`relative text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full ${
              (!isScrolled && transparent) ? "text-white" : "text-slate-900 dark:text-white"
            }`} 
            href="/portfolio"
          >
            Portfolio
          </Link>
          <Link 
            className={`relative text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full ${
              (!isScrolled && transparent) ? "text-white" : "text-slate-900 dark:text-white"
            }`} 
            href="/contact"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <button 
            className={`relative flex items-center p-2 transition-transform hover:scale-110 ${
              (!isScrolled && transparent) ? "text-white" : "text-slate-900 dark:text-white"
            }`}
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
          >
            <span className="material-symbols-outlined text-2xl">shopping_cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-accent text-[8px] md:text-[9px] font-black text-primary shadow-sm animate-fade-in-up">
                {totalItems}
              </span>
            )}
          </button>

          <a href="/services" className="hidden rounded-full border border-primary/20 bg-primary px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-primary hover:shadow-lg hover:shadow-primary/20 md:block">
            Get Started
          </a>
          
          <button 
            className={`md:hidden p-2 transition-colors ${
              (!isScrolled && transparent) ? "text-white" : "text-slate-900 dark:text-white"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 top-[72px] z-40 w-full bg-background-light dark:bg-background-dark p-6 transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col gap-8">
          <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Home</Link>
          <Link href="/services" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Services</Link>
          <Link href="/portfolio" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Portfolio</Link>
          <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Contact</Link>
          <a href="/services" className="mt-4 block text-center rounded-full bg-primary py-4 text-sm font-black uppercase tracking-widest text-white">
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}
