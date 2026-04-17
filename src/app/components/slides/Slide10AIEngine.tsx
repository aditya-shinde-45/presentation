import { motion } from 'motion/react';
import { Brain, FileCheck, Lightbulb, Shield } from 'lucide-react';

export function Slide10AIEngine() {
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
          Intelligent Decision Engine
        </h2>
        <p className="text-lg text-gray-600">AI accuracy meets policy compliance</p>
      </motion.div>

      {/* Dual engine architecture */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Top: Two engines */}
        <div className="flex gap-12 mb-12">
          {/* ML Model */}
          <motion.div
            initial={{ opacity: 0, x: -50, y: -30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-80"
          >
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl p-8 shadow-2xl text-white">
              <div className="flex items-center gap-4 mb-6">
                <Brain className="w-12 h-12" strokeWidth={2} />
                <h3 className="text-2xl font-bold">ML Model</h3>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Predictive scoring</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Pattern recognition</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Behavioral analysis</p>
                </div>
              </div>

              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <p className="text-xs font-medium mb-1">Strength</p>
                <p className="text-lg font-bold">Accuracy</p>
              </div>
            </div>
          </motion.div>

          {/* Rule Engine */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: -30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-80"
          >
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 shadow-2xl text-white">
              <div className="flex items-center gap-4 mb-6">
                <FileCheck className="w-12 h-12" strokeWidth={2} />
                <h3 className="text-2xl font-bold">Rule Engine</h3>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Policy compliance</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Red flag detection</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <p className="text-sm">Regulatory checks</p>
                </div>
              </div>

              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <p className="text-xs font-medium mb-1">Strength</p>
                <p className="text-lg font-bold">Interpretability</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Connecting arrows */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mb-8"
        >
          <svg width="200" height="60" className="overflow-visible">
            <defs>
              <marker
                id="arrowdown1"
                markerWidth="10"
                markerHeight="10"
                refX="5"
                refY="5"
                orient="auto"
              >
                <polygon points="0 0, 10 5, 0 10" fill="#1F7A6B" />
              </marker>
              <marker
                id="arrowdown2"
                markerWidth="10"
                markerHeight="10"
                refX="5"
                refY="5"
                orient="auto"
              >
                <polygon points="0 0, 10 5, 0 10" fill="#1F7A6B" />
              </marker>
            </defs>
            <line x1="60" y1="0" x2="100" y2="50" stroke="#1F7A6B" strokeWidth="3" markerEnd="url(#arrowdown1)" />
            <line x1="140" y1="0" x2="100" y2="50" stroke="#1F7A6B" strokeWidth="3" markerEnd="url(#arrowdown2)" />
          </svg>
        </motion.div>

        {/* Bottom: Combined output */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="w-full max-w-2xl"
        >
          <div className="bg-gradient-to-br from-[#1F7A6B] to-[#1F7A6B]/80 rounded-3xl p-8 shadow-2xl text-white relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#1F7A6B] to-[#DFF5EA] rounded-3xl blur opacity-30" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <Shield className="w-12 h-12" strokeWidth={2} />
                <h3 className="text-3xl font-bold">Risk Assessment</h3>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <p className="text-sm mb-1 opacity-80">Powered by</p>
                  <p className="text-lg font-bold">AI + Human Logic</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <p className="text-sm mb-1 opacity-80">Output type</p>
                  <p className="text-lg font-bold">Explainable & Safe</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#DFF5EA]/20 rounded-xl border border-white/30">
                <Lightbulb className="w-6 h-6 flex-shrink-0" />
                <p className="text-sm">
                  Combines <span className="font-bold">ML prediction accuracy</span> with <span className="font-bold">rule-based compliance</span> for auditable lending decisions
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
