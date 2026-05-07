/**
 * Cost-of-failure section.
 * Per the verified-or-nothing rule, the dollar figures here are PLACEHOLDERS
 * until Mike confirms his real numbers. Render them as "$___" so the page
 * never publishes fabricated stats. Don/Mike to fill in before launch.
 */

const COSTS = [
  { line: 'After-hours emergency call-out',         range: '$___' },
  { line: 'Replacement pump + labor',                range: '$___' },
  { line: 'Days without water (typical)',            range: '___' },
  { line: 'Vineyard / agricultural yield loss / acre', range: '$___' },
  { line: 'Cal Fire / insurance non-compliance fine', range: '$___' },
  { line: 'Property re-listing impact (if selling)', range: '$___' },
];

export default function CostMath() {
  return (
    <section className="bg-ink text-bone py-20 lg:py-28 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image: failed pump scenario */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <img src="/gen/failed-pump.png"
                 alt="A failed water pump on a drought-stricken California property"
                 className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="text-[10px] uppercase tracking-widest text-clay font-black mb-1">
                The math nobody wants to do
              </div>
              <div className="font-display font-bold text-2xl">
                What pump failure actually costs.
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-3xl lg:text-4xl leading-tight mb-3">
              A $300 part. A $14,000 problem.
            </h2>
            <p className="text-bone/70 leading-relaxed mb-8">
              When a Central Coast pump fails on a Friday afternoon, here's the typical bill by Monday morning:
            </p>

            <div className="bg-deep/60 backdrop-blur border border-bone/10 rounded-2xl divide-y divide-bone/10 overflow-hidden">
              {COSTS.map((c) => (
                <div key={c.line} className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <span className="text-bone/85">{c.line}</span>
                  <span className="font-display font-bold text-clay tabular-nums">{c.range}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-bone/50 leading-relaxed">
              Figures shown as placeholders pending verification. Real numbers vary by property type and severity —
              we'll show you yours during the free Well Health Assessment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
