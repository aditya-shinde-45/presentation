import { motion } from 'motion/react';
import { Shield, FileCheck, Database, Brain, Target, Users, CheckCircle } from 'lucide-react';

export function Slide20Summary() {
  const capabilities = [
    { icon: FileCheck, label: 'AI Document Verification', color: 'from-blue-500 to-cyan-600' },
    { icon: Database, label: 'Transaction Analysis', color: 'from-purple-500 to-indigo-600' },
    { icon: Brain, label: 'Explainable Risk Engine', color: 'from-emerald-500 to-teal-600' },
    { icon: Target, label: 'Policy Compliance', color: 'from-orange-500 to-amber-600' },
    { icon: Users, label: 'Decision Support', color: 'from-pink-500 to-rose-600' },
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
          In Summary
        </h2>
        <p className="text-lg text-gray-600">Complete AI-powered loan origination platform</p>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-5xl">
          {/* Center shield with tagline */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="text-center mb-16"
          >
            <div className="inline-block relative">
              <div className="w-32 h-32 bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-full flex items-center justify-center shadow-2xl mx-auto mb-6">
                <Shield className="w-16 h-16 text-white" strokeWidth={2} />
              </div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-full"
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
            <h3 className="text-4xl font-bold text-[#1A1A1A] mb-3">CreditShield</h3>
            <p className="text-xl text-gray-600">AI-Powered Loan Risk Prediction & LOS Decision Support</p>
          </motion.div>

          {/* Capability pillars */}
          <div className="grid grid-cols-5 gap-6 mb-12">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${capability.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg hover:scale-110 transition-transform`}>
                    <Icon className="w-10 h-10 text-white" strokeWidth={2} />
                  </div>
                  <p className="text-sm font-semibold text-[#1A1A1A] leading-tight">
                    {capability.label}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Key points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="grid grid-cols-3 gap-6"
          >
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                <h4 className="font-bold text-gray-900">Complete Workflow</h4>
              </div>
              <p className="text-sm text-gray-600">
                Application to sanction - end-to-end LOS platform
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-blue-600" />
                <h4 className="font-bold text-gray-900">Explainable AI</h4>
              </div>
              <p className="text-sm text-gray-600">
                Transparent, auditable, and responsible lending decisions
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-purple-600" />
                <h4 className="font-bold text-gray-900">Built for Scale</h4>
              </div>
              <p className="text-sm text-gray-600">
                Cloud-native architecture with modular microservices
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom status banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-8 flex items-center justify-center gap-6"
      >
        <div className="px-6 py-3 bg-emerald-100 border-2 border-emerald-300 rounded-full">
          <span className="text-sm font-bold text-emerald-800">✓ Prototype Validated</span>
        </div>
        
        <div className="px-6 py-3 bg-blue-100 border-2 border-blue-300 rounded-full">
          <span className="text-sm font-bold text-blue-800">✓ AI-Powered Intelligence</span>
        </div>
        
        <div className="px-6 py-3 bg-purple-100 border-2 border-purple-300 rounded-full">
          <span className="text-sm font-bold text-purple-800">🚀 Investor Ready</span>
        </div>
      </motion.div>
    </div>
  );
}