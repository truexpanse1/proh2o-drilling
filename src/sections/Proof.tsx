type Testimonial = {
  quote: string;
  name: string;
  property: string;
  photo?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Erin does excellent work and we've been very happy with his service over the years.",
    name: 'Dotty Hopkins',
    property: 'Terra Bella Vineyards · Paso Robles',
    photo: '/photos/70963341_2848615245167636_1327473437987307520_n.jpg',
  },
  {
    quote: "When my well pump failed on a Friday, Mike was out the same day, diagnosed it, and fixed it. Very professional and reliable.",
    name: 'Verified customer',
    property: 'Residential · North County',
    photo: '/photos/41072604_2225505674145266_9092317277390372864_n.jpg',
  },
  // Placeholder slots — Don/Mike to provide 1–2 more verified testimonials before launch
];

export default function Proof() {
  return (
    <section className="bg-bone py-20 lg:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-3">
            Property owners who stayed
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight text-ink max-w-3xl mx-auto">
            Twenty-five years of installations.
            <br className="hidden md:block" />
            We're still on the same client list.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name + t.quote.slice(0, 16)}
                    className="bg-white border border-ink/10 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              {t.photo && (
                <div className="aspect-[16/9] overflow-hidden bg-ink/5">
                  <img src={t.photo} alt={t.property} className="w-full h-full object-cover" />
                </div>
              )}
              <blockquote className="p-7">
                <div className="text-clay text-3xl leading-none mb-3 font-display">"</div>
                <p className="font-display text-xl leading-relaxed text-ink mb-5">{t.quote}</p>
                <footer className="text-sm">
                  <div className="font-bold text-ink">{t.name}</div>
                  <div className="text-ink/60">{t.property}</div>
                </footer>
              </blockquote>
            </figure>
          ))}
        </div>

        <div className="text-center mt-10 text-xs text-ink/40 italic">
          More testimonials available on request — verified property owners only.
        </div>
      </div>
    </section>
  );
}
