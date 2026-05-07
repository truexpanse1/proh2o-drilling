import { BIZ } from '../lib/constants';

export default function Footer() {
  return (
    <footer className="bg-ink text-bone/80 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-water text-white flex items-center justify-center font-black">P</div>
              <div>
                <div className="font-display font-bold text-lg text-bone">{BIZ.shortName}</div>
                <div className="text-[10px] text-bone/50 uppercase tracking-wider">Drilling & Pump Co.</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Locally owned and engineer-operated since {BIZ.yearFounded}. The patented Smart Pump House (US #{BIZ.patent}) — designed, built, and installed across the Central Coast.
            </p>
            <div className="flex gap-3 text-xs">
              <span className="bg-bone/10 px-2 py-1 rounded">CSLB #{BIZ.licenses.c57}</span>
              <span className="bg-bone/10 px-2 py-1 rounded">BBB A+</span>
              <span className="bg-bone/10 px-2 py-1 rounded">C57 + GE</span>
            </div>
          </div>

          <div>
            <div className="font-bold text-bone mb-3 text-sm uppercase tracking-wider">Get in touch</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`tel:${BIZ.phoneTel}`} className="hover:text-water transition">📞 {BIZ.phone}</a>
              </li>
              <li>
                <a href={`mailto:${BIZ.email}`} className="hover:text-water transition">✉ {BIZ.email}</a>
              </li>
              <li className="pt-2 text-bone/60">{BIZ.city}, {BIZ.state}</li>
              <li className="text-bone/60">Mon – Fri · 8a – 5p</li>
              <li className="text-bone/60">Sat · 8a – 12p</li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-bone mb-3 text-sm uppercase tracking-wider">Service area</div>
            <ul className="space-y-1.5 text-sm text-bone/70">
              <li>Paso Robles · Templeton · Atascadero</li>
              <li>San Miguel · Creston · Santa Margarita</li>
              <li>Pismo Beach · Arroyo Grande · SLO</li>
              <li>Cambria · San Simeon · Cayucos</li>
              <li>San Luis Obispo County · north Santa Barbara County · southern Monterey County</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-bone/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bone/50">
          <div>© {new Date().getFullYear()} {BIZ.name}. All rights reserved.</div>
          <div className="flex gap-4">
            <a href={BIZ.email ? `mailto:${BIZ.email}` : '#'} className="hover:text-water">Privacy</a>
            <a href="#" className="hover:text-water">Terms</a>
            <a href="https://www.proh2odrilling.com/" target="_blank" rel="noopener noreferrer" className="hover:text-water">Main site →</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
