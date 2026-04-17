import { FileCheck, Users, Workflow, UserCheck, ShieldCheck, Database, Cpu, Target, BarChart3, CheckCircle2, AlertTriangle, Lock, Award, Box, Zap, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { SlideData } from './slides-data';
import * as CustomSlides from './slides';

interface SlideProps {
  slide: SlideData;
  slideNumber: number;
  totalSlides: number;
  showNotes: boolean;
}

const iconMap: { [key: string]: any } = {
  FileCheck,
  Users,
  Workflow,
  UserCheck,
  ShieldCheck,
  Database,
  Cpu,
  Target,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Award,
  Box,
  Zap,
  Lightbulb,
};

// Custom slide mapping
const customSlideComponents: { [key: number]: React.ComponentType } = {
  1: CustomSlides.Slide01Cover,
  2: CustomSlides.Slide02Problem,
  3: CustomSlides.Slide03Solution,
  4: CustomSlides.Slide04ProductFlow,
  5: CustomSlides.Slide05BorrowerJourney,
  6: CustomSlides.Slide06DocumentAI,
  7: CustomSlides.Slide07DataCapture,
  8: CustomSlides.Slide08DataProcessing,
  9: CustomSlides.Slide09FeatureExtraction,
  10: CustomSlides.Slide10AIEngine,
  11: CustomSlides.Slide11RiskOutput,
  12: CustomSlides.Slide12LoanAppraisal,
  13: CustomSlides.Slide13Dashboard,
  14: CustomSlides.Slide14Lifecycle,
  15: CustomSlides.Slide15DocumentAIImpact,
  16: CustomSlides.Slide16Security,
  17: CustomSlides.Slide17ResponsibleAI,
  18: CustomSlides.Slide18Architecture,
  19: CustomSlides.Slide19Differentiators,
  20: CustomSlides.Slide20Summary,
  21: CustomSlides.Slide21Closing,
};

export function Slide({ slide, slideNumber, totalSlides, showNotes }: SlideProps) {
  const Icon = slide.icon ? iconMap[slide.icon] : null;

  // Check if custom slide exists for this slide number
  const CustomSlideComponent = customSlideComponents[slideNumber];

  return (
    <motion.div
      key={slideNumber}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col"
    >
      {/* Render custom slide if available */}
      {CustomSlideComponent ? (
        <div className="flex-1 relative">
          <CustomSlideComponent />
          
          {/* Speaker notes overlay for custom slides */}
          {showNotes && slide.speakerNotes && (
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/95 backdrop-blur-sm border-t-2 border-gray-100">
              <p className="text-xs text-gray-400 mb-2">SPEAKER NOTES</p>
              <p className="text-sm text-gray-600 italic leading-relaxed">{slide.speakerNotes}</p>
            </div>
          )}
        </div>
      ) : (
        /* Default slide rendering for slides without custom components */
        <div className="p-12 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <div className="flex-1">
              {slide.slideType === 'cover' ? (
                <div className="space-y-6">
                  <div className="inline-block px-4 py-2 bg-[#DFF5EA] rounded-full">
                    <span className="text-[#1F7A6B] text-sm">AI-Powered Lending Platform</span>
                  </div>
                  <h1 className="text-6xl text-[#1A1A1A] mb-4">
                    {slide.title}
                  </h1>
                  {slide.subtitle && (
                    <p className="text-2xl text-gray-600">{slide.subtitle}</p>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  {Icon && (
                    <div className="w-14 h-14 bg-[#DFF5EA] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-[#1F7A6B]" />
                    </div>
                  )}
                  <h2 className="text-4xl text-[#1A1A1A]">{slide.title}</h2>
                </div>
              )}
            </div>
            
            {slide.slideType !== 'cover' && (
              <div className="text-right text-sm text-gray-400">
                <div>{slideNumber} / {totalSlides}</div>
              </div>
            )}
          </div>

          {/* Content */}
          {slide.slideType !== 'cover' && (
            <div className="flex-1 space-y-6">
              {/* Bullets */}
              {slide.bullets && slide.bullets.length > 0 && (
                <div className="space-y-4">
                  {slide.bullets.map((bullet, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-2 h-2 bg-[#1F7A6B] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform" />
                      <p className="text-lg text-[#1A1A1A] leading-relaxed">{bullet}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Visual suggestion hint */}
              {slide.visualSuggestion && (
                <div className="mt-8 p-6 bg-[#F4FBF7] rounded-2xl border-2 border-[#DFF5EA]">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-[#1F7A6B] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#1F7A6B] mb-1">Visual Element</p>
                      <p className="text-sm text-gray-600">{slide.visualSuggestion}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Speaker notes */}
          {showNotes && slide.speakerNotes && (
            <div className="mt-8 pt-6 border-t-2 border-gray-100">
              <p className="text-xs text-gray-400 mb-2">SPEAKER NOTES</p>
              <p className="text-sm text-gray-600 italic leading-relaxed">{slide.speakerNotes}</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}