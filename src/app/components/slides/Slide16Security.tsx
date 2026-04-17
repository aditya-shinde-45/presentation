import { motion } from 'motion/react';
import { Lock, Shield, FileText, Key, CheckCircle } from 'lucide-react';

export function Slide16Security() {
  const securityLayers = [
    {
      icon: Lock,
      title: 'Encryption',
      description: 'Bank-grade 256-bit encryption for all data at rest and in transit',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Key,
      title: 'Access Control',
      description: 'Role-based permissions with multi-factor authentication',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: FileText,
      title: 'Audit Trail',
      description: 'Complete logging of every action and decision for compliance',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Shield,
      title: 'Data Privacy',
      description: 'Consent-based access with full regulatory compliance',
      color: 'from-purple-500 to-indigo-600',
    },
  ];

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
          Built for Trust & Compliance
        </h2>
        <p className="text-lg text-gray-600">Multi-layered security protecting every transaction</p>
      </motion.div>

      {/* Security layers - clean grid */}
      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-8 max-w-5xl">
          {securityLayers.map((layer, index) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 + 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${layer.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-20 h-20 bg-gradient-to-br ${layer.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-10 h-10 text-white" strokeWidth={2} />
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-bold text-[#1A1A1A] mb-4">
                      {layer.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {layer.description}
                    </p>

                    {/* Checkmark */}
                    <div className="mt-6 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#1F7A6B]" />
                      <span className="text-sm font-semibold text-[#1F7A6B]">Enterprise-Ready</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom compliance badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-12 flex items-center justify-center gap-6"
      >
        <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border-2 border-[#1F7A6B]/20">
          <Lock className="w-7 h-7 text-[#1F7A6B]" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">Bank-Grade Security</p>
            <p className="text-xs text-gray-600">AES 256-bit encryption</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border-2 border-emerald-200">
          <CheckCircle className="w-7 h-7 text-emerald-600" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">Fully Compliant</p>
            <p className="text-xs text-gray-600">RBI guidelines adherence</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border-2 border-blue-200">
          <FileText className="w-7 h-7 text-blue-600" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">Complete Audit Trail</p>
            <p className="text-xs text-gray-600">Every action logged</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
