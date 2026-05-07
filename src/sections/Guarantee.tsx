import { BIZ } from '../lib/constants';

export default function Guarantee() {
  return (
    <section className="bg-leaf/5 py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-leaf text-bone text-2xl mb-6 shadow-lg">
          ✓
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-leaf font-black mb-3">
          The {BIZ.shortName} guarantee
        </div>
        <h2 className="font-display font-bold text-3xl lg:text-4xl leading-tight text-ink mb-6">
          If your Smart Pump House isn't installed, fully tested, and delivering constant pressure to every fixture
          on your property, we don't get paid.
        </h2>
        <p className="text-ink/70 leading-relaxed">
          Twenty-five years of installations. Same client list. We get this right because we have to —
          our reputation in this region won't survive otherwise. We've never had to issue this guarantee.
          But it stands.
        </p>
        <p className="text-xs text-ink/40 mt-6 italic">
          Specific guarantee terms confirmed during your free Well Health Assessment.
        </p>
      </div>
    </section>
  );
}
