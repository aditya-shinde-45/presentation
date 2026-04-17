import { AlertTriangle, Clock, FileX, TrendingDown, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

export function Slide02Problem() {
  const problems = [
    { icon: Clock, text: 'Slow & manual processing', color: 'text-orange-600' },
    { icon: FileX, text: 'Incomplete, messy data', color: 'text-red-600' },
    { icon: TrendingDown, text: 'Fragmented systems', color: 'text-rose-600' },
    { icon: DollarSign, text: 'High operational costs', color: 'text-amber-600' },
  ];

  return (
    <div className="w-full h-full flex">
      {/* Left side - Dark section */}
      <div className="w-1/2 bg-gradient-to-br from-gray-900 to-gray-800 p-16 flex flex-col justify-center relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-12 h-12 text-orange-500" strokeWidth={2} />
            <h2 className="text-5xl font-bold text-white">The Lending Crisis</h2>
          </div>
          
          <div className="space-y-6">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                >
                  <Icon className={`w-6 h-6 ${problem.color}`} />
                  <p className="text-lg text-gray-200">{problem.text}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg"
          >
            <p className="text-red-300 text-sm font-medium">
              Result: Higher risk, slower decisions, frustrated borrowers
            </p>
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      {/* Right side - Visual chaos representation */}
      <div className="w-1/2 bg-[#F4FBF7] p-16 flex items-center justify-center relative">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Scattered chaotic elements */}
          <motion.div
            animate={{ rotate: [0, -5, 0], y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 p-4 bg-white rounded-lg shadow-lg transform -rotate-12"
          >
            <FileX className="w-8 h-8 text-red-500" />
            <p className="text-xs mt-2 text-gray-600">Missing docs</p>
          </motion.div>

          <motion.div
            animate={{ rotate: [0, 10, 0], y: [0, 15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/3 right-1/4 p-4 bg-white rounded-lg shadow-lg transform rotate-6"
          >
            <Clock className="w-8 h-8 text-orange-500" />
            <p className="text-xs mt-2 text-gray-600">2-3 days</p>
          </motion.div>

          <motion.div
            animate={{ rotate: [0, -8, 0], x: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute bottom-1/3 left-1/3 p-4 bg-white rounded-lg shadow-lg transform -rotate-6"
          >
            <TrendingDown className="w-8 h-8 text-rose-500" />
            <p className="text-xs mt-2 text-gray-600">Data errors</p>
          </motion.div>

          <motion.div
            animate={{ rotate: [0, 12, 0], y: [0, -12, 0] }}
            transition={{ duration: 3.8, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/3 p-4 bg-white rounded-lg shadow-lg transform rotate-12"
          >
            <DollarSign className="w-8 h-8 text-amber-500" />
            <p className="text-xs mt-2 text-gray-600">High costs</p>
          </motion.div>

          {/* Center alert */}
          <div className="text-center z-10">
            <div className="inline-block p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-red-200">
              <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <p className="text-xl font-bold text-gray-800">Broken Process</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
