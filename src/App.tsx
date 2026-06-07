import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  FileCheck, 
  ShieldCheck, 
  Leaf, 
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import Lenis from 'lenis';

// IMPORTED UI COMPONENTS (Copy-Paste Pipeline)
import { Marquee } from './components/ui/marquee';
import { BentoGrid, BentoGridItem } from './components/ui/bento-grid';
import { NeonGradientCard } from './components/ui/neon-gradient-card';

const services = [
  {
    title: "Licensing & Permitting",
    description: "End-to-end processing of ECC, CNC, and Discharge Permits.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-300 items-center justify-center"><FileCheck className="w-12 h-12 text-emerald-700" /></div>,
    icon: <ShieldCheck className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "Monitoring & Reporting",
    description: "Robust preparation and filing of SMR and CMR to keep you penalty-free.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-amber-100 to-amber-300 items-center justify-center"><TrendingUp className="w-12 h-12 text-amber-700" /></div>,
    icon: <TrendingUp className="h-4 w-4 text-emerald-600" />,
  },
  {
    title: "Waste Management Strategy",
    description: "Advanced advisory for industrial and hazardous waste compliance.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-slate-100 to-slate-300 items-center justify-center"><Leaf className="w-12 h-12 text-slate-700" /></div>,
    icon: <Leaf className="h-4 w-4 text-emerald-600" />,
  }
];

