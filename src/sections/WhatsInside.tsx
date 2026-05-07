type Component = {
  name: string;
  detail: string;
  brand?: string;
  photo: string;
};

const COMPONENTS: Component[] = [
  {
    name: 'Constant Pressure VFD',
    detail: 'Your tap pressure stays steady whether one fixture is running or seven. No more pressure spikes when the toilet flushes mid-shower.',
    brand: 'Pentair / Franklin Electric',
    photo: '/photos/41210455_2226464494049384_6674569165862338560_n.jpg',
  },
  {
    name: 'SubDrive Smart Controller',
    detail: 'Senses pump load in real time and adjusts speed automatically. Pumps live longer because they aren\'t cycling on/off all day.',
    brand: 'Franklin Electric',
    photo: '/photos/50075717_2417597014936130_4504873351461732352_n.jpg',
  },
  {
    name: 'CSA-Certified Submersible Pump',
    detail: 'NSF/ANSI 61 drinking water-rated. Sand-handler design built for Central Coast aquifer conditions.',
    brand: 'Franklin J-Class',
    photo: '/photos/26992332_1914933408535829_7987119753975888596_n.jpg',
  },
  {
    name: 'Branded Concrete Pad',
    detail: 'Every install gets a Pro-H2O stamped concrete pad — engineered base, finished workmanship, twenty-year hold.',
    photo: '/photos/41072604_2225505674145266_9092317277390372864_n.jpg',
  },
];

export default function WhatsInside() {
  return (
    <section className="bg-white py-20 lg:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-3">
            What's actually inside
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight text-ink max-w-3xl mx-auto">
            Real, named components. From manufacturers you can look up.
          </h2>
          <p className="mt-4 text-ink/70 max-w-2xl mx-auto text-lg">
            The Smart Pump House isn't a black box. Here's exactly what we install — and why each piece matters.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {COMPONENTS.map((c, i) => (
            <article key={c.name}
                     className="group bg-bone border border-ink/10 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden bg-ink/5 relative">
                <img src={c.photo} alt={c.name}
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-deep text-bone text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">
                  0{i + 1}
                </div>
              </div>
              <div className="p-6">
                {c.brand && (
                  <div className="text-[10px] uppercase tracking-widest text-clay font-black mb-1">{c.brand}</div>
                )}
                <h3 className="font-display font-bold text-xl text-ink mb-2">{c.name}</h3>
                <p className="text-ink/70 leading-relaxed text-sm">{c.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
