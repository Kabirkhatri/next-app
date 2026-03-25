"use client";

import React, { useState, useEffect } from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
// @ts-ignore
import { load } from '@cashfreepayments/cashfree-js';

// Initialize globally to avoid reloads
let cashfree: any;

export default function CheckoutPage() {
  const { items, totalPrice, totalItems } = useCart();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    const initializeCashfree = async () => {
      try {
        cashfree = await load({ mode: "production" });
      } catch (error) {
        console.error("Cashfree SDK failed to load", error);
      }
    };
    initializeCashfree();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return alert("Your cart is empty. Please add items to proceed.");
    if (!formData.name || !formData.email || !formData.phone) return alert("Please fill all details.");

    setLoading(true);

    try {
      // 1. Create order on backend safely
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, customerDetails: formData })
      });
      const data = await response.json();

      if (!response.ok || !data.payment_session_id) {
        throw new Error(data.message || "Failed to generate payment session");
      }

      // 2. Trigger Cashfree JS checkout
      if (cashfree) {
        await cashfree.checkout({ paymentSessionId: data.payment_session_id });
      } else {
        alert("Payment gateway failed to initialize. Please refresh the page.");
      }
    } catch (error: any) {
      alert("Checkout Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header transparent={false} />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <h1 className="text-4xl font-black serif-heading text-primary mb-8 border-b border-primary/10 pb-6">Secure Checkout</h1>
          
          <form onSubmit={handleCheckout} className="space-y-8 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-primary/5">
            <h2 className="text-xl font-bold uppercase tracking-widest text-[#424da1]">Billing Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  required 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 h-14 rounded-lg px-4 focus:ring-2 focus:ring-accent outline-none transition-all" 
                  placeholder="E.g. Alexander Hamilton" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone Number</label>
                <input 
                  required 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 h-14 rounded-lg px-4 focus:ring-2 focus:ring-accent outline-none transition-all" 
                  placeholder="E.g. 9876543210" 
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                <input 
                  required 
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 h-14 rounded-lg px-4 focus:ring-2 focus:ring-accent outline-none transition-all" 
                  placeholder="contact@company.com" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading || items.length === 0}
              className="w-full mt-8 py-5 bg-primary text-white font-black text-sm uppercase tracking-[0.2em] rounded-xl hover:bg-accent hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>Processing...</>
              ) : (
                <>Pay Now via Cashfree <span className="material-symbols-outlined text-lg">lock</span></>
              )}
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
              <span className="material-symbols-outlined text-sm">verified_user</span> Payments securely processed by Cashfree
            </div>
          </form>
        </div>

        <aside className="lg:col-span-4 self-start sticky top-32">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-primary/10">
            <h2 className="text-lg font-black uppercase tracking-widest text-primary mb-6 flex items-center justify-between">
              Order Summary
              <span className="text-xs bg-primary text-white px-3 py-1 rounded-full">{totalItems} items</span>
            </h2>
            
            <div className="space-y-4 mb-8">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-start gap-4">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white pr-4">{item.name}</div>
                    <div className="text-xs text-slate-500">Qty: {item.quantity}</div>
                  </div>
                  <div className="font-black text-primary">₹{(item.price * item.quantity).toLocaleString("en-IN")}</div>
                </div>
              ))}
              {items.length === 0 && <p className="text-sm text-slate-400">No items selected.</p>}
            </div>

            <div className="border-t border-primary/10 pt-6">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Total</span>
                <span className="text-3xl font-black text-primary">₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <Footer />
    </>
  );
}
