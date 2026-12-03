const roadmapSteps = [
  {
    step: '1',
    title: 'Site Assessment & Document Audit',
    desc: "We review your facility's operational footprint and existing filings against current DENR-EMB Region 2 parameters.",
  },
  {
    step: '2',
    title: 'Strategy & Plan Formulation',
    desc: 'Drafting the Environmental Impact Assessment (EIA), IEE Checklist, or waste mitigation plan tailored to your industry.',
  },
  {
    step: '3',
    title: 'Liaison & Public Scoping',
    desc: 'Managing technical consultations and local government unit endorsements for smooth regulatory progress.',
  },
  {
    step: '4',
    title: 'Application & Committee Defense',
    desc: 'Submitting verified applications and defending technical merits before the environmental review committee.',
  },
];

export default function ComplianceRoadmap() {
  return (
    <section
      id="compliance"
      className="bg-slate-900 text-white py-24 sm:py-28 relative overflow-hidden"
    >
      <div className="section-container relative z-10">
        <div className="max-w-xl mb-14 text-center mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 text-white">
            The Compliance Roadmap
          </h2>
          <p className="text-slate-300 text-base">
            A disciplined four-phase approval sequence designed to eliminate filing delays and regulatory surprises.
          </p>
        </div>

        <ol className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {roadmapSteps.map((step) => (
            <li
              key={step.step}
              className="border-t border-emerald-400/35 pt-6 flex flex-col gap-3"
            >
              <h3 className="text-xl font-heading font-bold text-emerald-50">
                <span className="text-emerald-400 mr-2 tabular-nums">{step.step}.</span>
                {step.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
