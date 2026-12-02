import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <span className="font-heading font-bold text-slate-100">
            North Green Environmental
          </span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-wider text-slate-400" aria-label="Footer navigation">
          <a href="#services" className="hover:text-white transition-colors min-h-[44px] inline-flex items-center">Services</a>
          <a href="#compliance" className="hover:text-white transition-colors min-h-[44px] inline-flex items-center">Compliance</a>
          <a href="#contact" className="hover:text-white transition-colors min-h-[44px] inline-flex items-center">Request Audit</a>
        </nav>
        <p className="text-xs sm:text-sm text-center">
          &copy; {new Date().getFullYear()} North Green Environmental Consultancy and Services Provider.
        </p>
      </div>
    </footer>
  );
}
