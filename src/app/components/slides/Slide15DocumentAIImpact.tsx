import { motion } from 'motion/react';
import { FileCheck, Shield, Clock, TrendingDown } from 'lucide-react';

export function Slide15DocumentAIImpact() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-[#F4FBF7] p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">
          Document AI: First Line of Defense
        </h2>
        <p className="text-lg text-gray-600">Catching issues before they become problems</p>
      </motion.div>

      {/* Funnel diagram */}
      <div className="flex-1 flex items-center">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-xl">
            {/* Stage 1: All applications */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-8"
            >
              <div className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-2xl p-8 text-white text-center shadow-xl">
                <p className="text-sm opacity-80 mb-2">All Submissions</p>
                <p className="text-5xl font-bold mb-2">1000</p>
                <p className="text-sm">Applications Received</p>
              </div>
            </motion.div>

            {/* Arrow down */}
            <div className="flex items-center justify-center mb-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="w-1 h-16 bg-gradient-to-b from-gray-400 to-emerald-400" />
                <div className="px-6 py-2 bg-[#1F7A6B] rounded-full text-white text-sm font-semibold shadow-lg">
                  AI DOCUMENT FILTER
                </div>
              </motion.div>
            </div>

            {/* Stage 2: Valid applications */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mb-8 pl-12 pr-12"
            >
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white text-center shadow-xl">
                <p className="text-sm opacity-80 mb-2">Passed Verification</p>
                <p className="text-5xl font-bold mb-2">650</p>
                <p className="text-sm">Valid Applications</p>
                <div className="mt-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full inline-block">
                  <p className="text-xs font-medium">35% rejected early ⚡</p>
                </div>
              </div>
            </motion.div>

            {/* Arrow down */}
            <div className="flex items-center justify-center mb-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <div className="w-1 h-16 bg-gradient-to-b from-emerald-400 to-blue-500" />
                <div className="px-6 py-2 bg-blue-600 rounded-full text-white text-sm font-semibold shadow-lg">
                  DEEP APPRAISAL
                </div>
              </motion.div>
            </div>

            {/* Stage 3: Approved */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="pl-24 pr-24"
            >
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-8 text-white text-center shadow-xl">
                <p className="text-sm opacity-80 mb-2">Final Decisions</p>
                <p className="text-5xl font-bold mb-2">450</p>
                <p className="text-sm">Approved Loans</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Impact metrics sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="w-80 space-y-6"
        >
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">Impact</h3>

          <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Time Saved</p>
                <p className="text-2xl font-bold text-blue-600">2-3 hours</p>
              </div>
            </div>
            <p className="text-xs text-gray-600">Per rejected application</p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-8 h-8 text-emerald-600" />
              <div>
                <p className="text-sm text-gray-600">Fraud Reduced</p>
                <p className="text-2xl font-bold text-emerald-600">60%</p>
              </div>
            </div>
            <p className="text-xs text-gray-600">Early detection of fake documents</p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <TrendingDown className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Processing Time</p>
                <p className="text-xl font-bold text-purple-600">3hrs → 30min</p>
              </div>
            </div>
            <p className="text-xs text-gray-600">End-to-end improvement</p>
          </div>

          <div className="p-4 bg-[#DFF5EA] rounded-xl border border-[#1F7A6B]/30">
            <p className="text-xs text-[#1F7A6B] font-medium">
              💡 Only clean, reliable applications move to deeper appraisal
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
