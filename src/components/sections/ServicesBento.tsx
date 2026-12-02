import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck,
  Leaf,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { BentoGrid, BentoGridItem } from '../ui/bento-grid';

export type ComplianceService = {
  id: string;
  permitCode: string;
  title: string;
  description: string;
  spanWide?: boolean;
  gradient: string;
  iconColor: string;
  iconType: 'permit' | 'report' | 'waste' | 'pco';
  checklist: string[];
};

const complianceServices: ComplianceService[] = [
  {
    id: 'licensing',
    permitCode: 'ECC / CNC / DP',
    title: 'Licensing & Permitting',
    description:
      'End-to-end preparation, technical scoping, and DENR-EMB processing for Environmental Compliance Certificates (ECC), CNCs, PTO, and Wastewater Discharge Permits.',
    spanWide: true,
    gradient: 'from-emerald-100 to-emerald-200',
    iconColor: 'text-emerald-800',
    iconType: 'permit',
    checklist: [
      'Initial Environmental Examination (IEE) Checklist & EIA reports',
      'Certificate of Non-Coverage (CNC) online filing & verification',
      'Permit to Operate (PTO) Air Pollution Source Installations',
      'Wastewater Discharge Permit (DP) & effluent testing coordination',
    ],
  },
  {
    id: 'monitoring',
    permitCode: 'SMR / CMR',
    title: 'Monitoring & Reporting',
    description:
      'Timely quarterly Self-Monitoring Reports (SMR) and semi-annual Compliance Monitoring Reports (CMR) that keep facilities audit-ready and penalty-free.',
    gradient: 'from-amber-100 to-amber-200',
    iconColor: 'text-amber-800',
    iconType: 'report',
    checklist: [
      'Quarterly SMR portal submission & technical verification',
      'Semi-annual Compliance Monitoring Report (CMR) drafting',
      'Ambient air, noise, and water laboratory sampling coordination',
      'ECC condition matrix tracking and renewal reminders',
    ],
  },
  {
    id: 'waste',
    permitCode: 'RA 6969',
    title: 'Waste Management Strategy',
    description:
      'Structured hazardous and industrial waste advisory covering segregation, accredited hauler coordination, and treatment compliance.',
    gradient: 'from-slate-100 to-slate-200',
    iconColor: 'text-slate-800',
    iconType: 'waste',
    checklist: [
      'Hazardous Waste Generator (HWG) ID registration',
      'Permit to Transport (PTT) & Manifest System compliance',
      'Healthcare & industrial waste storage room compliance review',
      'Accredited TSD treater & transporter documentation',
    ],
  },
  {
    id: 'pco-advisory',
    permitCode: 'DAO 2014-02',
    title: 'PCO Support & Compliance Audits',
    description:
      'Pollution Control Officer (PCO) accreditation assistance, pre-inspection gap audits, and regulatory defense for new or expanding Region 2 facilities.',
    spanWide: true,
    gradient: 'from-teal-100 to-emerald-200',
    iconColor: 'text-teal-900',
    iconType: 'pco',
    checklist: [
      'Category A & B PCO accreditation documentation support',
      'Pre-DENR inspection facility walkthrough & gap remediation',
      'Notice of Violation (NOV) technical response & corrective action plans',
      'Multi-year compliance roadmap for industrial expansions',
    ],
  },
];

type ServicesBentoProps = {
  onSelectPermit: (permitLabel: string) => void;
};

export default function ServicesBento({ onSelectPermit }: ServicesBentoProps) {
  const [selectedService, setSelectedService] = useState<ComplianceService | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = (service: ComplianceService) => {
    setSelectedService(service);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeModal = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setSelectedService(null);
  };

  const renderHeaderIcon = (svc: ComplianceService) => {
    const cls = `w-11 h-11 ${svc.iconColor}`;
    if (svc.iconType === 'permit') return <FileCheck className={cls} />;
    if (svc.iconType === 'report') return <TrendingUp className={cls} />;
    if (svc.iconType === 'waste') return <Leaf className={cls} />;
    return <ClipboardCheck className={cls} />;
  };

  return (
    <section id="services" className="section-container py-20 sm:py-28">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs font-bold tracking-[0.24em] text-amber-700 uppercase mb-3">
          The Compliance Suite
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-900 mb-4">
          Complete Environmental Risk Mitigation
        </h2>
        <p className="text-slate-600 text-base">
          Select any compliance module below to inspect documentation scope and DENR-EMB deliverables.
        </p>
      </div>

      <BentoGrid className="max-w-5xl mx-auto">
        {complianceServices.map((item) => (
          <BentoGridItem
            key={item.id}
            title={item.title}
            description={item.description}
            className={item.spanWide ? 'md:col-span-2' : ''}
            onClick={() => openModal(item)}
            header={
              <div
                className={`flex flex-1 w-full min-h-[6.5rem] rounded-xl bg-gradient-to-br ${item.gradient} items-center justify-between px-6`}
              >
                {renderHeaderIcon(item)}
                <span className="px-3 py-1 rounded-full bg-white/85 text-xs font-bold tracking-wider text-slate-800">
                  {item.permitCode}
                </span>
              </div>
            }
            icon={<ShieldCheck className="h-4 w-4 text-emerald-700" />}
            footer={
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                Inspect Requirements <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            }
          />
        ))}
      </BentoGrid>

      <dialog
        ref={dialogRef}
        closedby="any"
        data-lenis-prevent
        aria-labelledby="ng-svc-dialog-title"
        className="ng-modal"
        onCancel={closeModal}
        onClose={() => setSelectedService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {selectedService && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-700 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                  {selectedService.permitCode} · DENR-EMB Region 2
                </p>
                <h3
                  id="ng-svc-dialog-title"
                  className="font-heading text-2xl sm:text-3xl font-bold text-white mt-1"
                >
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close permit checklist"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-600 text-white hover:bg-white hover:text-slate-900 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              {selectedService.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-emerald-400 font-bold mb-3">
                Key Scope &amp; Filings Covered
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {selectedService.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-700 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                className="min-h-[44px] px-5 rounded-xl border border-slate-600 text-sm text-slate-200 hover:border-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectPermit(selectedService.title);
                  closeModal();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[44px] px-6 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                Request Audit for This Scope
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
