import { Shield, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function Slide01Cover() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#F4FBF7] via-[#DFF5EA] to-[#1F7A6B]/10">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-[#1F7A6B]/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute bottom-20 left-20 w-80 h-80 bg-[#DFF5EA]/50 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-12">
        {/* Shield icon with glow effect */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 bg-[#1F7A6B] opacity-20 blur-2xl rounded-full" />
          <Shield className="w-24 h-24 text-[#1F7A6B] relative z-10" strokeWidth={1.5} />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-8xl font-bold text-[#1A1A1A] mb-6 tracking-tight">
            CreditShield
          </h1>
          <div className="flex items-center justify-center gap-3 text-2xl text-gray-600 mb-8">
            <span>AI-Powered Loan Intelligence</span>
            <Sparkles className="w-6 h-6 text-[#1F7A6B]" />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="mt-12 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-[#1F7A6B]/20 shadow-lg"
        >
          <p className="text-sm text-[#1F7A6B] font-medium">
            Responsible AI • Explainable Decisions • Production Ready
          </p>
        </motion.div>
      </div>
    </div>
  );
}
