import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-primary/5 py-20 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between gap-16">
          <div className="max-w-xs">
            <svg 
              className="h-8 w-auto mb-8 text-[#424da1] dark:text-white" 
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
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Excellence in strategy and branding since 1984. Curating the future by honoring the precision of the past.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3 lg:gap-24">
            <div>
              <h5 className="mb-6 text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white font-display">Studio</h5>
              <ul className="flex flex-col gap-4 text-sm text-slate-500 dark:text-slate-400">
                <li><Link className="transition-colors hover:text-primary" href="#">About Us</Link></li>
                <li><Link className="transition-colors hover:text-primary" href="/services">Our Process</Link></li>
                <li><Link className="transition-colors hover:text-primary" href="#">Portfolio</Link></li>
                <li><Link className="transition-colors hover:text-primary" href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="mb-6 text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white font-display">Contact</h5>
              <address className="not-italic flex flex-col gap-4 text-sm text-slate-500 dark:text-slate-400">
                <span>Vadodara, BHARAT</span>
                <span>+91 87586 01000</span>
                <Link className="transition-colors hover:text-primary" href="mailto:hello@askdigi.in">hello@askdigi.in</Link>
              </address>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h5 className="mb-6 text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white font-display">Legal</h5>
              <ul className="flex flex-col gap-4 text-sm text-slate-500 dark:text-slate-400">
                <li><Link className="transition-colors hover:text-primary" href="#">Privacy Policy</Link></li>
                <li><Link className="transition-colors hover:text-primary" href="#">Terms of Use</Link></li>
                <li><Link className="transition-colors hover:text-primary" href="#">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col items-center justify-between border-t border-slate-100 pt-10 dark:border-slate-800 sm:flex-row">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
            © 2026 Algorion Development. - Askdigi
          </p>
          <div className="mt-4 flex items-center gap-2 sm:mt-0">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Inspired by</span>
            <img alt="D-art signature" className="h-3 opacity-20 dark:invert" src="data:image/png;base64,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" />
          </div>
        </div>
      </div>
    </footer>
  );
}
