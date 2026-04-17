import { motion } from 'motion/react';
import { FileText, CheckCircle, Target, ThumbsUp, CreditCard } from 'lucide-react';

export function Slide14Lifecycle() {
  const stages = [
    { icon: FileText, label: 'Application', desc: 'Borrower applies' },
    { icon: CheckCircle, label: 'Verification', desc: 'Document AI' },
    { icon: Target, label: 'Appraisal', desc: 'Risk scoring' },
    { icon: ThumbsUp, label: 'Sanction', desc: 'Final decision' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4FBF7] to-white p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">
          Complete Loan Lifecycle
        </h2>
        <p className="text-lg text-gray-600">From origination to servicing</p>
      </motion.div>

      {/* Main flow */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* LOS stages */}
        <div className="relative mb-16">
          {/* Curved path background */}
          <svg className="absolute top-12 left-0 right-0 w-full h-32" style={{ zIndex: 0 }}>
            <motion.path
              d="M 50 60 Q 250 20, 450 60 T 850 60"
              stroke="#1F7A6B"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
          </svg>

          <div className="relative z-10 flex items-start justify-between w-full max-w-5xl gap-8">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-28 h-28 bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-xl relative">
                    <Icon className="w-12 h-12 text-white" strokeWidth={2} />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-sm font-bold text-[#1F7A6B]">{index + 1}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">{stage.label}</h3>
                  <p className="text-sm text-gray-600">{stage.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* LOS bracket */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-12"
        >
          <div className="px-12 py-4 bg-[#1F7A6B]/10 border-2 border-[#1F7A6B]/30 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-[#1F7A6B] rounded-full" />
              <p className="text-lg font-bold text-[#1F7A6B]">
                LOS (Loan Origination System) - Our Focus
              </p>
            </div>
          </div>
        </motion.div>

        {/* Handoff to LMS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex items-center gap-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <CreditCard className="w-8 h-8 text-gray-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Handoff to LMS</p>
              <p className="text-xs text-gray-600">Loan Management & Servicing</p>
            </div>
          </div>
        </motion.div>

        {/* Future roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-12 grid grid-cols-2 gap-4 max-w-3xl"
        >
          <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-gray-500 rounded-full" />
              <p className="text-sm font-semibold text-gray-700">Prototype</p>
            </div>
            <p className="text-xs text-gray-600">Manual bank statement upload for validation</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-[#DFF5EA] to-emerald-50 rounded-xl border border-[#1F7A6B]/30 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-[#1F7A6B] rounded-full" />
              <p className="text-sm font-semibold text-[#1F7A6B]">Production 🚀</p>
            </div>
            <p className="text-xs text-emerald-800">Automated Setu AA transaction fetch</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
