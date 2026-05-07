import { BIZ } from '../lib/constants';

export default function Story() {
  return (
    <section className="bg-bone py-20 lg:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-4">
          A letter from the owner
        </div>
        <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight text-ink mb-10">
          If you own a property on a well anywhere from Pismo to San Simeon, this letter is for you.
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5 text-lg text-ink/80 leading-relaxed">
            <p>
              I started Pro-H2O in {BIZ.yearFounded} after watching too many neighbors lose entire harvests
              to a $300 pump failure. A vineyard down the road from us went seven days without water in the middle
              of a heatwave because nobody could figure out which of six different vendors was responsible for the
              mismatched system that someone had bolted together fifteen years earlier.
            </p>
            <p>
              That's the moment I decided that whatever Pro-H2O built, it was going to be one system, designed by
              one engineer, installed by one team, and warrantied by one company. Twenty-five years later, we hold
              <strong className="text-ink"> US Patent #{BIZ.patent}</strong> for what we call the
              <strong className="text-ink"> Smart Pump House</strong> — and there is, quite literally, nothing else
              like it anywhere in the country.
            </p>
            <p>
              If you've got a vineyard, a ranch, a custom home on a parcel where the city water doesn't reach, or
              you're tired of the patchwork-pump cycle that every well-and-pump shop on the Central Coast has been
              selling for forty years — I'd like to introduce you to a better way.
            </p>
            <p className="pt-3 font-display italic text-water text-xl">
              — {BIZ.ownerFirstName}, owner & founder, Pro-H2O Water Well Drilling & Pump Co.
            </p>
          </div>

          {/* Owner card / sidebar */}
          <aside className="bg-white border border-ink/10 rounded-2xl p-6 shadow-sm h-fit lg:sticky lg:top-24">
            <div className="aspect-square rounded-xl bg-ink/5 mb-4 overflow-hidden">
              {/* Pro-H2O drilling truck — branded asset shot */}
              <img src="/photos/27067200_1913883248640845_1238913978687744710_n.jpg"
                   alt="Pro-H2O drilling truck on a Central Coast property"
                   className="w-full h-full object-cover" />
            </div>
            <div className="font-display font-bold text-lg">{BIZ.ownerFirstName}</div>
            <div className="text-sm text-ink/60 mb-3">Owner · Pro-H2O</div>
            <div className="text-xs text-ink/70 space-y-1">
              <div>Licensed General Engineer · #{BIZ.licenses.generalEngineering}</div>
              <div>C57 Water Well Driller · #{BIZ.licenses.c57}</div>
              <div>BBB Accredited · 2025</div>
              <div>Inventor · US Patent #{BIZ.patent}</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
