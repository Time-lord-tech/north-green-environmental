import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import ServicesBento from './components/sections/ServicesBento';
import ComplianceRoadmap from './components/sections/ComplianceRoadmap';
import AuditContact from './components/sections/AuditContact';
import Footer from './components/sections/Footer';

function App() {
  const [selectedPermit, setSelectedPermit] = useState('');

  useEffect(() => {
    const lenis = new Lenis();
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-950">
      <Navbar />
      <main>
        <Hero />
        <ServicesBento onSelectPermit={setSelectedPermit} />
        <ComplianceRoadmap />
        <AuditContact
          selectedPermit={selectedPermit}
          onSelectPermit={setSelectedPermit}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
