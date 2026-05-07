import Button from '../components/Button';
import { BIZ, CTAS } from '../lib/constants';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col">
      {/* Top sticky strip */}
      <div className="bg-deep text-bone py-2 text-center text-[11px] sm:text-xs font-semibold tracking-wide">
        {BIZ.serviceArea} · Free Well Health Score in 90 seconds — for property owners only
      </div>

      {/* Header bar */}
      <header className="bg-bone/95 backdrop-blur border-b border-ink/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-water text-white flex items-center justify-center font-black">P</div>
            <div className="leading-tight">
              <div className="font-display font-bold text-ink text-lg">{BIZ.shortName}</div>
              <div className="text-[10px] text-ink/60 uppercase tracking-wider">Drilling & Pump · Since {BIZ.yearFounded}</div>
            </div>
          </div>
          <a href={`tel:${BIZ.phoneTel}`} className="hidden md:inline-flex items-center gap-2 text-water font-bold hover:text-deep transition">
            📞 {BIZ.phone}
          </a>
        </div>
      </header>

      {/* Hero — split layout, full-bleed photo on right */}
      <div className="flex-1 grid lg:grid-cols-5 bg-bone">
        {/* LEFT — copy */}
        <div className="lg:col-span-2 flex items-center px-6 sm:px-10 lg:pl-16 py-12 lg:py-20 relative">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-water/10 text-water font-semibold rounded-full px-4 py-1.5 text-xs mb-6 border border-water/20">
              <span className="w-1.5 h-1.5 rounded-full bg-water animate-pulse" />
              US Patent #{BIZ.patent}
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink">
              The patented pump system that ends the
              <span className="text-water"> Saturday-morning </span>
              no-water nightmare.
            </h1>
            <p className="mt-6 text-lg text-ink/70 leading-relaxed">
              Built and installed on the Central Coast since {BIZ.yearFounded}. The Smart Pump House is the only
              all-in-one prefab water system on the market — engineered for vineyards, ranches, and rural properties
              from Pismo Beach to San Simeon.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button href={CTAS.quizAnchor} variant="primary" size="lg">
                {CTAS.quizLabel} →
              </Button>
              <Button href={`tel:${BIZ.phoneTel}`} variant="phone" size="lg">
                📞 {BIZ.phone}
              </Button>
            </div>

            <div className="mt-6 text-xs text-ink/50">
              Plus the <strong className="text-ink/70">Paso Robles Well Owner's Survival Guide</strong> delivered to your inbox instantly.
            </div>

            {/* Trust badges */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
              <div className="bg-white border border-ink/10 rounded-lg p-3 text-center">
                <div className="font-black text-water text-base">A+</div>
                <div className="text-ink/60 mt-0.5">BBB Accredited</div>
              </div>
              <div className="bg-white border border-ink/10 rounded-lg p-3 text-center">
                <div className="font-black text-water text-base">{new Date().getFullYear() - BIZ.yearFounded}+ yrs</div>
                <div className="text-ink/60 mt-0.5">Locally Owned</div>
              </div>
              <div className="bg-white border border-ink/10 rounded-lg p-3 text-center">
                <div className="font-black text-water text-base">C57 + A</div>
                <div className="text-ink/60 mt-0.5">CSLB #{BIZ.licenses.c57}</div>
              </div>
              <div className="bg-white border border-ink/10 rounded-lg p-3 text-center">
                <div className="font-black text-water text-base">Patent</div>
                <div className="text-ink/60 mt-0.5">#{BIZ.patent}</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — hero image (the actual Smart Pump House photo) */}
        <div className="lg:col-span-3 relative min-h-[60vh] lg:min-h-0 bg-ink">
          {/* Will be replaced by Higgsfield gen when ready; using real product photo for now */}
          <img
            src="/gen/hero-pumphouse.png"
            alt="A Pro-H2O Smart Pump House installed on a Paso Robles vineyard property at golden hour"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-ink/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
            <div className="bg-white/95 backdrop-blur rounded-2xl p-5 max-w-md shadow-2xl border border-white/40">
              <div className="text-[10px] uppercase tracking-widest text-water font-black mb-1">The Smart Pump House</div>
              <div className="font-display font-bold text-xl text-ink leading-snug">
                A complete patented water system — delivered, installed, fired up, guaranteed.
              </div>
              <div className="text-xs text-ink/60 mt-2">
                Photographed on a Paso Robles installation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
