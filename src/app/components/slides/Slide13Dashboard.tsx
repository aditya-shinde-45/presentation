import { motion } from 'motion/react';
import { User, FileText, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function Slide13Dashboard() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-[#F4FBF7] p-12 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-2">
          Underwriter Command Center
        </h2>
        <p className="text-gray-600">Complete decision support in one unified dashboard</p>
      </motion.div>

      {/* Desktop dashboard mockup */}
      <div className="flex-1 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        {/* Top navigation bar */}
        <div className="bg-gradient-to-r from-[#1F7A6B] to-[#1F7A6B]/90 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <span className="text-white font-semibold">CreditShield LOS</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-lg text-white text-sm">
              Dashboard
            </div>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex h-full">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Applications</p>
            <div className="space-y-2">
              {[
                { name: 'Rahul Sharma', status: 'reviewing', active: true },
                { name: 'Priya Patel', status: 'verified', active: false },
                { name: 'Amit Kumar', status: 'pending', active: false },
              ].map((app, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    app.active
                      ? 'bg-[#1F7A6B] text-white shadow-md'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <p className={`text-sm font-medium ${app.active ? 'text-white' : 'text-gray-800'}`}>
                    {app.name}
                  </p>
                  <p className={`text-xs ${app.active ? 'text-white/80' : 'text-gray-500'}`}>
                    {app.status}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Main dashboard content */}
          <div className="flex-1 p-6 overflow-auto">
            {/* Borrower profile section */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {/* Profile card */}
              <div className="col-span-2 bg-gradient-to-br from-blue-50 to-white rounded-xl p-5 border border-blue-100">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    RS
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">Rahul Sharma</h3>
                    <p className="text-sm text-gray-600 mb-2">Application #LN-2024-0847</p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        Business Loan
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        ₹5,00,000
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk score */}
              <div className="bg-gradient-to-br from-[#1F7A6B] to-emerald-600 rounded-xl p-5 text-white">
                <p className="text-sm opacity-90 mb-2">Risk Score</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">72</span>
                  <span className="text-xl opacity-75">/100</span>
                </div>
                <div className="mt-3 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full inline-block">
                  <span className="text-xs font-medium">MEDIUM RISK</span>
                </div>
              </div>
            </div>

            {/* Document verification status */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-[#1F7A6B]" />
                <h4 className="font-semibold text-gray-900">Document Verification</h4>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {['Aadhaar Card', 'PAN Card', 'Bank Statement', 'Income Proof'].map((doc, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-medium text-emerald-900">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Analysis summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-5 border border-purple-200">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-gray-900">Financial Health</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Income Stability</span>
                    <span className="font-semibold text-emerald-600">85/100</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Cash Flow</span>
                    <span className="font-semibold text-blue-600">78/100</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Savings Rate</span>
                    <span className="font-semibold text-purple-600">18%</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-5 border border-amber-200">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <h4 className="font-semibold text-gray-900">Flags & Recommendation</h4>
                </div>
                <div className="space-y-2 mb-3">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5" />
                    <p className="text-xs text-amber-800">High EMI burden (38%)</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-amber-200">
                  <p className="text-xs font-semibold text-emerald-700 mb-1">✓ Approve with limit</p>
                  <p className="text-xs text-gray-600">Reduce to ₹4,00,000</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mt-6">
              <button className="flex-1 py-3 bg-[#1F7A6B] text-white rounded-lg font-semibold hover:bg-[#1F7A6B]/90 transition-colors">
                Approve
              </button>
              <button className="flex-1 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Request Info
              </button>
              <button className="flex-1 py-3 bg-white border-2 border-red-200 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
