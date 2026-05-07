import { useState } from 'react';

type Item = { q: string; a: string };

const ITEMS: Item[] = [
  {
    q: "How is the Smart Pump House actually different from any other pump system?",
    a: "Most pump systems are five or six different components from five or six different vendors, bolted together by whoever showed up that day. The Smart Pump House is a single patented unit (US #12,378,753) — designed and tested as one engineered system, prefabricated in our shop, installed and warrantied by us. One company, one phone number, one accountability point.",
  },
  {
    q: "What does it cost?",
    a: "Cost depends on your property — well depth, water requirements, fire-pump option, tank capacity. Most installations land in a range we'll show you during the free Well Health Assessment. We're not the cheapest in the county, on purpose. We're the only ones with the patent.",
  },
  {
    q: "Do you service my area?",
    a: "Yes if you're between Pismo Beach and San Simeon — Paso Robles is our home base. We cover all of San Luis Obispo County, northern Santa Barbara County, and southern Monterey County. If you're outside that range, we'll point you to a trusted partner.",
  },
  {
    q: "What if my well has issues you find during install?",
    a: "We're licensed C57 well drillers AND general engineers — we drill, case, screen, and pump in one team. We don't subcontract the well work to a separate driller. If we find a problem during install, we fix it.",
  },
  {
    q: "Is the Smart Pump House Cal Fire / insurance compliant?",
    a: "The fire-plan pump option is designed to meet Cal Fire defensible space requirements for properties in State Responsibility Areas. We'll review your specific situation during the on-site visit and confirm exactly what your insurance carrier will accept.",
  },
  {
    q: "How long does the install take?",
    a: "Typically two to five days on-site, depending on whether you need a new well drilled or just the pump house installed on an existing well. We'll give you an exact timeline during the assessment.",
  },
  {
    q: "What if I'm not ready to buy yet?",
    a: "Take the Well Health Score. Get the Survival Guide. Read it. We're not going anywhere — we've been here since 1999 and we'll be here in 2030. When you're ready, we're ready.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-white py-20 lg:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-3">
            Common questions
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight text-ink">
            What you're probably wondering.
          </h2>
        </div>

        <div className="space-y-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}
                   className={`border-2 rounded-xl overflow-hidden transition-all ${isOpen ? 'border-water bg-water/5' : 'border-ink/10 bg-bone'}`}>
                <button onClick={() => setOpen(isOpen ? null : i)}
                        className="w-full text-left px-5 sm:px-7 py-5 flex items-center justify-between gap-4 hover:bg-water/5 transition">
                  <span className="font-display font-bold text-lg text-ink">{item.q}</span>
                  <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-water font-black transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-[max-height,padding] duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="px-5 sm:px-7 pb-6 text-ink/75 leading-relaxed">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
