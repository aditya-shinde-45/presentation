import { UserPlus, FileCheck, Database, Target, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Slide04ProductFlow() {
  const stages = [
    { icon: UserPlus, label: 'Apply', color: 'from-blue-500 to-blue-600' },
    { icon: FileCheck, label: 'Verify', color: 'from-emerald-500 to-emerald-600' },
    { icon: Database, label: 'Analyze', color: 'from-purple-500 to-purple-600' },
    { icon: Target, label: 'Score', color: 'from-orange-500 to-orange-600' },
    { icon: CheckCircle, label: 'Decide', color: 'from-teal-500 to-teal-600' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4FBF7] to-white p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">
          The CreditShield Journey
        </h2>
        <p className="text-lg text-gray-600">End-to-end loan processing in 5 intelligent stages</p>
      </motion.div>

      {/* Horizontal pipeline */}
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-6xl">
          {/* Background connecting line */}
          <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-emerald-200 to-teal-200" />
          
          {/* Pipeline stages */}
          <div className="relative flex justify-between items-start">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isLast = index === stages.length - 1;
              
              return (
                <div key={index} className="flex flex-col items-center relative" style={{ width: '18%' }}>
                  {/* Node circle */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.2, duration: 0.5, type: 'spring' }}
                    className="relative z-10"
                  >
                    <div className={`w-40 h-40 bg-gradient-to-br ${stage.color} rounded-full flex items-center justify-center shadow-2xl`}>
                      <Icon className="w-16 h-16 text-white" strokeWidth={2} />
                    </div>
                    
                    {/* Pulse effect */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${stage.color} rounded-full`}
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    />
                  </motion.div>

                  {/* Label */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 + 0.3, duration: 0.4 }}
                    className="mt-6 text-center"
                  >
                    <p className="text-2xl font-bold text-[#1A1A1A] mb-2">{stage.label}</p>
                    <div className="w-12 h-1 bg-gradient-to-r from-[#1F7A6B] to-[#DFF5EA] mx-auto rounded-full" />
                  </motion.div>

                  {/* Connecting arrow (except for last) */}
                  {!isLast && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                      className="absolute top-20 -right-8 transform -translate-y-1/2"
                      style={{ width: '100%', transformOrigin: 'left' }}
                    >
                      <svg width="100" height="20" className="overflow-visible">
                        <defs>
                          <marker
                            id={`arrowhead-${index}`}
                            markerWidth="10"
                            markerHeight="10"
                            refX="9"
                            refY="3"
                            orient="auto"
                          >
                            <polygon points="0 0, 10 3, 0 6" fill="#1F7A6B" />
                          </marker>
                        </defs>
                        <line
                          x1="0"
                          y1="10"
                          x2="90"
                          y2="10"
                          stroke="#1F7A6B"
                          strokeWidth="3"
                          markerEnd={`url(#arrowhead-${index})`}
                        />
                      </svg>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Future roadmap indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="mt-12 text-center"
      >
        <div className="inline-block px-6 py-3 bg-[#DFF5EA] rounded-full border border-[#1F7A6B]/20">
          <p className="text-sm text-[#1F7A6B] font-medium">
            🚀 Production: Automated Setu AA Integration
          </p>
        </div>
      </motion.div>
    </div>
  );
}
