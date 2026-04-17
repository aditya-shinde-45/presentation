import { motion } from 'motion/react';
import { ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';

export function Slide08DataProcessing() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-[#F4FBF7] p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-3">
          AI Data Pipeline
        </h2>
        <p className="text-lg text-gray-600">Transforming chaos into clarity</p>
      </motion.div>

      {/* Before / After comparison */}
      <div className="flex-1 flex items-center gap-8">
        {/* LEFT: Messy data */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex-1 bg-white rounded-2xl shadow-xl p-6 border-2 border-red-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <h3 className="text-xl font-bold text-red-700">Raw Bank Statement</h3>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 font-mono text-xs overflow-hidden">
            {/* Messy table */}
            <div className="space-y-2">
              <div className="flex gap-4 text-gray-400 border-b border-gray-300 pb-2">
                <span className="w-24">DATE</span>
                <span className="w-32">DESCRIPTION</span>
                <span className="w-20">CREDIT</span>
                <span className="w-20">DEBIT</span>
              </div>
              
              <div className="flex gap-4 text-red-600">
                <span className="w-24">12/03/2024</span>
                <span className="w-32 truncate">SAL TRANSFER</span>
                <span className="w-20">45,000.00</span>
                <span className="w-20">-</span>
              </div>
              
              <div className="flex gap-4 text-red-600">
                <span className="w-24 bg-red-100">15-Mar-24</span>
                <span className="w-32 truncate">UPI/MERCHANT</span>
                <span className="w-20">-</span>
                <span className="w-20 bg-red-100">2,500</span>
              </div>
              
              <div className="flex gap-4 text-red-600">
                <span className="w-24">20/3/24</span>
                <span className="w-32 truncate">EMI DEBIT</span>
                <span className="w-20 bg-red-100">NULL</span>
                <span className="w-20">15,000.0</span>
              </div>
              
              <div className="flex gap-4 text-red-600">
                <span className="w-24 bg-red-100">25.03.2024</span>
                <span className="w-32 truncate">DEPOSIT</span>
                <span className="w-20 bg-red-100">10000</span>
                <span className="w-20">-</span>
              </div>
            </div>
          </div>

          {/* Issues highlighted */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-xs text-red-600">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
              <span>Inconsistent date formats</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-red-600">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
              <span>Mixed number formats (commas, decimals)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-red-600">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
              <span>Missing values, NULL entries</span>
            </div>
          </div>
        </motion.div>

        {/* CENTER: Arrow with AI label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="p-6 bg-gradient-to-br from-[#1F7A6B] to-[#1F7A6B]/80 rounded-2xl shadow-lg">
            <div className="text-center">
              <p className="text-white text-sm font-bold mb-1">AI CLEANING</p>
              <p className="text-white/80 text-xs">ENGINE</p>
            </div>
          </div>
          <ArrowRight className="w-12 h-12 text-[#1F7A6B]" strokeWidth={3} />
        </motion.div>

        {/* RIGHT: Clean data */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex-1 bg-white rounded-2xl shadow-xl p-6 border-2 border-emerald-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="w-6 h-6 text-emerald-500" />
            <h3 className="text-xl font-bold text-emerald-700">AI-Processed Data</h3>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 font-mono text-xs overflow-hidden">
            {/* Clean table */}
            <div className="space-y-2">
              <div className="flex gap-4 text-gray-400 border-b border-gray-300 pb-2">
                <span className="w-24">date</span>
                <span className="w-32">description</span>
                <span className="w-20">credit</span>
                <span className="w-20">debit</span>
              </div>
              
              <div className="flex gap-4 text-emerald-700">
                <span className="w-24">2024-03-12</span>
                <span className="w-32 truncate">SAL TRANSFER</span>
                <span className="w-20">45000.00</span>
                <span className="w-20">0.00</span>
              </div>
              
              <div className="flex gap-4 text-emerald-700">
                <span className="w-24">2024-03-15</span>
                <span className="w-32 truncate">UPI/MERCHANT</span>
                <span className="w-20">0.00</span>
                <span className="w-20">2500.00</span>
              </div>
              
              <div className="flex gap-4 text-emerald-700">
                <span className="w-24">2024-03-20</span>
                <span className="w-32 truncate">EMI DEBIT</span>
                <span className="w-20">0.00</span>
                <span className="w-20">15000.00</span>
              </div>
              
              <div className="flex gap-4 text-emerald-700">
                <span className="w-24">2024-03-25</span>
                <span className="w-32 truncate">DEPOSIT</span>
                <span className="w-20">10000.00</span>
                <span className="w-20">0.00</span>
              </div>
            </div>
          </div>

          {/* Improvements highlighted */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-xs text-emerald-600">
              <CheckCircle className="w-3 h-3" />
              <span>Standardized date format (YYYY-MM-DD)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-600">
              <CheckCircle className="w-3 h-3" />
              <span>Normalized number formats</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-600">
              <CheckCircle className="w-3 h-3" />
              <span>Handled missing values (NULL → 0.00)</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="text-center mt-8"
      >
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-[#1F7A6B]">AI-powered normalization</span> handles date formats, numeric values, and missing data from any bank
        </p>
      </motion.div>
    </div>
  );
}
