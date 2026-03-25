"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function VerifyPaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("order_id");
  
  const { clearCart } = useCart();
  const [status, setStatus] = useState<"verifying" | "success" | "failed">("verifying");
  const [message, setMessage] = useState("Verifying your secure transaction...");

  useEffect(() => {
    if (!orderId) {
      setStatus("failed");
      setMessage("Invalid order confirmation. No order ID found in the URL.");
      return;
    }

    const verifyPayment = async () => {
      try {
        const response = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId })
        });
        
        const data = await response.json();

        if (response.ok && data.status === "SUCCESS") {
          setStatus("success");
          setMessage("Your transaction was successful! We have received your payment.");
          clearCart(); // Empty local storage cart!
        } else {
          setStatus("failed");
          setMessage(data.message || "Your payment could not be verified automatically.");
        }
      } catch (err: any) {
        setStatus("failed");
        setMessage("An error occurred trying to contact our verification servers.");
      }
    };

    verifyPayment();
  }, [orderId, clearCart]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
      {status === "verifying" && (
        <div className="animate-pulse">
          <span className="material-symbols-outlined text-primary text-6xl mb-6 spin-slow inline-block">autorenew</span>
          <h1 className="text-3xl font-black serif-heading text-primary mb-4">Verifying Payment</h1>
          <p className="text-slate-500">{message}</p>
        </div>
      )}

      {status === "success" && (
        <div className="bg-green-50 dark:bg-green-900/10 p-12 rounded-2xl border border-green-200 dark:border-green-900 shadow-xl">
          <span className="material-symbols-outlined text-green-500 text-7xl mb-6">verified</span>
          <h1 className="text-4xl font-black serif-heading text-slate-900 dark:text-white mb-4">Payment Successful!</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-light max-w-xl mx-auto mb-8">{message}</p>
          <div className="flex font-mono bg-white dark:bg-slate-950 px-6 py-3 rounded-lg w-max mx-auto shadow-inner text-sm border border-slate-100 dark:border-slate-800 mb-10">
            Order ID: {orderId}
          </div>
          <button onClick={() => router.push('/')} className="bg-primary text-white font-black text-[10px] uppercase tracking-[0.2em] px-10 py-4 rounded-full hover:bg-accent transition-all">
            Return Home
          </button>
        </div>
      )}

      {status === "failed" && (
        <div className="bg-red-50 dark:bg-red-900/10 p-12 rounded-2xl border border-red-200 dark:border-red-900 shadow-xl">
          <span className="material-symbols-outlined text-red-500 text-7xl mb-6">error</span>
          <h1 className="text-4xl font-black serif-heading text-slate-900 dark:text-white mb-4">Payment Failed</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-light max-w-xl mx-auto mb-10">{message}</p>
          <button onClick={() => router.push('/checkout')} className="bg-primary text-white font-black text-[10px] uppercase tracking-[0.2em] px-10 py-4 rounded-full hover:bg-accent transition-all">
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default function VerifyPaymentPage() {
  return (
    <>
      <Header transparent={false} />
      <Suspense fallback={<div className="min-h-screen"></div>}>
        <VerifyPaymentContent />
      </Suspense>
      <Footer />
    </>
  );
}
