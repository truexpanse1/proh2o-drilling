import Hero from './sections/Hero';
import Story from './sections/Story';
import Patent from './sections/Patent';
import WhatsInside from './sections/WhatsInside';
import CostMath from './sections/CostMath';
import Proof from './sections/Proof';
import Qualification from './sections/Qualification';
import Scarcity from './sections/Scarcity';
import Quiz from './sections/Quiz';
import Guarantee from './sections/Guarantee';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';
import StickyCTA from './components/StickyCTA';

export default function App() {
  return (
    <div className="bg-bone text-ink overflow-x-hidden">
      <Hero />
      <Story />
      <Patent />
      <WhatsInside />
      {/* Cinematic transition strip — abundance shot */}
      <div className="relative h-[40vh] sm:h-[55vh] bg-cover bg-center bg-no-repeat"
           style={{ backgroundImage: 'url(/gen/vineyard.png)' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/30 to-transparent" />
        <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-20">
          <div className="max-w-2xl text-bone">
            <div className="text-[10px] uppercase tracking-[0.3em] text-clay font-black mb-3">
              The outcome
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              A Saturday morning where the only thing you check is the harvest.
            </h2>
          </div>
        </div>
      </div>
      <CostMath />
      <Proof />
      <Qualification />
      <Scarcity />
      <Quiz />
      <Guarantee />
      <FAQ />
      <Footer />
      <StickyCTA />
    </div>
  );
}