const roadmapSteps = [
  { step: "01", title: "Site Assessment & Document Audit", desc: "We review your facility's operational footprint against current DENR-EMB parameters." },
  { step: "02", title: "Strategy & Plan formulation", desc: "Drafting the Environmental Impact Assessment (EIA) or mitigation plans tailored to your specific industry." },
  { step: "03", title: "Liaison & Public Scoping", desc: "Managing community relations and engaging with local government units for smooth project endorsement." },
  { step: "04", title: "Application & Defense", desc: "Defending the technical merits of the project to the environmental review committee." },
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth Scroll Init
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // Navbar Scroll detection
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax Setup
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <div className="relative min-h-screen bg-slate-50 overflow-x-hidden selection:bg-emerald-200 selection:text-emerald-900">
      
      <div className="fixed inset-0 z-0 noise-bg mix-blend-overlay pointer-events-none opacity-40"></div>

      {/* NAVIGATION */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'}`}>
        <div className="section-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-900 p-2 rounded-md shrink-0">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg leading-tight text-emerald-900 tracking-tight">NORTH GREEN</span>
              <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Environmental Consultancy</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-700">
            <a href="#services" className="hover:text-emerald-600 transition-colors">Services</a>
            <a href="#compliance" className="hover:text-emerald-600 transition-colors">Compliance</a>
            <a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a>
            <a href="#contact" className="btn-primary py-2.5 px-5 text-sm">Request Audit <ArrowRight className="w-4 h-4 ml-2" /></a>
          </div>
          <button className="md:hidden p-2 text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading font-bold text-emerald-900">Services</a>
            <a href="#compliance" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading font-bold text-emerald-900">Compliance Process</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading font-bold text-emerald-900">Contact Us</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary mt-4">Consultation Request</a>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="content-z relative pt-32 lg:pt-40">
        
        {/* HERO SECTION - MAGIC UI INSPIRED */}
        <section className="section-container relative min-h-[85vh] flex items-center mb-12 overflow-hidden">
          {/* Animated Glow behind hero text */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-400/20 rounded-full blur-[100px] -z-10 animate-pulse pointer-events-none"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
            <div className="z-10 max-w-2xl px-4 lg:px-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold mb-6 shadow-sm border border-emerald-200"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></div>
                DENR-EMB Accredited Consultancy
              </motion.div>
              
              <motion.h1 
                className="text-5xl lg:text-7xl font-heading font-bold text-slate-900 leading-[1.1] tracking-tight mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Securing Your Future Through <span className="text-emerald-700 relative inline-block">
                  Ironclad
                  <motion.svg className="absolute -bottom-2 left-0 w-full h-3 text-amber-500" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <motion.path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.8 }}/>
                  </motion.svg>  
                </span> Compliance.
              </motion.h1>
              
              <motion.p 
                className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed font-body"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                The trusted partner for industrial and critical infrastructure in Region 2. We navigate the complexities of environmental law so you can focus on scale.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <a href="#compliance" className="btn-primary text-lg">
                  View Roadmap
                </a>
              </motion.div>

              <motion.div className="mt-12 flex items-center gap-4 text-sm font-semibold text-slate-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>
                <Award className="w-5 h-5 text-amber-500" />
                <span>Managed by Prose Castaneda • Region 2 Experts</span>
              </motion.div>
            </div>

            <div className="relative h-[500px] lg:h-[700px] w-full rounded-2xl overflow-hidden shadow-2xl lg:translate-x-8 border-4 border-white">
              <motion.div style={{ y: heroY, width: '100%', height: '120%' }} className="absolute -top-[10%]">
                 <img src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2670&auto=format&fit=crop" alt="Industrial environmental facility" className="object-cover w-full h-full grayscale-[10%] brightness-105" />
                <div className="absolute inset-0 bg-emerald-900/5 mix-blend-multiply"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUST MARQUEE (Magic UI Pattern) */}
        <section className="bg-white border-y border-slate-200 py-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white z-10 pointer-events-none"></div>
          <div className="text-center mb-6">
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Trusted by Region 2 Infrastructure</span>
          </div>
          <Marquee className="max-w-[100vw]" pauseOnHover>
             {[
               "Ilagan Medical Center", 
               "San Mariano Water Treatment", 
               "Regional Hemodialysis Center", 
               "North Luzon Development", 
               "Isabela Power Corp",
               "SM City Ilagan Env."
             ].map((client, i) => (
                <div key={i} className="flex items-center gap-2 px-8 py-2 rounded-xl bg-slate-50 border border-slate-100 mx-4 font-heading font-bold text-slate-800 shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                  <Building2 className="w-5 h-5 text-emerald-600" />
                  {client}
                </div>
             ))}
          </Marquee>
        </section>

        {/* SERVICES / ACETERNITY BENTO GRID */}
        <section id="services" className="section-container mb-32 pt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">The Compliance Suite</h2>
            <h3 className="text-4xl font-heading font-bold text-slate-900 mb-4">Complete Environmental Risk Mitigation</h3>
          </div>

          <BentoGrid className="max-w-4xl mx-auto">
            {services.map((item, i) => (
              <BentoGridItem
                key={i}
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
                className={i === 0 || i === 3 ? "md:col-span-2" : ""}
              />
            ))}
          </BentoGrid>
        </section>

        {/* ROADMAP WITH NEON CARDS */}
        <section id="compliance" className="bg-slate-900 text-white py-32 relative overflow-hidden mb-32">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-slate-900 to-slate-900"></div>
          
          <div className="section-container relative z-10">
            <div className="max-w-xl mb-16 text-center mx-auto">
              <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-3">Our Protocol</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">The Compliance Roadmap</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {roadmapSteps.map((step, idx) => (
                <NeonGradientCard key={idx} className="bg-slate-800 border-emerald-500/20 hover:border-emerald-500 text-white dark">
                  <h4 className="text-xl font-heading font-bold text-emerald-50 mb-2 border-b border-emerald-900/30 pb-2">
                    <span className="text-emerald-400 mr-2">{step.step}.</span>{step.title}
                  </h4>
                  <p className="text-slate-300 font-medium">{step.desc}</p>
                </NeonGradientCard>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-container mb-32">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 grid lg:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16">
              <h2 className="text-3xl font-heading font-bold text-slate-900 mb-2">Request Document Audit</h2>
              <p className="text-slate-500 mb-8 font-medium">Leave your details and our senior compliance officer will reach out within 24 hours.</p>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">First Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900" placeholder="Juan" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900" placeholder="Dela Cruz" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Facility / Company Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900" placeholder="City Medical Inc." />
                </div>
                <button className="w-full btn-primary mt-4 py-4 text-lg">Send Inquiry securely</button>
              </form>
            </div>

            <div className="bg-emerald-900 text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
               {/* Decorative circle */}
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-emerald-800 rounded-full opacity-50 pointer-events-none"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-heading font-bold mb-6">Contact Details</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-lg mb-1">Headquarters</p>
                      <p className="text-emerald-100/80 font-medium">Pablo Apostol St.<br/>Calamagui 2nd, Ilagan City<br/>Isabela, Philippines, 3300</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-emerald-400 shrink-0" />
                    <p className="text-emerald-100/80 font-medium">0977 367 1727</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-emerald-400 shrink-0" />
                    <p className="text-emerald-100/80 font-medium">info.ngecsp@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 relative z-10">
        <div className="section-container flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="font-heading font-bold text-slate-200">North Green Environmental</span>
          </div>
          <div className="text-sm font-medium">
            &copy; {new Date().getFullYear()} North Green Environmental Consultancy and Services Provider.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
