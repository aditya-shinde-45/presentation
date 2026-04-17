import { motion } from 'motion/react';
import { Layers, Brain, Shield, CheckCircle, Zap } from 'lucide-react';

export function Slide19Differentiators() {
  const usps = [
    {
      icon: Layers,
      title: 'End-to-End Platform',
      description: 'Complete LOS, not just scoring API',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Brain,
      title: 'AI-First Explainable',
      description: 'Black-box solved with transparency',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: Shield,
      title: 'AA-Ready Production',
      description: 'Setu AA integration roadmap',
      color: 'from-emerald-500 to-teal-600'
    },
    {
      icon: CheckCircle,
      title: 'Compliance Built-In',
      description: 'Audit trail & policy checks',
      color: 'from-orange-500 to-amber-600'
    },
    {
      icon: Zap,
      title: 'Fast, No Trade-off',
      description: 'Speed without sacrificing quality',
      color: 'from-pink-500 to-rose-600'
    },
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
        <div className="inline-block px-6 py-2 bg-[#1F7A6B]/10 rounded-full mb-4">
          <span className="text-[#1F7A6B] text-sm font-semibold">COMPETITIVE ADVANTAGE</span>
        </div>
        <h2 className="text-6xl font-bold text-[#1A1A1A] mb-4">
          Why CreditShield Wins
        </h2>
        <p className="text-lg text-gray-600">Built different from the ground up</p>
      </motion.div>

      {/* USP Cards */}
      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-8 max-w-6xl">
          {/* Top row - 3 cards */}
          {usps.slice(0, 3).map((usp, index) => {
            const Icon = usp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateY: -20 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6, type: 'spring' }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group cursor-pointer"
              >
                <div className="h-full bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${usp.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-20 h-20 bg-gradient-to-br ${usp.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" strokeWidth={2} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">
                      {usp.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed">
                      {usp.description}
                    </p>

                    {/* Checkmark indicator */}
                    <div className="mt-6 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#1F7A6B]" />
                      <span className="text-sm font-semibold text-[#1F7A6B]">Advantage</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom row - 2 cards centered */}
          <div className="col-span-3 flex justify-center gap-8">
            {usps.slice(3).map((usp, index) => {
              const Icon = usp.icon;
              return (
                <motion.div
                  key={index + 3}
                  initial={{ opacity: 0, y: 50, rotateY: -20 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ delay: (index + 3) * 0.15, duration: 0.6, type: 'spring' }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="w-80 group cursor-pointer"
                >
                  <div className="h-full bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${usp.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                    
                    <div className="relative z-10">
                      <div className={`w-20 h-20 bg-gradient-to-br ${usp.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                        <Icon className="w-10 h-10 text-white" strokeWidth={2} />
                      </div>

                      <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">
                        {usp.title}
                      </h3>

                      <p className="text-gray-600 leading-relaxed">
                        {usp.description}
                      </p>

                      <div className="mt-6 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-[#1F7A6B]" />
                        <span className="text-sm font-semibold text-[#1F7A6B]">Advantage</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
