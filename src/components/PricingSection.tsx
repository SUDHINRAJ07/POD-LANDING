import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCircle2 } from 'lucide-react';
import { EASE_POD, Reveal, SPRING_TACTILE } from './MotionPrimitives';
import {
  PricingEnquiryModal,
  type PricingTierInfo,
  type SubmittedReceipt,
} from './PricingEnquiryModal';

interface PricingTier extends PricingTierInfo {
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'trial',
    badge: 'Free Trial',
    badgeClass: 'bg-[#f1f1f5] text-[#141416]',
    monthlyPrice: '0',
    annualPrice: '0',
    subtitle: 'Try all 5 print tools on sample pages.',
    features: [
      'Align, Border & Crop PDF previews',
      'Standard 300 DPI output mode',
      'Single-file Windows batch test',
      '100% offline local processing',
    ],
    ctaLabel: 'Select Plan',
  },
  {
    id: 'pro',
    badge: 'Professional',
    badgeClass: 'bg-[#7565f5] text-white',
    monthlyPrice: '10',
    annualPrice: '100',
    subtitle: 'Full 600 DPI speed for book creators.',
    features: [
      'All 5 modules unlocked (Unlimited)',
      '7-core parallel batch engine',
      '600 & 1200 DPI DeviceGray / CMYK',
      'All 6 standard book trim templates',
    ],
    ctaLabel: 'Select Plan',
    featured: true,
  },
  {
    id: 'enterprise',
    badge: 'Enterprise',
    badgeClass: 'bg-[#1c1c20] text-white',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    isCustom: true,
    subtitle: 'Built for print presses & teams.',
    features: [
      'Multi-PC offline Windows installers',
      'Custom book trims & margin presets',
      'Dedicated team setup & rollout',
      'Priority updates & team support',
    ],
    ctaLabel: 'Contact Us',
  },
];

export const PricingSection: React.FC = () => {
  const [annual, setAnnual] = useState(true);
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [modalTier, setModalTier] = useState<PricingTier | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedReceipt | null>(null);

  return (
    <section
      id="pricing"
      className="py-12 sm:py-16 lg:py-20 bg-[#f4f4f7] border-t border-neutral-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-7 sm:space-y-9">
        {/* Header & Monthly / Annual Toggle */}
        <Reveal className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141416] tracking-tight">
            Flexible pricing for your needs
          </h2>

          <div
            role="radiogroup"
            aria-label="Billing cycle"
            className="inline-flex items-center rounded-2xl bg-white border border-neutral-200/90 p-1.5 shadow-sm"
          >
            {[
              { label: 'Monthly', isAnnual: false, badge: null },
              { label: 'Annual', isAnnual: true, badge: '2 Months Free' },
            ].map((option) => {
              const selected = annual === option.isAnnual;
              return (
                <button
                  key={option.label}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAnnual(option.isAnnual)}
                  className={`relative inline-flex items-center space-x-2 rounded-xl px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-neutral-600 hover:text-[#141416]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="pricingBillingPill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#8b5cf6] shadow-md shadow-[#7565f5]/25"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                  {option.badge && (
                    <span
                      className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-extrabold tracking-wide transition-colors ${
                        selected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f4f3ff] text-[#6b5ce7]'
                      }`}
                    >
                      {option.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 3 Symmetric Pricing Cards */}
        <div
          onMouseLeave={() => setHoveredPlan(null)}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch max-w-5xl mx-auto"
        >
          {PRICING_TIERS.map((tier, idx) => {
            const active = selectedPlan === tier.id;
            const isHovered = hoveredPlan === tier.id;
            const showTopAccent = isHovered || (!hoveredPlan && active);
            const displayedPrice = annual ? tier.annualPrice : tier.monthlyPrice;

            return (
              <Reveal key={tier.id} delay={idx * 0.06} y={14} className="flex h-full">
                <div
                  onMouseEnter={() => setHoveredPlan(tier.id)}
                  className={`relative overflow-hidden w-full h-full rounded-2xl bg-white p-6 sm:p-7 flex flex-col justify-between transition-[border-color,box-shadow] duration-200 border ${
                    showTopAccent
                      ? 'border-[#7565f5] ring-1 ring-[#7565f5]/40 shadow-[0_20px_50px_-15px_rgba(117,101,245,0.28)]'
                      : 'border-neutral-200/90 shadow-sm'
                  }`}
                >
                  {showTopAccent && (
                    <motion.span
                      layoutId="pricingCardTopAccent"
                      transition={SPRING_TACTILE}
                      className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    {/* Top Pill Badge */}
                    <div className="flex justify-center">
                      <span
                        className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${tier.badgeClass}`}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    {/* Price Row (Locked equal height across all 3 cards) */}
                    <div className="mt-5 text-center">
                      <div className="min-h-[46px] flex items-center justify-center">
                        {tier.isCustom ? (
                          <div className="text-3xl sm:text-4xl font-extrabold text-[#141416] tracking-tight leading-none">
                            Custom
                          </div>
                        ) : (
                          <motion.div
                            key={`${tier.id}-${annual ? 'yr' : 'mo'}`}
                            initial={{ opacity: 0.45, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, ease: EASE_POD }}
                            className="inline-flex items-baseline justify-center gap-1"
                          >
                            <span className="text-base font-medium text-neutral-500">$</span>
                            <span className="text-4xl sm:text-[42px] font-extrabold tabular-nums text-[#141416] tracking-tight leading-none">
                              {displayedPrice}
                            </span>
                            <span className="text-sm font-medium text-neutral-500">
                              {annual ? '/yr.' : '/mo.'}
                            </span>
                          </motion.div>
                        )}
                      </div>

                      <p className="mt-3 text-xs sm:text-sm text-neutral-500 leading-relaxed min-h-[22px]">
                        {annual && tier.id === 'pro'
                          ? 'Billed yearly • 2 months free'
                          : tier.subtitle}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="my-5 border-t border-neutral-100" />

                    {/* Checkmark Feature List */}
                    <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start space-x-2.5">
                          <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="pt-6">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setModalTier(tier)}
                      className={`btn-shimmer w-full rounded-lg py-2.5 px-4 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#7565f5] hover:bg-[#6b5ce7] text-white shadow-md shadow-[#7565f5]/25'
                          : 'bg-[#141416] hover:bg-[#2a2a30] text-white shadow-sm'
                      }`}
                    >
                      {active
                        ? tier.id === 'enterprise'
                          ? 'Enquiry Sent'
                          : 'Selected'
                        : tier.ctaLabel}
                    </motion.button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Clean Selection / Submission Feedback */}
        {submittedReceipt && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_POD }}
            className="mx-auto max-w-lg rounded-xl bg-white border border-emerald-200 px-4 py-2.5 flex items-center justify-center space-x-2 text-xs font-semibold text-[#141416] shadow-xs"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              {submittedReceipt.isPaid
                ? `${submittedReceipt.planSummary} payment confirmed (${submittedReceipt.refId}).`
                : submittedReceipt.isCustom
                ? 'Message sent! Our team will follow up shortly.'
                : `${submittedReceipt.planSummary} free trial activated.`}
            </span>
          </motion.div>
        )}
      </div>

      <PricingEnquiryModal
        tier={modalTier}
        annual={annual}
        onClose={() => setModalTier(null)}
        onSubmitted={(receipt) => {
          setSelectedPlan(receipt.tierId);
          setSubmittedReceipt(receipt);
        }}
      />
    </section>
  );
};
