"use client";

import { useCart } from "@/context/CartContext";
import { useEffect } from "react";

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, removeFromCart, updateQuantity, totalPrice } = useCart();

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [setIsCartOpen]);

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[99] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-950 z-[100] shadow-2xl flex flex-col transform transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-primary/10">
          <h2 className="text-xl font-black serif-heading text-primary uppercase tracking-widest">Your Cart</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-slate-400 hover:text-primary transition-colors flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
              <span className="material-symbols-outlined text-6xl mb-4 opacity-20">shopping_cart</span>
              <p className="font-light tracking-wide">Your cart is completely empty.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-8 text-primary font-bold text-xs uppercase tracking-[0.2em] hover:text-accent transition-colors underline underline-offset-4"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-start gap-4 pb-6 border-b border-primary/5 group">
                <div className="flex-1">
                  <div className="text-[9px] font-bold text-accent uppercase tracking-widest mb-1">{item.category || "Service"}</div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight mb-3 pr-4">{item.name}</h3>
                  <div className="text-primary font-black lg:text-lg">₹{item.price.toLocaleString("en-IN")}</div>
                </div>
                <div className="flex flex-col items-end justify-between h-full gap-4">
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500/50 hover:text-red-500 transition-colors p-1"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                  <div className="flex items-center bg-slate-50 dark:bg-slate-900 rounded-md border border-slate-200 dark:border-slate-800">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="h-8 w-8 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors rounded-l-md"
                    >-</button>
                    <span className="text-xs font-bold w-6 text-center select-none">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="h-8 w-8 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors rounded-r-md"
                    >+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-primary/10 bg-slate-50 dark:bg-slate-900/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Subtotal</span>
              <span className="text-3xl font-black text-primary">₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
            <a 
              href="/checkout"
              className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-accent hover:-translate-y-1 hover:shadow-xl transition-all shadow-md shadow-primary/20"
            >
              Secure Checkout
              <span className="material-symbols-outlined text-sm">lock</span>
            </a>
          </div>
        )}
      </div>
    </>
  );
}
