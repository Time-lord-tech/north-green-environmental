import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

type AuditContactProps = {
  selectedPermit: string;
  onSelectPermit: (val: string) => void;
};

export default function AuditContact({
  selectedPermit,
  onSelectPermit,
}: AuditContactProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [facility, setFacility] = useState('');
  const [scope, setScope] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-container py-20 sm:py-28">
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 grid lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-10 md:p-14">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 mb-2">
            Request Document Audit
          </h2>
          <p className="text-slate-600 mb-8">
            Share your facility details and required DENR-EMB permits. Our senior compliance officer responds within 24 hours.
          </p>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl bg-emerald-950 text-white p-7 sm:p-8 space-y-4"
            >
              <CheckCircle2 className="w-11 h-11 text-emerald-400" />
              <h3 className="text-2xl font-heading font-bold">
                Audit Brief Logged for {facility}
              </h3>
              <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                Thank you, {firstName}. Your inquiry regarding{' '}
                <strong className="text-white">{selectedPermit || 'Environmental Compliance'}</strong>{' '}
                is ready. For urgent Region 2 filing deadlines, contact our Ilagan City desk directly.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:09773671727"
                  className="min-h-[44px] px-5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm inline-flex items-center gap-2 hover:bg-emerald-400 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call 0977 367 1727
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFirstName('');
                    setLastName('');
                    setEmail('');
                    setPhone('');
                    setFacility('');
                    setScope('');
                  }}
                  className="min-h-[44px] px-5 rounded-xl border border-emerald-200/35 text-sm font-semibold text-white hover:border-white cursor-pointer"
                >
                  Submit Another Facility
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ng-fname" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    First Name
                  </label>
                  <input
                    id="ng-fname"
                    type="text"
                    required
                    autoComplete="given-name"
                    enterKeyHint="next"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Juan"
                    className="ng-input"
                  />
                </div>
                <div>
                  <label htmlFor="ng-lname" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Last Name
                  </label>
                  <input
                    id="ng-lname"
                    type="text"
                    required
                    autoComplete="family-name"
                    enterKeyHint="next"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Dela Cruz"
                    className="ng-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ng-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Work Email
                  </label>
                  <input
                    id="ng-email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    enterKeyHint="next"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="compliance@company.com"
                    className="ng-input"
                  />
                </div>
                <div>
                  <label htmlFor="ng-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Contact Number
                  </label>
                  <input
                    id="ng-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09XX XXX XXXX"
                    className="ng-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ng-facility" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Facility / Company Name
                  </label>
                  <input
                    id="ng-facility"
                    type="text"
                    required
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={facility}
                    onChange={(e) => setFacility(e.target.value)}
                    placeholder="City Medical Inc."
                    className="ng-input"
                  />
                </div>
                <div>
                  <label htmlFor="ng-permit" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Compliance Scope
                  </label>
                  <select
                    id="ng-permit"
                    value={selectedPermit}
                    onChange={(e) => onSelectPermit(e.target.value)}
                    className="ng-select"
                  >
                    <option value="">Select permit or audit...</option>
                    <option value="Licensing & Permitting">ECC / CNC / Discharge Permit</option>
                    <option value="Monitoring & Reporting">SMR / CMR Quarterly Filing</option>
                    <option value="Waste Management Strategy">RA 6969 Hazardous Waste</option>
                    <option value="PCO Support & Compliance Audits">PCO Accreditation &amp; Audit</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ng-scope" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Project Location &amp; Compliance Notes
                </label>
                <textarea
                  id="ng-scope"
                  required
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="Municipality/City in Region 2, facility type, target submission timeline..."
                  className="ng-textarea"
                />
              </div>

              <button type="submit" className="w-full btn-primary mt-2 py-4 text-base cursor-pointer">
                Send Compliance Inquiry
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 bg-emerald-950 text-white p-6 sm:p-10 md:p-14 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-emerald-400 font-bold mb-2">
                Region 2 Headquarters
              </p>
              <h3 className="text-2xl font-heading font-bold">Contact Details</h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-base mb-1">Office Address</p>
                  <p className="text-emerald-100/85 text-sm sm:text-base leading-relaxed">
                    Pablo Apostol St.<br />
                    Calamagui 2nd, Ilagan City<br />
                    Isabela, Philippines, 3300
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-emerald-400 shrink-0" />
                <a
                  href="tel:09773671727"
                  className="text-emerald-100 hover:text-white font-semibold min-h-[44px] inline-flex items-center"
                >
                  0977 367 1727
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-emerald-400 shrink-0" />
                <a
                  href="mailto:info.ngecsp@gmail.com"
                  className="text-emerald-100 hover:text-white font-semibold min-h-[44px] inline-flex items-center break-all"
                >
                  info.ngecsp@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10 pt-6 border-t border-emerald-800/70 text-xs text-emerald-200/80">
            DENR-EMB Accredited Consultancy · Serving commercial, healthcare, and industrial projects across Cagayan Valley.
          </div>
        </div>
      </div>
    </section>
  );
}
