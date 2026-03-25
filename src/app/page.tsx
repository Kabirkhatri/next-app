import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header transparent={true} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex h-screen w-full items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img 
              alt="Vintage workspace" 
              className="animate-smooth-scale h-full w-full object-cover grayscale brightness-[0.35]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsujjRKvGubCELJilTcsC7588uY-R8m2f2YtOywNY1w9tgUBrET_xRo-Y6OdDiM_vNS44mIAvepdzCRIijN_w4FXsGdwio6kLaosqKzaJihmpzSuvtq0GgDqRuK-nA2nOSJxapSHF1Kk8zrTM_56xutaRnCVhAJQ-Dw8cL8s7JLAWYsvm6hJ25NRsE1_cT92mGGIf6eBAaunRiyKe3M2QP2JHE9WVg6GkcOjrLy9Zujy-xdPVe8bVIZcbc8modWUR8M45Y3KXI4qgd"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/20 to-background-dark/80"></div>
          </div>
          <div className="relative z-10 w-full max-w-6xl px-6 text-center">
            <div className="animate-fade-in-up mb-8">
            </div>
            <h1 className="serif-heading mb-8 text-6xl font-black leading-[1.1] text-white md:text-8xl lg:text-9xl">
              <span className="reveal-container animate-fade-in-up block">Classic Strategy.</span>
              <span className="reveal-container animate-fade-in-up block text-gradient-gold italic">Modern Execution.</span>
            </h1>
            <p className="animate-fade-in-up mx-auto max-w-2xl text-lg font-light leading-relaxed text-slate-300 md:text-xl">
              A boutique consultancy curating heritage-grade branding and elite storytelling for the discerning modern brand.
            </p>
            <div className="animate-fade-in-up mt-12 flex flex-wrap justify-center gap-6">
              <a href="/portfolio" className="group relative overflow-hidden bg-white px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-primary transition-all hover:text-white inline-block">
                <span className="relative z-10">View Portfolio</span>
                <div className="absolute inset-0 z-0 translate-y-full bg-primary transition-transform duration-300 group-hover:translate-y-0"></div>
              </a>
            </div>
          </div>
        </section>

        {/* Editorial About Section */}
        <section className="relative overflow-hidden bg-slate-50 px-6 py-32 dark:bg-slate-900 lg:px-10 lg:py-48">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 lg:grid-cols-12">
            <div className="relative order-2 lg:order-1 lg:col-span-6">
              <div className="relative z-20 aspect-[4/5] overflow-hidden rounded-lg layered-image-shadow">
                <img 
                  alt="Branding and logo design process" 
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" 
                  src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80"
                />
              </div>
              <div className="absolute -right-8 -top-8 z-10 aspect-square w-48 overflow-hidden rounded-lg bg-accent p-8 lg:w-64">
                <span className="serif-heading text-8xl font-black text-white/20">H</span>
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-primary">The Studio</h5>
              <h2 className="serif-heading mb-10 text-5xl font-black leading-tight text-slate-900 dark:text-white md:text-6xl lg:text-7xl">
                We believe in the power of <span className="text-primary italic">Timelessness.</span>
              </h2>
              <div className="space-y-8">
                <p className="text-xl font-light leading-relaxed text-slate-700 dark:text-slate-200">
                  We operate at the intersection of bold strategy and cutting-edge digital execution. Our team doesn&apos;t just build brands; we engineer scalable digital growth for modern enterprises.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Services Grid */}
        <section className="bg-slate-50 dark:bg-slate-950 py-32 px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 items-end gap-10">
              <div>
                <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Capabilities</h5>
                <h2 className="serif-heading text-5xl font-black leading-tight text-slate-900 dark:text-white md:text-6xl">
                  Boutique Services. <br/><span className="text-primary italic">Global Impact.</span>
                </h2>
              </div>
              <p className="max-w-md text-lg font-light text-slate-500 dark:text-slate-400">
                From immersive digital platforms to holistic brand systems, we partner with forward-thinking enterprises to elevate their presence and accelerate growth.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Brand Identity", icon: "architecture", desc: "Comprehensive brand positioning and identity systems for modern enterprises." },
                { title: "Digital Products", icon: "terminal", desc: "High-performance platforms and intuitive interfaces engineered for scale." },
                { title: "Creative Storytelling", icon: "palette", desc: "Engaging multimedia content that turns complex ideas into compelling visuals." },
                { title: "Growth Marketing", icon: "trending_up", desc: "Data-driven strategies designed to maximize your reach and conversion." }
              ].map((service, i) => (
                <div key={i} className="bg-white dark:bg-slate-900/80 p-10 hover-gold-animate rounded-lg h-full border border-primary/10">
                  <span className="material-symbols-outlined mb-8 text-4xl text-accent">{service.icon}</span>
                  <h3 className="serif-heading mb-4 text-2xl font-bold text-slate-900 dark:text-white">{service.title}</h3>
                  <p className="font-light text-slate-500 dark:text-slate-400">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global CTA */}
        <section className="relative overflow-hidden py-32 px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="bg-gradient-premium rounded-2xl p-12 md:p-24 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grain opacity-10"></div>
              <div className="relative z-10">
                <h2 className="serif-heading text-4xl md:text-6xl font-black text-white mb-8">
                  Ready to Craft Your <span className="text-accent italic">Legacy?</span>
                </h2>
                <p className="mx-auto max-w-xl text-xl font-light text-slate-200 mb-12">
                  Take the first step toward a timeless digital presence. Let&apos;s build something that lasts decades, not just seasons.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <a href="/services" className="bg-accent hover:bg-white text-primary font-black uppercase tracking-[0.2em] text-[10px] px-12 py-5 rounded-full transition-all inline-block">
                    Start a Project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
