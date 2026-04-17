import { motion } from 'motion/react';
import { DollarSign, TrendingUp, FileCheck, Activity, Scale, CheckCircle } from 'lucide-react';

export function Slide12LoanAppraisal() {
  const evaluationCriteria = [
    {
      icon: DollarSign,
      question: 'Repayment Capacity?',
      description: 'Does borrower have stable income?',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Activity,
      question: 'Cash Flow Stability?',
      description: 'Are transaction patterns healthy?',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileCheck,
      question: 'Document Validity?',
      description: 'All proofs complete and verified?',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: TrendingUp,
      question: 'Transaction Health?',
      description: 'No red flags in spending behavior?',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Scale,
      question: 'Policy Compliance?',
      description: 'Profile meets lending criteria?',
      color: 'from-teal-500 to-teal-600'
    },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4FBF7] to-white p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">
          What We Evaluate
        </h2>
        <p className="text-lg text-gray-600">Comprehensive loan appraisal criteria</p>
      </motion.div>

      {/* Evaluation checklist */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-3xl space-y-6">
          {evaluationCriteria.map((criteria, index) => {
            const Icon = criteria.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                className="group"
              >
                <div className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${criteria.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#1A1A1A] mb-1">
                      {criteria.question}
                    </h3>
                    <p className="text-sm text-gray-600">{criteria.description}</p>
                  </div>

                  {/* Checkmark */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.3, type: 'spring' }}
                    className="w-12 h-12 bg-[#1F7A6B] rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <CheckCircle className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-12 text-center"
      >
        <div className="inline-flex items-center gap-6 px-8 py-4 bg-gradient-to-r from-[#1F7A6B] to-[#1F7A6B]/80 rounded-2xl shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="text-white text-sm font-medium">AI-Assisted</span>
          </div>
          <div className="w-px h-6 bg-white/30" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="text-white text-sm font-medium">Explainable</span>
          </div>
          <div className="w-px h-6 bg-white/30" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="text-white text-sm font-medium">Human-Verified</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
