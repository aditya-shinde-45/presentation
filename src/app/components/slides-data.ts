export interface SlideData {
  title: string;
  subtitle?: string;
  bullets?: string[];
  speakerNotes: string;
  visualSuggestion: string;
  slideType?: 'cover' | 'content' | 'closing';
  icon?: string;
}

export const slides: SlideData[] = [
  // Slide 1: Cover
  {
    title: 'CreditShield',
    subtitle: 'AI-Powered Loan Risk Prediction & LOS Decision Support',
    slideType: 'cover',
    speakerNotes: 'Welcome. Today we are presenting CreditShield - an AI-based loan risk prediction platform that transforms how financial institutions handle loan origination.',
    visualSuggestion: 'Large hero title with shield/security iconography, fintech gradient background, minimalist branding',
  },

  // Slide 2: Problem
  {
    title: 'The Problem',
    icon: 'AlertTriangle',
    bullets: [
      'Loan origination is slow, manual, and inconsistent',
      'Credit teams work with incomplete forms and messy data',
      'Fragmented borrower information across systems',
      'High turnaround time and operational costs',
      'Increased credit risk from poor data quality',
    ],
    speakerNotes: 'The core problem we are solving is that loan origination in many financial institutions is still slow, manual, and inconsistent. Credit teams struggle with incomplete forms, inconsistent documents, messy transaction records, and fragmented borrower data. This increases turnaround time, operational cost, and credit risk.',
    visualSuggestion: 'Icons showing document chaos, time delays, scattered data points, manual workflows',
  },

  // Slide 3: Solution
  {
    title: 'Our Solution',
    icon: 'CheckCircle2',
    bullets: [
      'AI-powered borrower onboarding & document verification',
      'Automated transaction data aggregation via Account Aggregator',
      'Intelligent risk prediction with explainable outputs',
      'Unified platform for complete LOS workflow',
      'Human-in-the-loop decision support',
    ],
    speakerNotes: 'CreditShield solves this by combining borrower onboarding, document verification, transaction data aggregation, AI-based risk prediction, and explainable underwriting support in one unified platform.',
    visualSuggestion: 'Solution stack diagram showing integrated components flowing into central platform',
  },

  // Slide 4: Product Flow
  {
    title: 'Product Flow Overview',
    icon: 'Workflow',
    bullets: [
      'Borrower applies → Document verification AI checks files',
      'Bank statements uploaded manually → Data cleaned & standardized',
      'Features extracted → AI model + rule engine generates risk score',
      'Dashboard shows explanation → Underwriter decides',
      'Future: Setu AA integration for automated data fetch',
    ],
    speakerNotes: 'Here is the complete flow: Borrower applies through mobile or portal, our document AI verifies uploads. Currently, borrowers upload bank statements manually. Data is cleaned, AI extracts financial features, rule engine generates risk score, dashboard shows explanation, and underwriter makes the final decision. In production, we plan to integrate Setu AA for automated transaction fetching.',
    visualSuggestion: 'Horizontal flow diagram with icons for each stage, arrows showing data flow progression',
  },

  // Slide 5: Borrower Journey
  {
    title: 'Borrower Application Journey',
    icon: 'UserCheck',
    bullets: [
      'Mobile app or web portal entry point',
      'Profile details, loan purpose, income information',
      'Upload supporting documents (ID, address, income proof)',
      'Consent for financial data access',
      'Real-time application status tracking',
    ],
    speakerNotes: 'The journey starts when the borrower applies through our mobile app or portal. They enter profile details, loan purpose, income details, and upload supporting documents. This is where our document verification AI becomes critical.',
    visualSuggestion: 'Mobile app mockup showing borrower application screens with form fields and document upload UI',
  },

  // Slide 6: Document Verification AI
  {
    title: 'Document Verification AI',
    icon: 'FileCheck',
    bullets: [
      'Validates identity, address, income, and financial proofs',
      'Detects document mismatch, missing fields, poor quality',
      'Flags duplicate files and inconsistencies',
      'Reduces manual effort for operations teams',
      'Improves trust before deeper risk evaluation',
    ],
    speakerNotes: 'Our document verification layer checks whether uploaded documents are valid, complete, and consistent. The AI detects mismatches, missing fields, poor scan quality, duplicates, and inconsistencies between form data and submitted documents. This reduces manual effort and improves trust.',
    visualSuggestion: 'Split screen showing document upload + AI validation checks with green checkmarks and red flags',
  },

  // Slide 7: Financial Data via Setu AA
  {
    title: 'Financial Data Capture',
    icon: 'Database',
    bullets: [
      'Current: Manual bank statement uploads by borrowers',
      'Statements processed through AI pipeline for analysis',
      'Future: Account Aggregator framework via Setu AA',
      'Production mode: Automated, secure transaction fetching',
      'Cleaner, compliant, standardized financial data at scale',
    ],
    speakerNotes: 'After document verification, we capture financial data. Currently in our prototype, borrowers manually upload bank statements which are then processed. However, our production roadmap includes integration with the Account Aggregator framework through Setu AA. This will allow automated, secure fetching of transaction history with explicit borrower consent, giving us cleaner, compliant, and standardized data.',
    visualSuggestion: 'Flow diagram showing current manual upload path and future automated Setu AA integration path',
  },

  // Slide 8: Data Processing
  {
    title: 'Data Preprocessing & Cleaning',
    icon: 'Cpu',
    bullets: [
      'Real financial data is messy and inconsistent',
      'Auto-detect columns: date, credit, debit, balance, description',
      'Clean numeric values, normalize dates, handle missing entries',
      'Standardize transactions for model analysis',
      'Different banks use different formats - we unify them',
    ],
    speakerNotes: 'The data then enters our AI pipeline. First step is preprocessing and cleaning. Real financial data is messy - different banks use different column names, date formats vary, values contain commas. Our pipeline automatically detects required columns, cleans numeric values, normalizes dates, and standardizes everything.',
    visualSuggestion: 'Before/after comparison: messy bank statement vs. clean structured table with highlighted transformations',
  },

  // Slide 9: Feature Engineering
  {
    title: 'Feature Extraction',
    icon: 'Target',
    bullets: [
      'Convert raw transactions into meaningful financial indicators',
      'Monthly income, expenses, savings pattern, cash flow stability',
      'EMI burden, spending behavior, transaction-based risk signals',
      'Creditworthiness = consistency + discipline, not just income',
      'Behavioral finance insights from transaction patterns',
    ],
    speakerNotes: 'Once cleaned, we perform feature extraction. We do not just look at raw transactions. We convert them into meaningful financial indicators like monthly income, expense patterns, savings behavior, cash flow stability, EMI burden, and risk signals. Creditworthiness is about consistency and discipline, not just income.',
    visualSuggestion: 'Dashboard showing key financial metrics as cards: income stability, cash flow score, spending pattern chart',
  },

  // Slide 10: AI + Rule Engine
  {
    title: 'AI Model & Rule Engine',
    icon: 'Cpu',
    bullets: [
      'Combination of machine learning + rule-based policy checks',
      'Prediction accuracy + interpretability for lending',
      'Analyzes income stability, cash flow, transaction behavior',
      'Rule engine detects red flags and policy violations',
      'Auditable, explainable lending decisions',
    ],
    speakerNotes: 'Our loan appraisal AI uses a combination of machine learning, rule-based policy checks, and explainable scoring logic. We chose this approach because lending requires both prediction accuracy and interpretability. A black-box score alone is not enough - credit teams need to understand why.',
    visualSuggestion: 'Dual-engine diagram: ML model + Rules engine → Combined risk assessment with transparency layer',
  },

  // Slide 11: Risk Output
  {
    title: 'Risk Assessment Output',
    icon: 'BarChart3',
    bullets: [
      'Final risk score & risk level classification',
      'Category-wise analysis (income, expenses, behavior)',
      'Document verification findings summary',
      'Behavioral flags and rule evaluation results',
      'Recommendation with reasoning - not just approve/reject',
    ],
    speakerNotes: 'The output is not just approve or reject. The system produces a final risk score, risk level, category-wise analysis, document verification findings, behavioral flags, rule evaluations, and a recommendation. The underwriter can see both the decision and the reasoning behind it.',
    visualSuggestion: 'Risk dashboard mockup showing score gauge, category breakdowns, flags section, recommendation card',
  },

  // Slide 12: Loan Appraisal Explained
  {
    title: 'What is Loan Appraisal?',
    icon: 'CheckCircle2',
    bullets: [
      'Determining borrower creditworthiness before sanction',
      'Does borrower have repayment capacity? Is cash flow stable?',
      'Are documents valid? Are transaction patterns healthy?',
      'Is borrower overleveraged? Does profile fit policy?',
      'AI-assisted + explainable + human oversight',
    ],
    speakerNotes: 'Let me clarify loan appraisal. It is the process of determining whether a borrower is creditworthy before sanction. It asks: does the borrower have repayment capacity, is cash flow stable, are documents valid, are transaction patterns healthy? In our system, loan appraisal is AI-assisted and explainable with human oversight.',
    visualSuggestion: 'Checklist infographic showing appraisal criteria with icons for each evaluation dimension',
  },

  // Slide 13: Decision Support Dashboard
  {
    title: 'Decision Support Dashboard',
    icon: 'BarChart3',
    bullets: [
      'Unified view for loan officers, analysts, underwriters',
      'Borrower profile + verified documents in one place',
      'Appraisal output + explanation + workflow status',
      'Not just prediction - complete decision support',
      'Faster decisions with maintained quality',
    ],
    speakerNotes: 'The dashboard is the operational layer. It allows loan officers, credit analysts, and underwriters to see the borrower profile, verified documents, appraisal output, explanation, and workflow status in one place. The system is not just prediction - it is complete decision support.',
    visualSuggestion: 'Dashboard mockup showing borrower card, document status, risk meter, explanation panel, action buttons',
  },

  // Slide 14: Full Loan Lifecycle
  {
    title: 'Complete Loan Lifecycle',
    icon: 'Workflow',
    bullets: [
      'Application intake → Document verification with AI',
      'Manual statement upload (prototype) → Data preprocessing',
      'Feature extraction → AI-based appraisal with explainability',
      'Underwriting review → Sanction decision',
      'Future: Setu AA integration for automated transaction fetch',
    ],
    speakerNotes: 'The full lifecycle: application intake, document verification with AI, manual bank statement upload in our current prototype, data preprocessing and feature extraction, AI-based loan appraisal with explainability, underwriting review by humans, and sanction decision. In production, we will integrate Setu AA for automated transaction fetching. Approved loans then move into LMS for repayment and servicing.',
    visualSuggestion: 'Timeline flow showing LOS stages with current prototype vs future production features highlighted',
  },

  // Slide 15: Why Document AI Matters
  {
    title: 'Why Document AI Matters',
    icon: 'FileCheck',
    bullets: [
      'Bad documents cause delays, rework, and fraud risk',
      'AI catches issues early in the process',
      'Flags incomplete submissions before deeper analysis',
      'Only clean, reliable applications move forward',
      'Saves lender time + improves model accuracy',
    ],
    speakerNotes: 'I want to highlight why document verification AI matters. In real lending, bad documents create delays, manual rework, fraud risk, and poor underwriting decisions. The AI verification layer catches issues earlier. It flags incomplete submissions, mismatches, and inconsistencies - so only cleaner applications move to deeper appraisal.',
    visualSuggestion: 'Funnel diagram showing how document AI filters out bad applications early, saving downstream effort',
  },

  // Slide 16: Security & Compliance
  {
    title: 'Security & Compliance',
    icon: 'Lock',
    bullets: [
      'Authenticated APIs with controlled access',
      'Borrower data protected - only authorized users',
      'AA consent flow ensures explicit permission',
      'Complete audit trail for every decision',
      'Explainable and defensible under regulatory review',
    ],
    speakerNotes: 'Security is built into the system through authenticated APIs and controlled access. Borrower data is sensitive, so only authorized users can access it. The AA consent flow ensures transaction history is shared only with explicit permission. Every loan decision has a complete audit trail - critical for compliance and regulatory review.',
    visualSuggestion: 'Security layer diagram showing authentication, access control, consent management, audit logging',
  },

  // Slide 17: Responsible AI
  {
    title: 'Responsible AI Principles',
    icon: 'Award',
    bullets: [
      'AI supports human judgment - does not replace it',
      'Shows document issues, risk signals, and reasoning',
      'Credit officers make informed decisions, not opaque ones',
      'Explainability and transparency built in',
      'Ethical AI for fair lending practices',
    ],
    speakerNotes: 'We keep responsible AI in mind. The model is not meant to replace human judgment - it supports it. By showing document issues, risk signals, and reasoning behind the score, the system helps credit officers make informed decisions rather than opaque automated ones. This ensures fairness and accountability.',
    visualSuggestion: 'Human + AI collaboration graphic showing AI as decision support tool with human final authority',
  },

  // Slide 18: Technical Architecture
  {
    title: 'System Architecture',
    icon: 'Box',
    bullets: [
      'Modular and scalable architecture',
      'Backend: application flow & data management',
      'AI layer: document verification & loan appraisal',
      'Frontend: operations dashboard & borrower app',
      'Containerized components - scale independently',
    ],
    speakerNotes: 'From a technical perspective, the architecture is modular and scalable. The backend handles application flow and data management. The AI layer handles document verification and loan appraisal. The frontend manages operations dashboard and borrower experience. Because the system is modular and containerized, components can scale independently.',
    visualSuggestion: 'Technical architecture diagram showing backend, AI services, frontend apps, and data flow with APIs',
  },

  // Slide 19: Key Differentiators
  {
    title: 'What Makes Us Different',
    icon: 'Zap',
    bullets: [
      'End-to-end LOS platform - not just a scoring API',
      'Document AI + transaction analysis + explainable models',
      'Prototype validates concept, production adds Setu AA',
      'Built for compliance, auditability, and responsible AI',
      'Faster decisions without sacrificing credit quality',
    ],
    speakerNotes: 'To summarize what makes CreditShield different: we are not just a scoring API - we are an end-to-end LOS platform. We combine document verification AI, transaction analysis from uploaded statements, explainable AI, and policy checks. Our current prototype validates the concept with manual uploads, while our production roadmap includes Setu AA integration for automated, secure transaction fetching to produce even faster and safer lending decisions.',
    visualSuggestion: 'Competitive comparison matrix or unique value proposition visual with CreditShield advantages',
  },

  // Slide 20: Summary
  {
    title: 'In Summary',
    icon: 'Lightbulb',
    bullets: [
      'AI-powered loan risk prediction + LOS decision support',
      'Complete workflow from application to sanction',
      'Explainable, auditable, and responsible AI',
      'Prototype with manual uploads, production with Setu AA',
      'Focus on LOS - where AI creates most immediate value',
    ],
    speakerNotes: 'In summary: CreditShield is an AI-powered loan risk prediction and LOS decision support platform. It combines document verification AI, transaction analysis, data cleaning, feature extraction, explainable AI, and policy checks to produce faster and safer lending decisions. Our current prototype uses manual statement uploads to validate the concept, while production will leverage Setu AA for automated transaction fetching. Our focus is on LOS where AI creates the most immediate value.',
    visualSuggestion: 'Summary infographic showing platform pillars and core capabilities in visual hierarchy',
  },

  // Slide 21: Closing
  {
    title: 'Thank You',
    subtitle: 'CreditShield - Smarter Lending, Powered by AI',
    slideType: 'closing',
    speakerNotes: 'Thank you for your time. We are excited about the potential of CreditShield to transform loan origination and would love to discuss how we can work together.',
    visualSuggestion: 'Clean closing slide with CreditShield logo, tagline, contact info, and call-to-action',
  },
];