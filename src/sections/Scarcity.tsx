import { OFFER, BIZ } from '../lib/constants';

export default function Scarcity() {
  const claimed = OFFER.scarcityTotal - OFFER.scarcityRemaining;
  const pct = (claimed / OFFER.scarcityTotal) * 100;
  return (
    <section className="bg-deep text-bone py-20 lg:py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-15"
           style={{ backgroundImage: 'url(/photos/27857966_1948121321883704_2893951338683248787_n.jpg)',
                    backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-deep/95 to-deep" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-clay/20 border border-clay/40 text-clay font-black uppercase text-xs tracking-widest rounded-full px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-clay animate-pulse" />
          Limited release
        </div>
        <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight mb-6">
          Discounted price on the first {OFFER.scarcityTotal} Smart Pump House installations.
        </h2>
        <p className="text-bone/80 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          After the first {OFFER.scarcityTotal} are claimed, every Smart Pump House is at retail price.
          We track this manually — when {BIZ.ownerFirstName} books your install, your spot is locked.
        </p>

        {/* Scarcity counter */}
        <div className="max-w-md mx-auto bg-deep/50 backdrop-blur border border-bone/15 rounded-2xl p-6">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-xs uppercase tracking-widest text-bone/60">Claimed so far</span>
            <span className="font-display font-black text-clay text-2xl">
              {claimed} <span className="text-bone/40 text-base">/ {OFFER.scarcityTotal}</span>
            </span>
          </div>
          <div className="h-3 rounded-full bg-bone/10 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-clay to-bone transition-all duration-700"
                 style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-4 text-sm text-bone/70">
            <strong className="text-bone">{OFFER.scarcityRemaining} remaining</strong> at the introductory rate.
          </div>
        </div>

        <a href="#well-health-score"
           className="inline-block mt-10 bg-clay hover:bg-clay/90 text-bone font-black uppercase tracking-widest text-sm rounded-full px-8 py-4 shadow-2xl transition hover:-translate-y-0.5">
          Claim My Spot · Get My Score →
        </a>
      </div>
    </section>
  );
}
