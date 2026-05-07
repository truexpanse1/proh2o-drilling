import { BIZ } from '../lib/constants';

export default function Patent() {
  return (
    <section className="bg-deep text-bone py-20 lg:py-28 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-20"
           style={{ backgroundImage: 'url(/photos/26815316_1914933221869181_960427838678573784_n.jpg)',
                    backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/95 to-deep/70" />

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
        {/* Patent badge */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="relative">
            <div className="w-72 h-72 rounded-full border-[6px] border-double border-clay flex items-center justify-center bg-deep shadow-2xl">
              <div className="text-center">
                <div className="text-[10px] uppercase tracking-[0.3em] text-clay font-bold">United States</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-clay font-bold">Patent</div>
                <div className="font-display font-black text-5xl text-bone mt-2 tabular-nums">
                  #{BIZ.patent.split(',')[0]}
                </div>
                <div className="font-display font-black text-3xl text-bone tabular-nums">
                  ,{BIZ.patent.split(',').slice(1).join(',')}
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-bone/70 mt-3">
                  Smart Pump House
                </div>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 bg-clay text-bone text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
              Patented
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="text-[10px] uppercase tracking-[0.3em] text-clay font-black mb-3">
            What the patent actually means
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight mb-6">
            Nobody else can legally build this.
          </h2>
          <p className="text-bone/80 text-lg leading-relaxed mb-6">
            The Smart Pump House is a prefabricated, all-in-one pump enclosure that integrates the constant-pressure
            VFD, leak detection, fire-plan provisions, electrical, and tank connections into a single engineered unit.
            It's not a kit. It's not a repair. It's not a workaround. It's a category of one.
          </p>
          <ul className="space-y-3 text-bone/90">
            {[
              'Patented integration of components — not a cobbled-together install',
              'Engineered, tested, and signed-off by a licensed General Engineer',
              'Pre-fab construction means a faster, cleaner, more reliable installation',
              'Single point of accountability — one company, one warranty, one phone call',
            ].map((line) => (
              <li key={line} className="flex gap-3">
                <span className="text-clay font-black mt-0.5">✓</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
