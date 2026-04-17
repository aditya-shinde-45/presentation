import { motion } from 'motion/react';
import { User, Upload, Bell } from 'lucide-react';

export function Slide05BorrowerJourney() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4FBF7] to-white p-16 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">
          Borrower Experience
        </h2>
        <p className="text-lg text-gray-600">Simple, fast, transparent application process</p>
      </motion.div>

      {/* Mobile mockups */}
      <div className="flex-1 flex items-center justify-center gap-12">
        {/* Screen 1: Application Form */}
        <motion.div
          initial={{ opacity: 0, x: -50, rotateY: -20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative"
        >
          <div className="w-72 h-[580px] bg-white rounded-[3rem] shadow-2xl p-4 border-8 border-gray-800 relative overflow-hidden">
            {/* Phone notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl" />
            
            {/* Screen content */}
            <div className="h-full bg-gradient-to-br from-[#F4FBF7] to-white rounded-[2rem] p-6 pt-10 overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1F7A6B] rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A]">Apply for Loan</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Full Name</label>
                  <div className="h-10 bg-white border border-gray-200 rounded-lg px-3 flex items-center">
                    <span className="text-sm text-gray-400">Rahul Sharma</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Loan Amount</label>
                  <div className="h-10 bg-white border border-gray-200 rounded-lg px-3 flex items-center">
                    <span className="text-sm text-gray-400">₹ 5,00,000</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Purpose</label>
                  <div className="h-10 bg-white border border-gray-200 rounded-lg px-3 flex items-center">
                    <span className="text-sm text-gray-400">Business</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1 block">Monthly Income</label>
                  <div className="h-10 bg-white border border-gray-200 rounded-lg px-3 flex items-center">
                    <span className="text-sm text-gray-400">₹ 45,000</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="h-11 bg-[#1F7A6B] rounded-xl flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">Continue</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-center">
            <p className="text-sm font-medium text-[#1A1A1A] bg-white px-4 py-2 rounded-full shadow-md">
              1. Application
            </p>
          </div>
        </motion.div>

        {/* Screen 2: Document Upload */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative"
        >
          <div className="w-72 h-[580px] bg-white rounded-[3rem] shadow-2xl p-4 border-8 border-gray-800 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl" />
            
            <div className="h-full bg-gradient-to-br from-[#F4FBF7] to-white rounded-[2rem] p-6 pt-10 overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1F7A6B] rounded-full flex items-center justify-center">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A]">Upload Documents</h3>
              </div>

              <div className="space-y-3">
                {/* Uploaded doc */}
                <div className="p-3 bg-white border border-[#1F7A6B]/30 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#DFF5EA] rounded flex items-center justify-center">
                      <span className="text-xs">📄</span>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#1A1A1A]">Aadhaar Card</p>
                      <p className="text-[10px] text-gray-500">Verified ✓</p>
                    </div>
                  </div>
                  <div className="w-5 h-5 bg-[#1F7A6B] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>

                <div className="p-3 bg-white border border-[#1F7A6B]/30 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#DFF5EA] rounded flex items-center justify-center">
                      <span className="text-xs">📄</span>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#1A1A1A]">PAN Card</p>
                      <p className="text-[10px] text-gray-500">Verified ✓</p>
                    </div>
                  </div>
                  <div className="w-5 h-5 bg-[#1F7A6B] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>

                {/* Upload area */}
                <div className="mt-4 p-8 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Upload Bank Statement</p>
                  <p className="text-[10px] text-gray-400 mt-1">PDF, max 5MB</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-center">
            <p className="text-sm font-medium text-[#1A1A1A] bg-white px-4 py-2 rounded-full shadow-md">
              2. Documents
            </p>
          </div>
        </motion.div>

        {/* Screen 3: Status Tracking */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: 20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="relative"
        >
          <div className="w-72 h-[580px] bg-white rounded-[3rem] shadow-2xl p-4 border-8 border-gray-800 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl" />
            
            <div className="h-full bg-gradient-to-br from-[#F4FBF7] to-white rounded-[2rem] p-6 pt-10 overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#1F7A6B] rounded-full flex items-center justify-center">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A]">Application Status</h3>
              </div>

              {/* Progress steps */}
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#1F7A6B] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A]">Application Submitted</p>
                    <p className="text-xs text-gray-500">Completed</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#1F7A6B] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A]">Documents Verified</p>
                    <p className="text-xs text-gray-500">Completed</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#1F7A6B] rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A]">Risk Assessment</p>
                    <p className="text-xs text-[#1F7A6B]">In Progress...</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 opacity-40">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">4</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Underwriter Review</p>
                    <p className="text-xs text-gray-400">Pending</p>
                  </div>
                </div>
              </div>

              {/* Notification */}
              <div className="absolute bottom-6 left-6 right-6 p-3 bg-[#DFF5EA] rounded-lg border border-[#1F7A6B]/30">
                <p className="text-xs text-[#1F7A6B] font-medium">🔔 You will be notified once review is complete</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-center">
            <p className="text-sm font-medium text-[#1A1A1A] bg-white px-4 py-2 rounded-full shadow-md">
              3. Tracking
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
