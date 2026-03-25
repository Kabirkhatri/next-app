"use client";

import React, { useState } from 'react';
import { useCart } from "@/context/CartContext";

type Package = {
  name: string;
  price: string;
  features: { [key: string]: string | boolean };
};

const staticPackages: Package[] = [
  { name: "Basic", price: "₹4,000", features: { domain: true, server: "500 MB", pages: "5", form: "1", slider: "2", email: "2", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: false, seo: false } },
  { name: "Silver", price: "₹5,000", features: { domain: true, server: "1 GB", pages: "10", form: "2", slider: "4", email: "3", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: false, seo: false } },
  { name: "Gold", price: "₹8,000", features: { domain: true, server: "2 GB", pages: "20", form: "3", slider: "5", email: "4", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: false, seo: false } },
  { name: "Platinum", price: "₹10,500", features: { domain: true, server: "3 GB", pages: "30", form: "4", slider: "6", email: "5", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: true, seo: true } }
];

const dynamicPackages: Package[] = [
  { name: "Basic", price: "₹6,000", features: { domain: true, server: "500 MB", pages: "5", form: "1", slider: "2", email: "2", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: false, seo: false } },
  { name: "Silver", price: "₹9,000", features: { domain: true, server: "1 GB", pages: "10", form: "2", slider: "4", email: "3", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: false, seo: false } },
  { name: "Gold", price: "₹11,000", features: { domain: true, server: "2 GB", pages: "20", form: "3", slider: "5", email: "4", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: false, seo: false } },
  { name: "Platinum", price: "₹13,500", features: { domain: true, server: "3 GB", pages: "30", form: "4", slider: "6", email: "5", responsive: true, social: true, analytics: true, map: true, businessReg: true, chat: true, seo: true } }
];

const featureLabels = [
  { key: "domain", label: "Domain (Free 1 year) (.com/.in/.co.in) (upto 500 rupee)" },
  { key: "server", label: "Hosting Space (Free 6 month)" },
  { key: "pages", label: "Pages" },
  { key: "form", label: "Form" },
  { key: "slider", label: "Slider" },
  { key: "email", label: "Business Email Ids" },
  { key: "responsive", label: "Responsive Mobile/Tablet Friendly" },
  { key: "social", label: "Social Media Link (FB, LinkedIn, Twitter, G+)" },
  { key: "analytics", label: "Google Analytics Report" },
  { key: "map", label: "Google Map" },
  { key: "businessReg", label: "Google Business Registration" },
  { key: "chat", label: "Online Chat" },
  { key: "seo", label: "SEO" }
];

const creativePackages = [
  { name: "Silver", price: "₹17,000", features: { hosting: true, server: "1 GB", pages: "5-10 Pages" } },
  { name: "Gold", price: "₹20,000", features: { hosting: true, server: "1 GB", pages: "20-30 Pages" } }
];

const creativeFeatureLabels = [
  { key: "hosting", label: "Hosting (Free 6 months)" },
  { key: "server", label: "Hosting Space (Free 6 month)" },
  { key: "pages", label: "Pages" }
];

const addons = [
  { requirement: "Form", price: "₹400" },
  { requirement: "Page", price: "₹500" },
  { requirement: "Email", price: "₹500" },
  { requirement: "Online Chat", price: "₹1000" },
  { requirement: "Google Map", price: "₹500" },
  { requirement: "Analytical Reports", price: "₹1000" }
];

