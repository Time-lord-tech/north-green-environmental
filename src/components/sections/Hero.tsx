import { ArrowRight, Award, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Marquee } from '../ui/marquee';

const regionClients = [
  'Ilagan Medical Center',
  'San Mariano Water Treatment',
  'Regional Hemodialysis Center',
  'North Luzon Development',
  'Isabela Power Corp',
  'SM City Ilagan Env.',
];

export default function Hero() {
  return (
    <>
      <section
        id="top"
        className="section-container relative pt-28 sm:pt-36 pb-14 lg:pb-20"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          <div className="lg:col-span-6 z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-semibold mb-6 shadow-sm border border-emerald-200"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse shrink-0" aria-hidden="true" />
              <span>DENR-EMB Accredited Consultancy</span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-heading font-bold text-slate-900 leading-[1.14] tracking-tight mb-6"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Securing Your Future Through{' '}
              <span className="text-emerald-700 relative inline-block">
                Ironclad
                <svg
                  className="absolute -bottom-1 left-0 w-full h-2.5 text-amber-500"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 5 Q 50 15 100 5"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                  />
                </svg>
              </span>{' '}
              Compliance.
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl leading-relaxed font-body"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              The trusted environmental compliance partner for industrial, medical, and critical infrastructure facilities in Region 2. We navigate DENR-EMB regulations so your operations scale penalty-free.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <a href="#contact" className="btn-primary text-sm sm:text-base gap-2">
                <span>Request Document Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#compliance" className="btn-secondary text-sm sm:text-base">
                View Roadmap
              </a>
            </motion.div>

            <div className="mt-10 flex items-center gap-3 text-sm font-semibold text-slate-600">
              <Award className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Managed by Prose Castaneda · Region 2 Environmental Specialists</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] lg:aspect-[5/4] bg-emerald-950">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1600&auto=format&fit=crop"
                alt="Environmental compliance and industrial facility assessment in Region 2"
                width={1600}
                height={1066}
                fetchPriority="high"
                loading="eager"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl bg-white/94 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-3 border border-slate-200/80">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-emerald-800 font-bold">
                    Jurisdiction Coverage
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Isabela · Cagayan · Nueva Vizcaya · Quirino
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                  ECC · CNC · SMR
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST MARQUEE */}
      <section className="bg-white border-y border-slate-200 py-10 relative overflow-hidden">
        <div className="text-center mb-6 px-4">
          <span className="text-xs font-bold tracking-widest text-slate-500 uppercase">
            Trusted by Region 2 Infrastructure &amp; Facilities
          </span>
        </div>
        <Marquee className="w-full" pauseOnHover>
          {regionClients.map((client) => (
            <div
              key={client}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 mx-3 font-heading font-semibold text-slate-800 shadow-sm text-sm"
            >
              <Building2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{client}</span>
            </div>
          ))}
        </Marquee>
      </section>
    </>
  );
}
