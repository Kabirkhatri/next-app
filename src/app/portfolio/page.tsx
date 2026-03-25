import Header from "@/components/Header";
import Footer from "@/components/Footer";

const projects = [
  {
    id: 1,
    name: "Algorion Development",
    category: "Brand Identity",
    description: "A clean, modern brand identity for a tech-driven analytics platform. Featuring an interlinked orbital mark symbolizing algorithmic exploration.",
    tags: ["Logo Design", "Brand Identity", "Tech"],
    logo: "/algorion-logo.png",
    bg: "from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900",
    accent: "#f97316",
  },
  {
    id: 2,
    name: "Popica",
    category: "Branding & Packaging",
    description: "A fun, quirky and vibrant brand for a gourmet popcorn company. Bold bubble letterforms and a playful mascot capture the youthful spirit of the brand.",
    tags: ["Logo Design", "Mascot", "Food & Beverage"],
    logo: "/popica-logo.png",
    bg: "from-red-50 to-yellow-50 dark:from-slate-800 dark:to-slate-900",
    accent: "#c0392b",
  },
  {
    id: 3,
    name: "RK Yaarizz",
    category: "Brand Identity & Tagline",
    description: "An energetic and community-driven brand for a food & entertainment destination. Bold typography paired with a warm, welcoming identity — Food. Friends. Fun.",
    tags: ["Logo Design", "Brand Identity", "F&B"],
    logo: "/yaarizz-logo.png",
    bg: "from-blue-50 to-orange-50 dark:from-slate-800 dark:to-slate-900",
    accent: "#2563eb",
  },
  {
    id: 4,
    name: "Motivaa",
    category: "Traditional Decor",
    description: "A refined and structurally inspired brand mark for a traditional decor company, capturing the essence of classic architecture and precise craftsmanship through interlocking geometric rings.",
    tags: ["Logo Design", "Branding", "Decor"],
    logo: "/traditional-decor-logo.png",
    bg: "from-emerald-50 to-teal-50 dark:from-slate-800 dark:to-slate-900",
    accent: "#10b981",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="flex-1">

        {/* Hero */}
        <section className="bg-slate-50 dark:bg-slate-950 pt-40 pb-28 px-6 lg:px-10 text-center">
          <div className="mx-auto max-w-3xl">
            <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-primary">Our Work</h5>
            <h1 className="serif-heading text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-8">
              Projects We&apos;re <span className="text-primary italic">Proud Of.</span>
            </h1>
            <p className="text-lg font-light text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              From bold brand identities to immersive digital experiences — here's a glimpse into what we've built for our clients.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="bg-white dark:bg-slate-900 py-24 px-6 lg:px-10">
          <div className="mx-auto max-w-7xl grid grid-cols-1 gap-10 md:gap-14">
            {projects.map((project, i) => (
              <div
                key={project.id}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${project.bg} border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-500`}
              >
                <div className={`grid grid-cols-1 md:grid-cols-2 items-center gap-0 ${i % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  {/* Logo display */}
                  <div className="flex items-center justify-center p-14 md:p-20 bg-white/60 dark:bg-slate-950/40 min-h-[280px]">
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      className="max-h-40 max-w-xs w-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Details */}
                  <div className="p-10 md:p-14 flex flex-col justify-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-primary mb-4 block">{project.category}</span>
                    <h2 className="serif-heading text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-5 leading-tight">{project.name}</h2>
                    <p className="text-slate-600 dark:text-slate-400 font-light text-base leading-relaxed mb-8">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-10">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-widest bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Corner accent */}
                <div
                  className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-10 blur-2xl transition-all duration-500 group-hover:opacity-20 group-hover:scale-150"
                  style={{ background: project.accent }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-50 dark:bg-slate-950 py-28 px-6 lg:px-10 text-center border-t border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-2xl">
            <h2 className="serif-heading text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
              Ready to Build Your <span className="text-primary italic">Brand?</span>
            </h2>
            <p className="text-lg font-light text-slate-500 dark:text-slate-400 mb-10">
              Let&apos;s create something iconic together. Get in touch and let&apos;s start crafting your brand story.
            </p>
            <a
              href="/services"
              className="inline-block bg-primary text-white text-[10px] font-black uppercase tracking-[0.25em] px-12 py-5 rounded-full hover:bg-accent hover:text-primary transition-all shadow-lg shadow-primary/20"
            >
              Start a Project
            </a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