export default function WebsitePricing() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<'static' | 'dynamic' | 'creative'>('static');

  const renderCheckValue = (value: string | boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <span className="material-symbols-outlined text-green-500">check_circle</span>
      ) : (
        <span className="material-symbols-outlined text-red-500">cancel</span>
      );
    }
    return <span className="font-semibold text-slate-800 dark:text-slate-200">{value}</span>;
  };

  const renderTable = (packages: Package[], labels: {key: string, label: string}[]) => (
    <div className="overflow-x-auto pb-6">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr>
            <th className="p-4 border-b-2 border-slate-200 dark:border-slate-700 text-slate-500 font-bold uppercase text-xs tracking-wider">Features</th>
            {packages.map((pkg, i) => (
              <th key={i} className="p-4 border-b-2 border-slate-200 dark:border-slate-700 text-center">
                <div className="text-xl font-black text-primary">{pkg.name}</div>
                <div className="text-accent text-lg font-bold mt-1">{pkg.price}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((label, rowIndex) => (
            <tr key={label.key} className={rowIndex % 2 === 0 ? "bg-slate-50/50 dark:bg-slate-800/20" : ""}>
              <td className="p-4 border-b border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-600 dark:text-slate-400">
                {label.label}
              </td>
              {packages.map((pkg, i) => (
                <td key={i} className="p-4 border-b border-slate-100 dark:border-slate-800 text-center">
                  {renderCheckValue(pkg.features[label.key])}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="p-4 border-slate-100 dark:border-slate-800"></td>
            {packages.map((pkg, i) => {
              const priceNum = parseInt(pkg.price.replace(/[^0-9]/g, ''));
              return (
              <td key={i} className="p-4 text-center border-slate-100 dark:border-slate-800">
                <button 
                  onClick={() => addToCart({
                    id: `web-${activeTab}-${pkg.name.toLowerCase().replace(/\s+/g, '-')}`, 
                    name: `Website (${activeTab}) - ${pkg.name}`, 
                    price: priceNum, 
                    category: 'Website Development'
                  })}
                  className="w-full mt-4 py-3 bg-accent text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-primary hover:text-white transition-all shadow-sm"
                >
                  Select Package
                </button>
              </td>
            )})}
          </tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <section className="mb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-primary/10 pb-6">
        <div>
          <span className="material-symbols-outlined text-accent text-4xl mb-4 block">web</span>
          <h2 className="text-4xl font-black serif-heading text-primary">Website Development</h2>
        </div>
        <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-lg w-max shadow-inner">
          <button 
            onClick={() => setActiveTab('static')}
            className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeTab === 'static' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
          >
            Static
          </button>
          <button 
            onClick={() => setActiveTab('dynamic')}
            className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeTab === 'dynamic' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
          >
            Dynamic
          </button>
          <button 
            onClick={() => setActiveTab('creative')}
            className={`px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeTab === 'creative' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
          >
            Creative
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-primary/5 p-2 mb-10 overflow-hidden">
        {activeTab === 'static' && renderTable(staticPackages, featureLabels)}
        {activeTab === 'dynamic' && renderTable(dynamicPackages, featureLabels)}
        {activeTab === 'creative' && renderTable(creativePackages, creativeFeatureLabels)}
      </div>

      <div className="bg-primary/5 dark:bg-slate-900 rounded-2xl p-8 border border-primary/10 text-center">
        <h3 className="text-xl font-bold text-primary mb-8 flex items-center justify-center gap-3">
          <span className="material-symbols-outlined text-accent">extension</span>
          Additional Add-ons
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {addons.map((addon, i) => {
            const priceNum = parseInt(addon.price.replace(/[^0-9]/g, ''));
            return (
              <div key={i} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center flex flex-col justify-between transition-transform hover:-translate-y-1 gap-3">
                <div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{addon.requirement}</div>
                  <div className="text-xl font-black text-primary">{addon.price}</div>
                </div>
                <button 
                  onClick={() => addToCart({
                    id: `addon-${addon.requirement.toLowerCase().replace(/\s+/g, '-')}`, 
                    name: `Add-on: ${addon.requirement}`, 
                    price: priceNum, 
                    category: 'Website Add-on'
                  })}
                  className="w-full py-2 bg-primary/10 text-primary hover:bg-primary hover:text-white text-[10px] font-black uppercase tracking-[0.2em] rounded transition-all mt-auto"
                >
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
