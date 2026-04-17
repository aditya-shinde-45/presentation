import { motion } from 'motion/react';
import { FileCheck, X, CheckCircle, Clock, Zap, AlertCircle } from 'lucide-react';

export function Slide06DocumentAI() {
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
          AI Document Intelligence
        </h2>
        <p className="text-lg text-gray-600">From hours of manual review to seconds of AI verification</p>
      </motion.div>

      {/* Before / After split */}
      <div className="flex-1 flex gap-12">
        {/* LEFT: Manual check (old way) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex-1 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-gray-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-700">Manual Review</h3>
              <p className="text-sm text-gray-500">Traditional approach</p>
            </div>
          </div>

          {/* Document mockup - faded/old */}
          <div className="flex-1 bg-gray-100 rounded-2xl p-6 border-2 border-gray-300 relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 bg-gray-700 text-white text-xs rounded-full font-medium">
              Slow & Error-Prone
            </div>

            {/* Mock document */}
            <div className="bg-white rounded-lg p-4 shadow-sm mb-4 opacity-70">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-32" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-5/6" />
                <div className="h-3 bg-gray-200 rounded w-4/6" />
              </div>
            </div>

            {/* Error indicators */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-700">Manual data entry errors</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-700">Missed inconsistencies</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-700">Quality issues overlooked</p>
              </div>
            </div>

            {/* Time indicator */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-gray-400" />
                <p className="text-gray-400 text-xs uppercase">Processing Time</p>
              </div>
              <p className="text-3xl font-bold text-white">2-3 Hours</p>
            </div>
          </div>
        </motion.div>

        {/* CENTER: Arrow/transformation indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col items-center justify-center"
        >
          <div className="p-4 bg-gradient-to-br from-[#1F7A6B] to-[#1F7A6B]/80 rounded-2xl shadow-xl mb-4">
            <Zap className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
          <p className="text-sm font-bold text-[#1F7A6B] rotate-90">AI TRANSFORM</p>
        </motion.div>

        {/* RIGHT: AI verification (new way) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex-1 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#DFF5EA] rounded-xl flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-[#1F7A6B]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#1F7A6B]">AI Verification</h3>
              <p className="text-sm text-emerald-600">Intelligent automation</p>
            </div>
          </div>

          {/* Document mockup - verified */}
          <div className="flex-1 bg-gradient-to-br from-[#DFF5EA] to-emerald-50 rounded-2xl p-6 border-2 border-[#1F7A6B]/30 relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 bg-[#1F7A6B] text-white text-xs rounded-full font-medium flex items-center gap-1">
              <Zap className="w-3 h-3" />
              Fast & Accurate
            </div>

            {/* Mock document */}
            <div className="bg-white rounded-lg p-4 shadow-lg mb-4 border border-emerald-200">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-emerald-100 rounded flex items-center justify-center">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="h-4 bg-emerald-100 rounded w-32" />
                <CheckCircle className="w-5 h-5 text-emerald-600 ml-auto" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-emerald-50 rounded w-full" />
                <div className="h-3 bg-emerald-50 rounded w-5/6" />
                <div className="h-3 bg-emerald-50 rounded w-4/6" />
              </div>
            </div>

            {/* Success indicators */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200 shadow-sm">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <p className="text-sm text-emerald-900 font-medium">Document validity verified</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200 shadow-sm">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <p className="text-sm text-emerald-900 font-medium">All fields complete & valid</p>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-200 shadow-sm">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <p className="text-sm text-emerald-900 font-medium">High quality scan detected</p>
              </div>
            </div>

            {/* Time indicator */}
            <div className="mt-6 p-4 bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-lg text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-emerald-100" />
                <p className="text-emerald-100 text-xs uppercase">Processing Time</p>
              </div>
              <p className="text-3xl font-bold text-white">2-3 Seconds</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-8 flex items-center justify-center gap-8"
      >
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
          <span className="text-gray-700">Validates ID, address, income, financial proofs</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
          <span className="text-gray-700">Detects mismatches, duplicates, poor quality</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
          <span className="text-gray-700">95%+ accuracy, instant results</span>
        </div>
      </motion.div>
    </div>
  );
}
