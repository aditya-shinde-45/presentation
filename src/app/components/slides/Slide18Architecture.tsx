import { motion } from 'motion/react';
import { Monitor, Server, Cpu, Database, Layers } from 'lucide-react';

export function Slide18Architecture() {
  const layers = [
    {
      title: 'FRONTEND',
      subtitle: 'React / Mobile Apps',
      components: ['Borrower App', 'Admin Dashboard', 'Underwriter Portal'],
      icon: Monitor,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'BACKEND SERVICES',
      subtitle: 'Microservices Architecture',
      components: ['Auth Service', 'Data Management', 'Workflow Engine', 'Reports API'],
      icon: Server,
      color: 'from-purple-500 to-indigo-600'
    },
    {
      title: 'AI LAYER',
      subtitle: 'Machine Learning Pipeline',
      components: ['Document AI', 'Risk Engine', 'ML Models', 'Feature Extraction'],
      icon: Cpu,
      color: 'from-emerald-500 to-teal-600'
    },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-[#F4FBF7] p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">
          Scalable Modular Architecture
        </h2>
        <p className="text-lg text-gray-600">Cloud-native microservices design</p>
      </motion.div>

      {/* 3-tier architecture */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        {layers.map((layer, index) => {
          const Icon = layer.icon;
          const delay = index * 0.2;
          return (
            <div key={index} className="w-full max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay, duration: 0.6 }}
                className={`bg-gradient-to-r ${layer.color} rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden`}
              >
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{ 
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <Icon className="w-12 h-12" strokeWidth={2} />
                      <div>
                        <h3 className="text-2xl font-bold">{layer.title}</h3>
                        <p className="text-sm opacity-80">{layer.subtitle}</p>
                      </div>
                    </div>
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                      <p className="text-xs font-semibold">Layer {index + 1}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    {layer.components.map((component, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: delay + 0.1 + i * 0.05, duration: 0.3 }}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-center"
                      >
                        <p className="text-sm font-medium">{component}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Connection arrow (except for last) */}
              {index < layers.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ delay: delay + 0.3, duration: 0.4 }}
                  className="flex justify-center py-2"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-gray-400 to-[#1F7A6B]" />
                    <div className="px-4 py-1 bg-[#1F7A6B] rounded-full text-white text-xs font-semibold">
                      APIs
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom tech badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-8 flex items-center justify-center gap-6"
      >
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md border border-gray-200">
          <Layers className="w-5 h-5 text-[#1F7A6B]" />
          <span className="text-sm font-semibold text-gray-800">Cloud-Native</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md border border-gray-200">
          <Database className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-semibold text-gray-800">Microservices</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md border border-gray-200">
          <Server className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-semibold text-gray-800">Container-Ready</span>
        </div>
      </motion.div>
    </div>
  );
}
