import { FileCheck, Database, Brain, LayoutDashboard, Users } from 'lucide-react';
import { motion } from 'motion/react';

export function Slide03Solution() {
  const solutions = [
    { 
      icon: FileCheck, 
      title: 'AI Verification', 
      desc: 'Document Intelligence',
      color: 'from-emerald-500 to-teal-600'
    },
    { 
      icon: Database, 
      title: 'Smart Data', 
      desc: 'Transaction Analysis',
      color: 'from-blue-500 to-cyan-600'
    },
    { 
      icon: Brain, 
      title: 'Risk Engine', 
      desc: 'Predictive Scoring',
      color: 'from-purple-500 to-indigo-600'
    },
    { 
      icon: LayoutDashboard, 
      title: 'Unified LOS', 
      desc: 'One Platform',
      color: 'from-orange-500 to-amber-600'
    },
    { 
      icon: Users, 
      title: 'Human Oversight', 
      desc: 'Decision Support',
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
          <span className="text-[#1F7A6B] text-sm font-semibold">COMPLETE SOLUTION</span>
        </div>
        <h2 className="text-6xl font-bold text-[#1A1A1A]">
          One Platform. Complete Intelligence.
        </h2>
      </motion.div>

      {/* Solution cards grid */}
      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-8 max-w-5xl">
          {/* Top row - 3 cards */}
          {solutions.slice(0, 3).map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.5, type: 'spring' }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100">
                  <div className={`w-16 h-16 bg-gradient-to-br ${solution.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{solution.title}</h3>
                  <p className="text-sm text-gray-600">{solution.desc}</p>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom row - 2 cards centered */}
          <div className="col-span-3 flex justify-center gap-8">
            {solutions.slice(3).map((solution, index) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={index + 3}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: (index + 3) * 0.15, duration: 0.5, type: 'spring' }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group w-64"
                >
                  <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100">
                    <div className={`w-16 h-16 bg-gradient-to-br ${solution.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{solution.title}</h3>
                    <p className="text-sm text-gray-600">{solution.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Connection lines visualization */}
      <svg className="absolute inset-0 pointer-events-none opacity-20" style={{ zIndex: 0 }}>
        <motion.path
          d="M 400 300 Q 600 250 800 300"
          stroke="#1F7A6B"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </svg>
    </div>
  );
}
