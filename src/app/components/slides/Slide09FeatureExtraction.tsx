import { motion } from 'motion/react';
import { TrendingUp, DollarSign, PiggyBank, CreditCard, Activity, AlertCircle } from 'lucide-react';

export function Slide09FeatureExtraction() {
  const metrics = [
    { 
      icon: DollarSign, 
      label: 'Monthly Income', 
      value: '₹45,000',
      subtext: 'Avg last 6 months',
      color: 'from-emerald-500 to-emerald-600',
      score: 85
    },
    { 
      icon: Activity, 
      label: 'Cash Flow Stability', 
      value: '87/100',
      subtext: 'Excellent',
      color: 'from-blue-500 to-blue-600',
      score: 87
    },
    { 
      icon: CreditCard, 
      label: 'EMI Burden', 
      value: '32%',
      subtext: 'Of monthly income',
      color: 'from-orange-500 to-orange-600',
      score: 68
    },
    { 
      icon: PiggyBank, 
      label: 'Savings Rate', 
      value: '18%',
      subtext: 'Monthly average',
      color: 'from-purple-500 to-purple-600',
      score: 75
    },
    { 
      icon: TrendingUp, 
      label: 'Spending Pattern', 
      value: 'Consistent',
      subtext: 'Disciplined behavior',
      color: 'from-teal-500 to-teal-600',
      score: 82
    },
    { 
      icon: AlertCircle, 
      label: 'Risk Signals', 
      value: 'Low',
      subtext: '2 minor flags',
      color: 'from-green-500 to-green-600',
      score: 78
    },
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
          Financial Intelligence Extracted
        </h2>
        <p className="text-lg text-gray-600">Converting raw transactions into creditworthiness insights</p>
      </motion.div>

      {/* Metric cards grid */}
      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-6 max-w-6xl">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
                className="relative group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 h-full">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>

                  {/* Label */}
                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1 tracking-wide">
                    {metric.label}
                  </h3>

                  {/* Value */}
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-[#1A1A1A]">{metric.value}</span>
                  </div>

                  {/* Subtext */}
                  <p className="text-xs text-gray-600 mb-3">{metric.subtext}</p>

                  {/* Mini progress bar */}
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.score}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                      className={`h-full bg-gradient-to-r ${metric.color} rounded-full`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-8 text-center"
      >
        <div className="inline-block px-8 py-4 bg-gradient-to-r from-[#1F7A6B] to-[#1F7A6B]/80 rounded-2xl shadow-lg">
          <p className="text-white font-semibold text-lg">
            Creditworthiness = <span className="text-[#DFF5EA]">Consistency</span> + <span className="text-[#DFF5EA]">Discipline</span>, not just income
          </p>
        </div>
      </motion.div>
    </div>
  );
}
