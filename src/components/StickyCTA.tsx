import { useEffect, useState } from 'react';
import { CTAS, BIZ } from '../lib/constants';

export default function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 bg-deep/95 backdrop-blur border border-water/40 rounded-full shadow-2xl px-2 py-2 pl-4 max-w-[95vw]">
      <span className="text-xs sm:text-sm text-bone/90 hidden sm:block font-semibold whitespace-nowrap">
        Free Well Health Score · 90 seconds
      </span>
      <a href={CTAS.quizAnchor}
         className="bg-water hover:bg-wash text-white font-bold rounded-full px-4 py-2 text-sm shadow transition whitespace-nowrap">
        Start My Score →
      </a>
      <a href={`tel:${BIZ.phoneTel}`}
         className="bg-leaf hover:bg-leaf/90 text-white font-bold rounded-full px-3 py-2 text-sm whitespace-nowrap"
         aria-label={`Call ${BIZ.ownerFirstName} now`}>
        📞
      </a>
    </div>
  );
}
