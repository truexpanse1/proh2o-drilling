export const BIZ = {
  name: 'Pro-H2O Water Well Drilling & Pump Co.',
  shortName: 'Pro-H2O',
  ownerFirstName: 'Mike',
  phone: '(805) 674-8674',
  phoneTel: '+18056748674',
  email: 'mike@proh2odrilling.com',
  city: 'Paso Robles',
  state: 'CA',
  serviceArea: 'Pismo Beach · Paso Robles · San Simeon',
  yearFounded: 1999,
  patent: '12,378,753',
  licenses: {
    generalEngineering: '767541',
    c57: '767541',
  },
  bbb: 'Accredited since 2025',
} as const;

export const OFFER = {
  scarcityRemaining: 17, // of 20 — Mike to update as installs happen
  scarcityTotal: 20,
  // To be confirmed with Mike — placeholders for now
  retailPrice: '__retail__',
  promoPrice: '__promo__',
  freeAssessmentValue: '$___',
} as const;

export const CTAS = {
  quizAnchor: '#well-health-score',
  quizLabel: 'Get My Free Well Health Score',
  callLabel: `Call ${BIZ.ownerFirstName} Now: ${BIZ.phone}`,
  bookLabel: 'Book A Free On-Site Inspection',
} as const;
