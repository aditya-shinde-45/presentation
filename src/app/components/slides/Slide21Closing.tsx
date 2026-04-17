import { motion } from 'motion/react';
import { Shield, Mail, Linkedin, Globe, ArrowRight } from 'lucide-react';

export function Slide21Closing() {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1F7A6B] via-[#1F7A6B]/90 to-[#1F7A6B]/80">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute bottom-10 left-10 w-80 h-80 bg-[#DFF5EA]/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-16 text-center">
        {/* Shield icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          <Shield className="w-20 h-20 text-[#DFF5EA]" strokeWidth={1.5} />
        </motion.div>

        {/* Main message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-6xl font-bold text-white mb-6">
            Let's Build the Future of Lending
          </h1>
          <p className="text-2xl text-[#DFF5EA] mb-4">
            Smarter. Faster. Fairer.
          </p>
        </motion.div>

        {/* Value proposition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="grid grid-cols-3 gap-6 mb-16 max-w-4xl"
        >
          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-4xl font-bold text-white mb-2">72%</div>
            <p className="text-sm text-[#DFF5EA]">Faster Decisions</p>
          </div>
          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-4xl font-bold text-white mb-2">60%</div>
            <p className="text-sm text-[#DFF5EA]">Reduced Fraud</p>
          </div>
          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <div className="text-4xl font-bold text-white mb-2">100%</div>
            <p className="text-sm text-[#DFF5EA]">Explainable AI</p>
          </div>
        </motion.div>

        {/* Contact section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-8">
            <a 
              href="mailto:team@creditshield.ai" 
              className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl border border-white/30 transition-all group"
            >
              <Mail className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">team@creditshield.ai</span>
            </a>
            
            <a 
              href="https://creditshield.ai" 
              className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl border border-white/30 transition-all group"
            >
              <Globe className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">creditshield.ai</span>
            </a>
          </div>

          {/* CTA button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="px-8 py-4 bg-white text-[#1F7A6B] rounded-full font-bold text-lg hover:bg-[#DFF5EA] transition-colors inline-flex items-center gap-3 shadow-2xl">
              Schedule a Demo
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12"
        >
          <p className="text-[#DFF5EA]/80 text-sm">
            CreditShield - AI-Powered Loan Intelligence Platform
          </p>
        </motion.div>
      </div>
    </div>
  );
}
