import { useMemo, useState } from 'react';
import { BIZ } from '../lib/constants';

type Q = {
  id: string;
  label: string;
  options: { value: string; label: string; weight: number }[];
};

const QUESTIONS: Q[] = [
  {
    id: 'property_type',
    label: 'What kind of property is this?',
    options: [
      { value: 'residential', label: 'Residential — rural home', weight: 8 },
      { value: 'agricultural', label: 'Agricultural / farm', weight: 12 },
      { value: 'vineyard', label: 'Vineyard', weight: 14 },
      { value: 'ranch', label: 'Cattle / livestock ranch', weight: 12 },
      { value: 'commercial', label: 'Commercial property', weight: 10 },
    ],
  },
  {
    id: 'acres',
    label: 'How many acres?',
    options: [
      { value: '<1', label: 'Less than 1 acre', weight: 4 },
      { value: '1-10', label: '1 – 10 acres', weight: 8 },
      { value: '10-100', label: '10 – 100 acres', weight: 12 },
      { value: '100+', label: '100+ acres', weight: 14 },
    ],
  },
  {
    id: 'water_source',
    label: "What's your water source?",
    options: [
      { value: 'well', label: 'Existing well', weight: 10 },
      { value: 'spring', label: 'Spring', weight: 8 },
      { value: 'mixed', label: 'Mixed (well + city / well + spring)', weight: 9 },
      { value: 'planning', label: "I'm planning to drill a new well", weight: 14 },
    ],
  },
  {
    id: 'pump_age',
    label: 'How old is your current pump system?',
    options: [
      { value: '<5', label: 'Less than 5 years', weight: 4 },
      { value: '5-10', label: '5 – 10 years', weight: 8 },
      { value: '10-20', label: '10 – 20 years', weight: 12 },
      { value: '20+', label: '20+ years', weight: 14 },
      { value: 'unknown', label: "I don't know", weight: 11 },
    ],
  },
  {
    id: 'recent_issues',
    label: 'In the last 12 months, have you had pump issues?',
    options: [
      { value: 'emergency', label: 'Yes — an emergency repair', weight: 14 },
      { value: 'minor', label: 'Yes — minor issues', weight: 10 },
      { value: 'no', label: 'No issues', weight: 4 },
      { value: 'unsure', label: 'Not sure', weight: 7 },
    ],
  },
  {
    id: 'backup_storage',
    label: 'Do you have a backup tank or storage system?',
    options: [
      { value: 'yes', label: 'Yes', weight: 4 },
      { value: 'no', label: 'No', weight: 12 },
      { value: 'unsure', label: "Don't know what that is", weight: 10 },
    ],
  },
  {
    id: 'fire_zone',
    label: 'Are you in a Cal Fire State Responsibility Area?',
    options: [
      { value: 'yes', label: 'Yes — fire zone', weight: 12 },
      { value: 'no', label: 'No', weight: 5 },
      { value: 'unsure', label: 'Not sure — show me', weight: 9 },
    ],
  },
  {
    id: 'fire_pump',
    label: 'Do you have a fire-protection pump installed?',
    options: [
      { value: 'yes', label: 'Yes', weight: 4 },
      { value: 'no', label: 'No', weight: 12 },
      { value: 'unsure', label: "What's that?", weight: 11 },
    ],
  },
];

const TOTAL_MAX = QUESTIONS.reduce((s, q) => s + Math.max(...q.options.map(o => o.weight)), 0);

