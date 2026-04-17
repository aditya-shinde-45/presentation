import { motion } from 'motion/react';
import { Upload, Shield, ArrowRight, CheckCircle, Lock } from 'lucide-react';

export function Slide07DataCapture() {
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
          Data Capture Evolution
        </h2>
        <p className="text-lg text-gray-600">From manual uploads to automated AA integration</p>
      </motion.div>

      {/* Timeline: Current → Future */}
      <div className="flex-1 flex items-center gap-16">
        {/* LEFT: Prototype (Current) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex-1"
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-gray-200 relative">
            {/* Badge */}
            <div className="absolute -top-4 left-8 px-4 py-2 bg-gray-600 text-white rounded-full text-sm font-semibold">
              PROTOTYPE
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-3 mb-6">
                <Upload className="w-10 h-10 text-gray-600" />
                <h3 className="text-2xl font-bold text-gray-800">Manual Upload</h3>
              </div>

              {/* Upload flow visualization */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                    📄
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Borrower uploads statements</p>
                    <p className="text-xs text-gray-500">PDF/Excel files</p>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                    🤖
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">AI processes uploaded files</p>
                    <p className="text-xs text-gray-500">Data cleaning & extraction</p>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Analysis complete</p>
                    <p className="text-xs text-gray-500">Ready for risk scoring</p>
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-600">
                  <span className="font-semibold">Status:</span> Currently validated in prototype
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CENTER: Evolution arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <div className="p-6 bg-gradient-to-br from-[#1F7A6B] to-[#1F7A6B]/80 rounded-2xl shadow-xl mb-4">
            <ArrowRight className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
          <p className="text-sm font-bold text-[#1F7A6B]">EVOLUTION</p>
        </motion.div>

        {/* RIGHT: Production (Future) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex-1"
        >
          <div className="bg-gradient-to-br from-[#DFF5EA] to-emerald-50 rounded-3xl shadow-xl p-8 border-2 border-[#1F7A6B]/30 relative">
            {/* Badge */}
            <div className="absolute -top-4 left-8 px-4 py-2 bg-[#1F7A6B] text-white rounded-full text-sm font-semibold flex items-center gap-2">
              <span>🚀</span> PRODUCTION
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-10 h-10 text-[#1F7A6B]" />
                <h3 className="text-2xl font-bold text-[#1F7A6B]">Setu AA Integration</h3>
              </div>

              {/* AA flow visualization */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Lock className="w-6 h-6 text-[#1F7A6B]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-emerald-900">Borrower gives consent</p>
                    <p className="text-xs text-emerald-700">Via Account Aggregator</p>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-emerald-600" />
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">
                    🏦
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-emerald-900">Secure bank API fetch</p>
                    <p className="text-xs text-emerald-700">Real-time transaction data</p>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-emerald-600" />
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-emerald-900">Instant analysis</p>
                    <p className="text-xs text-emerald-700">No manual upload needed</p>
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div className="mt-6 p-4 bg-white rounded-xl border border-emerald-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <p className="text-xs font-semibold text-emerald-900">Benefits:</p>
                </div>
                <ul className="space-y-1 text-xs text-emerald-800">
                  <li>• Cleaner, standardized data</li>
                  <li>• Fully compliant with RBI guidelines</li>
                  <li>• Zero manual effort for borrowers</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom timeline indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-12 flex items-center justify-center gap-4"
      >
        <div className="px-6 py-3 bg-gray-200 rounded-full">
          <p className="text-sm font-medium text-gray-700">Now: Prototype</p>
        </div>
        <ArrowRight className="w-6 h-6 text-gray-400" />
        <div className="px-6 py-3 bg-[#1F7A6B] rounded-full">
          <p className="text-sm font-medium text-white">Q2 2025: Production with Setu AA</p>
        </div>
      </motion.div>
    </div>
  );
}
