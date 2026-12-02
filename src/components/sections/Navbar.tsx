import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ClipboardCheck, FileCheck, Menu, Phone, ShieldCheck, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Compliance', href: '#compliance' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openDrawer = () => {
    if (drawerRef.current && !drawerRef.current.open) {
      drawerRef.current.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }
    setDrawerOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled ? 'glass-panel py-3' : 'bg-white/70 backdrop-blur-sm py-4'
        }`}
      >
        <div className="section-container flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 min-h-[44px]">
            <div className="bg-emerald-900 p-2 rounded-lg shrink-0">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg leading-tight text-emerald-950 tracking-tight">
                NORTH GREEN
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
                Environmental Consultancy
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-700" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-emerald-700 transition-colors min-h-[44px] inline-flex items-center"
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary text-sm gap-2">
              Request Audit <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="ng-mobile-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-300 text-slate-900 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      <dialog
        id="ng-mobile-drawer"
        ref={drawerRef}
        closedby="any"
        data-lenis-prevent
        aria-label="Mobile navigation"
        className="ng-drawer"
        onCancel={closeDrawer}
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
      >
        <div className="flex flex-col justify-between min-h-full p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-emerald-200/20 pb-5">
            <span className="font-heading font-bold text-lg tracking-wide text-emerald-100">
              NORTH GREEN
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-emerald-200/30 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-8 flex flex-col gap-3" aria-label="Mobile directory">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeDrawer}
                className="py-3 border-b border-emerald-200/15 text-2xl font-heading font-semibold text-white hover:text-emerald-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-emerald-200/20 pt-5 space-y-3 text-sm text-emerald-100/85">
            <p className="text-xs uppercase tracking-widest text-emerald-300 font-semibold">
              DENR-EMB Region 2 Desk
            </p>
            <a
              href="tel:09773671727"
              className="inline-flex items-center gap-2 font-semibold text-white min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-emerald-300" /> 0977 367 1727
            </a>
          </div>
        </div>
      </dialog>

      <nav className="ng-handheld-dock" aria-label="Handheld quick navigation">
        <a href="#services" className="ng-dock-item">
          <FileCheck className="w-4 h-4" />
          <span>Permits</span>
        </a>
        <a href="#compliance" className="ng-dock-item">
          <ClipboardCheck className="w-4 h-4" />
          <span>Protocol</span>
        </a>
        <a href="#contact" className="ng-dock-item ng-dock-item--cta">
          <span>Request Audit</span>
        </a>
      </nav>
    </>
  );
}
