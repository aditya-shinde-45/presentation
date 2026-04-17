import { motion } from 'motion/react';
import { Brain, User, Handshake, Eye, Scale, Shield } from 'lucide-react';

export function Slide17ResponsibleAI() {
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
          AI Supports. Humans Decide.
        </h2>
        <p className="text-lg text-gray-600">Responsible AI for fair lending practices</p>
      </motion.div>

      {/* Main collaboration visual */}
      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center gap-16">
          {/* AI System */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-80"
          >
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-8 shadow-2xl text-white">
              <div className="flex items-center gap-4 mb-6">
                <Brain className="w-16 h-16" strokeWidth={2} />
                <h3 className="text-3xl font-bold">AI System</h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Analyzes patterns</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Generates risk scores</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Explains reasoning</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Flags inconsistencies</p>
                </div>
              </div>

              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <p className="text-xs font-medium mb-1">Role</p>
                <p className="text-lg font-bold">Decision Support</p>
              </div>
            </div>
          </motion.div>

          {/* Collaboration icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, type: 'spring' }}
            className="relative"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-full flex items-center justify-center shadow-2xl">
              <Handshake className="w-12 h-12 text-white" strokeWidth={2} />
            </div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Human Underwriter */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-80"
          >
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 shadow-2xl text-white">
              <div className="flex items-center gap-4 mb-6">
                <User className="w-16 h-16" strokeWidth={2} />
                <h3 className="text-3xl font-bold">Human</h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Reviews insights</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Makes decisions</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Applies judgment</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Takes accountability</p>
                </div>
              </div>

              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <p className="text-xs font-medium mb-1">Role</p>
                <p className="text-lg font-bold">Final Authority</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom principles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-12 flex items-center justify-center gap-6"
      >
        <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-lg border border-gray-200">
          <Eye className="w-6 h-6 text-blue-600" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">Transparent</p>
            <p className="text-xs text-gray-600">Explainable outputs</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-lg border border-gray-200">
          <Scale className="w-6 h-6 text-purple-600" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">Fair</p>
            <p className="text-xs text-gray-600">Unbiased assessment</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-lg border border-gray-200">
          <Shield className="w-6 h-6 text-emerald-600" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">Accountable</p>
            <p className="text-xs text-gray-600">Full audit trail</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
