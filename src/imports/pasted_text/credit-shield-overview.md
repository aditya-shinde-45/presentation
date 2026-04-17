
CreditShield is an AI-based loan risk prediction platform focused on the Loan Origination System, or LOS. LOS is the front-end lending journey where a borrower applies for a loan, submits documents, gives consent, undergoes verification, gets appraised, and then moves to underwriting and sanction. After sanction, the loan moves into the Loan Management System, or LMS, which handles repayment, EMI tracking, overdue management, and closure.

The problem we are solving is that loan origination is still slow, manual, and inconsistent in many financial institutions. Credit teams often have to work with incomplete forms, inconsistent documents, messy transaction records, and fragmented borrower data. This increases turnaround time, operational cost, and credit risk. CreditShield solves this by combining borrower onboarding, document verification, transaction data aggregation, AI-based risk prediction, and explainable underwriting support in one platform.

Now let me explain the full flow.

The journey starts when the borrower applies through the mobile app or portal. The borrower enters profile details, loan purpose, income details, and uploads supporting documents. This is where our **document verification AI** becomes important.

Our document verification layer checks whether uploaded documents are valid, complete, and consistent. It can inspect identity documents, address proofs, income proofs, and financial records. The AI helps detect document mismatch, missing fields, poor scan quality, duplicate files, and inconsistencies between the form data and the submitted documents. This reduces manual effort for the operations team and improves trust in the application before it enters deeper risk evaluation.

After document verification, the next stage is financial data capture. In production mode, instead of relying only on manual statement uploads, the borrower can use the **Account Aggregator framework through Setu AA**. The aggregator app acts as the consent layer, and Setu AA securely fetches transaction history from the borrower’s bank accounts after permission is given. This gives us cleaner, compliant, and standardized financial data.

Then the data goes into our AI pipeline. The first step is **data preprocessing and cleaning**. Real financial data is messy. Different banks use different column names, date formats vary, some values contain commas, and some entries are missing or noisy. Our pipeline automatically detects required columns like date, credit, debit, balance, and description. It cleans numeric values, normalizes dates, handles missing entries, and standardizes the transactions into a format the model can analyze.

Once the data is cleaned, we perform **feature extraction**. We do not just look at raw transactions. We convert them into meaningful financial indicators such as monthly income, monthly expense, savings pattern, cash flow stability, EMI burden, spending behavior, and transaction-based risk signals. This is important because creditworthiness is not just about how much money comes in. It is about the consistency and discipline of the borrower’s financial behavior.

Now let me explain the AI model we use.

Our loan appraisal AI model is built using a combination of **machine learning**, **rule-based policy checks**, and **explainable scoring logic**. We chose this approach because lending requires both prediction accuracy and interpretability. A black-box score alone is not enough. Credit teams need to understand why the system gave a borrower a particular risk rating.

The model analyzes structured financial features and evaluates risk based on income stability, cash flow consistency, transaction behavior, expense patterns, debt burden, and policy violations. The rule engine runs alongside the model to detect red flags and hard policy issues. This gives us a more realistic and auditable lending decision system than a single generic AI score.

The output is not just approve or reject. The system produces a final risk score, a risk level, category-wise analysis, document verification findings, behavioral flags, rule evaluations, and a recommendation. That means the underwriter can see both the decision and the reasoning behind it.

Now let me explain loan appraisal clearly.

Loan appraisal is the process of determining whether a borrower is creditworthy before sanction. It asks: does the borrower have enough repayment capacity, is the cash flow stable, are the documents valid, are the transaction patterns healthy, is the borrower overleveraged, and does the profile fit the policy for that loan product? In our system, loan appraisal is AI-assisted and explainable. It helps the credit team move faster while still keeping human oversight in the loop.

For example, if the borrower submits valid documents, has stable income credits, controlled expenses, and healthy savings, the system reflects lower risk. If the borrower has mismatched documents, irregular income, repeated debt obligations, or unusual transaction behavior, the system raises the risk score and highlights those signals for review.

The dashboard is the operational layer of the LOS. It allows the loan officer, credit analyst, and underwriter to see the borrower profile, verified documents, appraisal output, explanation, and workflow status in one place. So the system is not just prediction. It is complete decision support.

Now let me explain the full loan life cycle in our system.

The life cycle starts with application intake.

The next stage is **document verification**, where the AI checks uploaded files for validity, completeness, and consistency.

The next stage is consent and financial data capture, where production systems use the Setu AA framework through the aggregator app to fetch transaction history securely.

The next stage is preprocessing and feature extraction, where raw statements are cleaned and converted into financial indicators.

The next stage is AI-based loan appraisal, where the model and rule engine generate the risk score and explanation.

The next stage is underwriting, where the human decision-maker reviews the case.

The final LOS stage is sanction. After that, the loan moves into LMS for repayment and servicing.

Now I want to highlight why the document verification AI matters.

In real lending, bad documents can create delays, manual rework, fraud risk, and poor underwriting decisions. The AI verification layer helps catch issues earlier in the process. It can flag incomplete submissions, document mismatches, poor quality scans, and inconsistencies between application data and uploaded proof. That means only cleaner, more reliable applications move into the deeper appraisal stage. It saves time for the lender and improves accuracy for the model.

Now let me talk about security and compliance.

Security is built into the system through authenticated APIs, controlled access, and structured backend logic. Borrower data is sensitive, so only authorized users should be able to access it. In production, the AA consent flow is especially important because it ensures that transaction history is shared only with explicit borrower permission.

From a compliance perspective, CreditShield is built around traceability and auditability. Every loan decision is linked to application data, document verification results, transaction analysis, model outputs, and policy checks. That creates a clear audit trail. This matters because lending decisions must be explainable and defensible under review.

We also keep responsible AI in mind. The model is not meant to replace human judgment. It is meant to support it. By showing document issues, risk signals, and reasoning behind the score, the system helps the credit officer make informed decisions rather than opaque automated ones.

From a technical perspective, the architecture is modular and scalable. The backend handles application flow and data management. The AI layer handles document verification and loan appraisal. The frontend dashboard handles operations. The borrower app and AA consent flow handle intake and transaction access. Because the system is modular and containerized, it can scale independently and later extend beyond LOS into LMS.

So if I summarize CreditShield in one line: it is an AI-powered loan risk prediction and LOS decision support platform that uses document verification AI, borrower consent, Setu AA-based transaction aggregation, data cleaning, feature extraction, explainable AI, and policy checks to produce faster and safer lending decisions.

For this prototype, our focus is LOS, because that is where the most critical decision happens and where AI can create the most immediate value. LMS is the next stage after sanction, and the same platform can later support repayment and servicing workflows.

Thank you.

**Short Flow for Slide**

Borrower applies → document verification AI checks uploaded files → consent is captured in aggregator app → Setu AA fetches transaction history in production → data is cleaned and standardized → AI model extracts financial features → rule engine and model generate risk score → dashboard shows explanation → underwriter makes the decision → approved loans move to LMS.

If you want, I can now give you a **fully polished 10-minute competition script** in a more natural speaking style, not just a technical one.