function scoreToTier(score: number): { tier: 'hot' | 'warm' | 'cold'; letter: string; color: string; line: string } {
  const pct = Math.round((score / TOTAL_MAX) * 100);
  if (pct >= 75) return { tier: 'hot',  letter: 'A', color: 'text-clay',  line: 'High vulnerability — your system needs attention soon' };
  if (pct >= 50) return { tier: 'warm', letter: 'B', color: 'text-water', line: 'Moderate exposure — worth a closer look' };
  return                { tier: 'cold', letter: 'C', color: 'text-leaf',  line: "Stable for now — but here's what to watch" };
}

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { value: string; weight: number; label: string }>>({});
  const [contact, setContact] = useState({ name: '', email: '', phone: '', zip: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const score = useMemo(() => Object.values(answers).reduce((s, a) => s + a.weight, 0), [answers]);
  const result = scoreToTier(score);

  const isQuizDone = step >= QUESTIONS.length;
  const current = QUESTIONS[step];

  const choose = (q: Q, opt: Q['options'][number]) => {
    setAnswers(a => ({ ...a, [q.id]: { value: opt.value, weight: opt.weight, label: opt.label } }));
    setStep(s => s + 1);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.email.trim()) {
      setError('Name and email required');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const formBody = new URLSearchParams();
      formBody.set('form-name', 'well-health-score');
      formBody.set('name', contact.name);
      formBody.set('email', contact.email);
      formBody.set('phone', contact.phone);
      formBody.set('zip', contact.zip);
      formBody.set('score', String(score));
      formBody.set('score_pct', String(Math.round((score / TOTAL_MAX) * 100)));
      formBody.set('tier', result.tier);
      formBody.set('letter_grade', result.letter);
      for (const [k, v] of Object.entries(answers)) {
        formBody.set(`q_${k}`, v.value);
        formBody.set(`q_${k}_label`, v.label);
      }
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody.toString(),
      });
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong, please call us instead.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="well-health-score" className="bg-bone py-20 lg:py-28 px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-3">
            Well Health Score
          </div>
          <h2 className="font-display font-bold text-3xl lg:text-5xl leading-tight text-ink">
            90 seconds. Eight questions.
            <br className="hidden sm:block" />
            Real diagnostic — not a quote form.
          </h2>
        </div>

        <div className="bg-white border-2 border-water/20 rounded-3xl shadow-xl overflow-hidden">
          {/* Progress */}
          <div className="h-1.5 bg-bone">
            <div className="h-full bg-water transition-all duration-300"
                 style={{ width: `${Math.min(100, (step / QUESTIONS.length) * 100)}%` }} />
          </div>

          <div className="p-6 sm:p-10">
            {/* Question phase */}
            {!isQuizDone && current && (
              <div>
                <div className="flex items-center justify-between mb-6 text-xs">
                  <span className="text-water font-black uppercase tracking-widest">
                    Question {step + 1} of {QUESTIONS.length}
                  </span>
                  {step > 0 && (
                    <button onClick={() => setStep(s => s - 1)}
                            className="text-ink/40 hover:text-ink underline">← Back</button>
                  )}
                </div>
                <h3 className="font-display font-bold text-2xl lg:text-3xl text-ink mb-6 leading-tight">
                  {current.label}
                </h3>
                <div className="space-y-2">
                  {current.options.map(opt => (
                    <button key={opt.value} onClick={() => choose(current, opt)}
                            className="w-full text-left px-5 py-4 rounded-xl border-2 border-ink/10 hover:border-water hover:bg-water/5 transition group">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-ink">{opt.label}</span>
                        <span className="text-water opacity-0 group-hover:opacity-100 transition">→</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Result + capture */}
            {isQuizDone && !submitted && (
              <form onSubmit={submit}
                    name="well-health-score" data-netlify="true"
                    netlify-honeypot="bot-field" className="space-y-5">
                {/* Hidden fields for Netlify */}
                <input type="hidden" name="form-name" value="well-health-score" />
                <p className="hidden"><label>Don't fill this out: <input name="bot-field" /></label></p>

                <div className="text-center mb-5">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-water font-black mb-2">
                    Your Well Health Score
                  </div>
                  <div className={`font-display font-black text-7xl ${result.color}`}>
                    {result.letter}
                  </div>
                  <div className="text-2xl font-bold text-ink tabular-nums mt-1">
                    {Math.round((score / TOTAL_MAX) * 100)} / 100
                  </div>
                  <p className="text-ink/70 mt-2">{result.line}</p>
                </div>

                <div className="bg-bone rounded-xl p-5 text-sm text-ink/70">
                  Enter your details and we'll send you a personalized PDF report — plus the
                  <strong className="text-ink"> Paso Robles Well Owner's Survival Guide</strong>.
                  No spam. {result.tier === 'hot' && <strong className="text-clay">Your score is high — {BIZ.ownerFirstName} will follow up personally.</strong>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input name="name" type="text" required placeholder="Full name *"
                         value={contact.name} onChange={e => setContact(c => ({ ...c, name: e.target.value }))}
                         className="px-4 py-3 rounded-lg border-2 border-ink/10 focus:border-water focus:outline-none" />
                  <input name="email" type="email" required placeholder="Email *"
                         value={contact.email} onChange={e => setContact(c => ({ ...c, email: e.target.value }))}
                         className="px-4 py-3 rounded-lg border-2 border-ink/10 focus:border-water focus:outline-none" />
                  <input name="phone" type="tel" placeholder="Mobile (for urgent issues)"
                         value={contact.phone} onChange={e => setContact(c => ({ ...c, phone: e.target.value }))}
                         className="px-4 py-3 rounded-lg border-2 border-ink/10 focus:border-water focus:outline-none" />
                  <input name="zip" type="text" placeholder="Property ZIP code"
                         value={contact.zip} onChange={e => setContact(c => ({ ...c, zip: e.target.value }))}
                         className="px-4 py-3 rounded-lg border-2 border-ink/10 focus:border-water focus:outline-none" />
                </div>
                {/* Hidden fields with score data */}
                <input type="hidden" name="score" value={score} />
                <input type="hidden" name="score_pct" value={Math.round((score / TOTAL_MAX) * 100)} />
                <input type="hidden" name="tier" value={result.tier} />
                <input type="hidden" name="letter_grade" value={result.letter} />
                {QUESTIONS.map(q => (
                  <input key={q.id} type="hidden" name={`q_${q.id}`}
                         value={answers[q.id]?.value || ''} />
                ))}

                {error && <div className="text-clay text-sm">{error}</div>}

                <button type="submit" disabled={submitting}
                        className="w-full bg-water hover:bg-deep text-white font-black uppercase tracking-widest text-sm rounded-full px-8 py-4 shadow-lg transition disabled:opacity-50">
                  {submitting ? 'Sending…' : 'Send My Score + Survival Guide →'}
                </button>
                <p className="text-[11px] text-ink/40 text-center">
                  We respect your privacy. Your info is never sold or shared. Used only for your free report and follow-up.
                </p>
              </form>
            )}

            {/* Success state */}
            {submitted && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-leaf/15 text-leaf flex items-center justify-center text-3xl mx-auto mb-4">✓</div>
                <h3 className="font-display font-bold text-3xl text-ink mb-2">You're in.</h3>
                <p className="text-ink/70 max-w-md mx-auto mb-2">
                  Your <strong>Well Health Report</strong> and the <strong>Survival Guide</strong> are on the way to your inbox.
                </p>
                {result.tier === 'hot' && (
                  <p className="text-clay font-semibold mt-4">
                    Your score is high — {BIZ.ownerFirstName} will be in touch within 2 business hours.
                  </p>
                )}
                <a href="/Paso-Robles-Well-Owner-Survival-Guide.pdf" target="_blank" rel="noopener"
                   className="inline-block mt-6 bg-water hover:bg-deep text-white font-bold rounded-full px-6 py-3 shadow transition">
                  Download the Survival Guide now →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
