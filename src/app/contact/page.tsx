import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header transparent={false} />
      
      {/* Hero Section */}
      <section className="relative h-[500px] w-full flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950">
          <img 
            alt="High-end architectural background" 
            className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale contrast-125" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkmDJm4JZklZtJU4gQzwzgniYJ5ek0DslXgn4J4YTg8G4iIQoDRSSkCgjpv-AXQ6-SeAePR1q7pnYtpw_1oL-RAKnpEFfz3eynIxMrb_5VltPiP5F2c-JbS3ZVhQwSaxFev5YBdbhPl4vOSFzHcN2sqUtCn_ld1omVOVK5GXEvokPgAAxcy54J--ctIs9IMJ3_lc1tLTSaiDPSgHGldMq5vc3DqtpOWYXJcWFaLddHNMsSu52LwvZBuhs7xjgWwjV7LOOYi2WP8kfs"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-light/20 to-background-light dark:via-background-dark/20 dark:to-background-dark"></div>
        <div className="relative z-10 max-w-4xl px-6">
          <span className="text-accent font-bold tracking-[0.5em] uppercase text-[10px] mb-8 block">Inquiries & Partnerships</span>
          <h1 className="text-6xl md:text-8xl serif-heading text-white mb-8 tracking-tight uppercase font-black">Let&apos;s Connect.</h1>
          <p className="text-slate-300 text-xl max-w-2xl mx-auto font-light leading-relaxed italic">
            Crafting excellence requires conversation. Reach out to discuss how we can elevate your vision.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-24">
        {/* Contact Info Sidebar */}
        <aside className="lg:col-span-4 space-y-20">
          <div>
            <h3 className="text-3xl serif-heading mb-8 flex items-center gap-4">
              Contact Details
              <span className="h-[1px] flex-grow bg-primary/10"></span>
            </h3>
            <div className="space-y-12 mt-12">
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/40 mb-4">Email Inquiry</p>
                <a className="text-xl font-medium border-b border-transparent group-hover:border-accent transition-all duration-300" href="mailto:hello@askdigi.in">hello@askdigi.in</a>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/40 mb-4">Voice Office</p>
                <p className="text-xl font-medium">+91 87586 01000</p>
              </div>
              <div className="group">
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/40 mb-4">Headquarters</p>
                <p className="text-xl font-medium leading-relaxed">
                  Vadodara, BHARAT
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-12 bg-white dark:bg-slate-900 border border-primary/5 rounded-xl shadow-2xl shadow-primary/5 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 opacity-[0.03] rotate-12">
              <span className="material-symbols-outlined text-[200px]">verified</span>
            </div>
            <h4 className="text-2xl serif-heading mb-6 italic text-primary">Priority Response</h4>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 font-light">
              Our leadership team reviews every inquiry. Expect a personalized response within one business day.
            </p>
            <div className="flex gap-4 mt-6">
              <a 
                href="https://wa.me/918758601000?text=what%20to%20make%20something%20iconic" 
                target="_blank" 
                rel="noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-slate-50 dark:bg-slate-800 border border-primary/10 text-primary dark:text-white hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Message Us</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Contact Form */}
        <div className="lg:col-span-8">
          <div className="bg-white dark:bg-slate-900 p-10 md:p-16 rounded-2xl shadow-sm border border-primary/5">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              <div className="col-span-1">
                <label className="block text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Full Name</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent focus:border-transparent h-16 rounded-lg px-6 transition-all text-lg font-light placeholder:text-slate-300 dark:placeholder:text-slate-600 outline-none" 
                  placeholder="e.g. Alexander Hamilton" 
                  type="text"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Professional Email</label>
                <input 
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent focus:border-transparent h-16 rounded-lg px-6 transition-all text-lg font-light placeholder:text-slate-300 dark:placeholder:text-slate-600 outline-none" 
                  placeholder="name@company.com" 
                  type="email"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Area of Interest</label>
                <select className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent focus:border-transparent h-16 rounded-lg px-6 transition-all text-lg font-light appearance-none outline-none cursor-pointer">
                  <option>Brand Identity Architecture</option>
                  <option>Strategic Marketing Consulting</option>
                  <option>Premium Public Relations</option>
                  <option>Enterprise Digital Transformation</option>
                  <option>Other Strategic Inquiry</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">The Brief</label>
                <textarea 
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-accent focus:border-transparent rounded-lg p-6 transition-all text-lg font-light placeholder:text-slate-300 dark:placeholder:text-slate-600 min-h-[200px] outline-none resize-none" 
                  placeholder="Tell us about your objectives and timeline..."
                ></textarea>
              </div>
              <div className="col-span-2 flex justify-end">
                <button 
                  className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-sm font-black uppercase tracking-[0.25em] text-[11px] flex items-center justify-center gap-4 hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-lg" 
                  type="submit"
                >
                  Dispatch Message
                  <span className="material-symbols-outlined text-lg">arrow_outward</span>
                </button>
              </div>
            </form>
          </div>
          
        </div>
      </main>

      <Footer />
    </>
  );
}
