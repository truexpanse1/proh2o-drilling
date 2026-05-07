export default function Qualification() {
  const yes = [
    'Property owners on a well anywhere from Pismo Beach to San Simeon',
    '1+ acre rural properties — residential, agricultural, vineyard, or ranch',
    "You're tired of patchwork pump fixes and want it solved permanently",
    "You're building, expanding, or fire-hardening a property",
  ];
  const no = [
    'City-water customers — call your utility, not us',
    "DIY weekend warriors — we don't ship parts, we install patented systems",
    "Anyone outside the Central Coast — we'd love to help, but we serve our region only",
    'Lowest-bid shoppers — we are not the cheapest, on purpose',
  ];

  return (
    <section className="bg-water/5 py-20 lg:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-3">
            Before you go further
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight text-ink">
            Is the Smart Pump House right for you?
          </h2>
          <p className="mt-3 text-ink/70 text-lg max-w-2xl mx-auto">
            We'd rather you self-disqualify than waste a half-day driving out to a property where this isn't the right fit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border-l-4 border-leaf rounded-xl p-7 shadow-sm">
            <div className="text-leaf font-black text-sm uppercase tracking-widest mb-3">Who this is for</div>
            <ul className="space-y-3">
              {yes.map((line) => (
                <li key={line} className="flex gap-3 text-ink">
                  <span className="text-leaf font-black mt-0.5 shrink-0">✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border-l-4 border-clay rounded-xl p-7 shadow-sm">
            <div className="text-clay font-black text-sm uppercase tracking-widest mb-3">Who this is not for</div>
            <ul className="space-y-3">
              {no.map((line) => (
                <li key={line} className="flex gap-3 text-ink/80">
                  <span className="text-clay font-black mt-0.5 shrink-0">✗</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
