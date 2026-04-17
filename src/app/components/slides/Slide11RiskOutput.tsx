import { motion } from 'motion/react';
import { AlertCircle, CheckCircle, TrendingUp, FileText, User } from 'lucide-react';

export function Slide11RiskOutput() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-[#F4FBF7] p-12 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-2">
          Risk Assessment Dashboard
        </h2>
        <p className="text-gray-600">Complete risk evaluation with explainable insights</p>
      </motion.div>

      {/* Dashboard mockup */}
      <div className="flex-1 bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              RS
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A]">Rahul Sharma</h3>
              <p className="text-sm text-gray-500">Application #LN-2024-0847</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
              Business Loan
            </div>
            <div className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">
              ₹ 5,00,000
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Risk Score - Large card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="col-span-1 bg-gradient-to-br from-[#1F7A6B] to-[#1F7A6B]/80 rounded-2xl p-6 text-white"
          >
            <p className="text-sm opacity-90 mb-2">Risk Score</p>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-6xl font-bold">72</span>
              <span className="text-2xl opacity-75">/100</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">
                MEDIUM RISK
              </div>
            </div>
            
            {/* Mini gauge */}
            <div className="mt-6 relative">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '72%' }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Category Scores */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="col-span-2 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100"
          >
            <h4 className="text-sm font-semibold text-gray-600 mb-4">Category Analysis</h4>
            <div className="space-y-4">
              {/* Income */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#1A1A1A] font-medium">Income Stability</span>
                  <span className="text-sm font-bold text-[#1F7A6B]">85/100</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
                  />
                </div>
              </div>

              {/* Cash Flow */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#1A1A1A] font-medium">Cash Flow</span>
                  <span className="text-sm font-bold text-[#1F7A6B]">78/100</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '78%' }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full"
                  />
                </div>
              </div>

              {/* Behavior */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#1A1A1A] font-medium">Transaction Behavior</span>
                  <span className="text-sm font-bold text-orange-600">68/100</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '68%' }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom section - Findings & Recommendation */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          {/* Flags */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <h4 className="text-sm font-semibold text-amber-900">Behavioral Flags</h4>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                <p className="text-xs text-amber-800">High EMI burden detected (38% of income)</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                <p className="text-xs text-amber-800">Irregular deposit pattern in last 2 months</p>
              </div>
            </div>
          </motion.div>

          {/* Recommendation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="bg-emerald-50 border border-emerald-200 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <h4 className="text-sm font-semibold text-emerald-900">AI Recommendation</h4>
            </div>
            <p className="text-sm text-emerald-800 mb-3">
              <span className="font-bold">Approve with conditions</span>
            </p>
            <p className="text-xs text-emerald-700">
              Borrower shows stable income and good transaction history. Recommend approval with reduced loan amount (₹4,00,000) or co-applicant.
            </p>
          </motion.div>
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex gap-4 mt-6 pt-6 border-t border-gray-100"
        >
          <button className="flex-1 py-3 bg-[#1F7A6B] text-white rounded-lg font-semibold hover:bg-[#1F7A6B]/90 transition-colors">
            Approve
          </button>
          <button className="flex-1 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            Request More Info
          </button>
          <button className="flex-1 py-3 bg-white border-2 border-red-200 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors">
            Reject
          </button>
        </motion.div>
      </div>
    </div>
  );
}
