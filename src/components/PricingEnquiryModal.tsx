import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Send, ShieldCheck, X } from 'lucide-react';
import { EASE_POD, SPRING_TACTILE } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';

export interface PricingTierInfo {
  id: 'trial' | 'pro' | 'enterprise';
  badge: string;
  badgeClass: string;
  monthlyPrice: string;
  annualPrice: string;
  isCustom?: boolean;
  subtitle: string;
}

export interface SubmittedReceipt {
  tierId: PricingTierInfo['id'];
  refId: string;
  planSummary: string;
  isCustom: boolean;
  name: string;
  email: string;
  phone: string;
  organization: string;
  seats: string;
  message: string;
}

interface PricingEnquiryModalProps {
  tier: PricingTierInfo | null;
  annual: boolean;
  onClose: () => void;
  onSubmitted: (receipt: SubmittedReceipt) => void;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error';

const SEAT_OPTIONS = ['1-5 Windows PCs', '6-20 Windows PCs', '20+ PCs / Print Press'];

const makeRefId = (isCustom: boolean) => {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${isCustom ? 'POD-ADM' : 'POD-PLN'}-${num}`;
};

export const PricingEnquiryModal: React.FC<PricingEnquiryModalProps> = ({
  tier,
  annual,
  onClose,
  onSubmitted,
}) => {
  const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL ?? '').trim();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [seats, setSeats] = useState(SEAT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [formBillingAnnual, setFormBillingAnnual] = useState(annual);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setFormBillingAnnual(annual);
    setSubmitState('idle');
    setReceipt(null);
    setErrorMsg('');
    setCopied(false);
  }, [tier, annual]);

  useEffect(() => {
    if (!tier) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tier, onClose]);

  const isCustom = tier?.id === 'enterprise';
  const planSummary = tier
    ? tier.isCustom
      ? 'Enterprise (Custom Quote)'
      : `${tier.badge} (${
          formBillingAnnual ? `$${tier.annualPrice}/yr.` : `$${tier.monthlyPrice}/mo.`
        })`
    : '';

  const buildReceiptText = (r: SubmittedReceipt) =>
    [
      `Reference: ${r.refId}`,
      `Route: ${r.isCustom ? 'Website Admin Custom Enquiry' : 'Plan Registration Details'}`,
      `Plan: ${r.planSummary}`,
      `Name: ${r.name}`,
      `Email: ${r.email}`,
      `Phone / WhatsApp: ${r.phone}`,
      r.organization ? `Organization: ${r.organization}` : null,
      r.isCustom ? `Workstations: ${r.seats}` : null,
      r.message ? `Requirements: ${r.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(buildReceiptText(receipt));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const resetInputs = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setSeats(SEAT_OPTIONS[0]);
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tier) return;

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please fill in your name, email, and phone/WhatsApp number.');
      return;
    }
    if (isCustom && (!organization.trim() || !message.trim())) {
      setErrorMsg('Please enter your organization name and requirements for the website admin.');
      return;
    }

    setErrorMsg('');
    setSubmitState('submitting');

    const snapshot: SubmittedReceipt = {
      tierId: tier.id,
      refId: makeRefId(Boolean(isCustom)),
      planSummary,
      isCustom: Boolean(isCustom),
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      seats,
      message: message.trim(),
    };

    try {
      if (adminEmail) {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(adminEmail)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: snapshot.isCustom
              ? `POD Text Suite Admin Enquiry (${snapshot.refId}) - ${snapshot.organization}`
              : `POD Text Suite Plan Request (${snapshot.refId}) - ${snapshot.planSummary}`,
            _replyto: snapshot.email,
            _template: 'table',
            reference_id: snapshot.refId,
            request_type: snapshot.isCustom ? 'Website Admin Custom Enquiry' : 'Plan Details',
            plan: snapshot.planSummary,
            name: snapshot.name,
            email: snapshot.email,
            phone: snapshot.phone,
            organization: snapshot.organization || 'Not specified',
            seats: snapshot.isCustom ? snapshot.seats : 'Single License',
            requirements: snapshot.message || 'Standard setup requested',
          }),
        });

        const data = await res.json().catch(() => null);
        if (!res.ok || data?.success === 'false' || data?.success === false) {
          throw new Error(data?.message || 'Unable to reach FormSubmit right now.');
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 550));
      }

      setReceipt(snapshot);
      setSubmitState('sent');
      onSubmitted(snapshot);
      resetInputs();
    } catch (err) {
      setSubmitState('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to send right now. Please try again.'
      );
    }
  };

  return (
    <AnimatePresence>
      {tier && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/60 backdrop-blur-sm p-3.5 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: EASE_POD }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pricing-enquiry-title"
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-neutral-200/90 shadow-[0_28px_80px_-18px_rgba(117,101,245,0.35)]"
          >
            <span
              className="pointer-events-none block h-1 w-full bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
              aria-hidden="true"
            />

            <div className="p-5 sm:p-7 space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <PodBrandMark className="h-10 w-10 shrink-0" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tier.badgeClass}`}
                      >
                        {tier.badge}
                      </span>
                      <span className="font-mono-code text-xs font-bold text-[#6b5ce7]">
                        {tier.isCustom
                          ? 'Custom Quote'
                          : formBillingAnnual
                          ? `$${tier.annualPrice}/yr.`
                          : `$${tier.monthlyPrice}/mo.`}
                      </span>
                    </div>
                    <h3
                      id="pricing-enquiry-title"
                      className="text-lg font-extrabold text-[#141416] mt-1"
                    >
                      {isCustom ? 'Send Enquiry to Website Admin' : 'Enter Your Plan Details'}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close form"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-[#141416] hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitState === 'sent' && receipt ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-4 text-center space-y-2">
                    <CheckCircle2 className="h-9 w-9 text-emerald-600 mx-auto" />
                    <div className="space-y-1">
                      <div className="inline-block rounded-full bg-white border border-emerald-200 px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-emerald-700">
                        Ref: {receipt.refId}
                      </div>
                      <h4 className="text-base font-extrabold text-[#141416]">
                        {receipt.isCustom
                          ? 'Enquiry Sent to Website Admin!'
                          : 'Plan Details Submitted!'}
                      </h4>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {receipt.isCustom
                          ? 'Your custom requirements have been queued for the Website Admin.'
                          : `Your ${receipt.planSummary} details have been received.`}
                      </p>
                    </div>
                  </div>

                  {/* Submitted Summary Card */}
                  <div className="rounded-xl bg-[#f4f4f7] border border-neutral-200/90 p-3.5 space-y-2 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-neutral-500">Selected Plan</span>
                      <span className="font-bold text-[#141416] text-right">{receipt.planSummary}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-neutral-500">Applicant</span>
                      <span className="font-semibold text-[#141416] text-right">{receipt.name}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-neutral-500">Contact</span>
                      <span className="font-semibold text-[#141416] text-right">
                        {receipt.email} &bull; {receipt.phone}
                      </span>
                    </div>
                    {receipt.isCustom && (
                      <div className="flex justify-between gap-2">
                        <span className="text-neutral-500">Press / Workstations</span>
                        <span className="font-semibold text-[#6b5ce7] text-right">
                          {receipt.organization} ({receipt.seats})
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyReceipt}
                      className="inline-flex items-center space-x-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 px-3 py-2 text-xs font-semibold text-neutral-700 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-shimmer rounded-lg bg-[#141416] hover:bg-[#7565f5] px-5 py-2 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="flex items-start space-x-2 rounded-xl bg-[#f4f3ff]/80 border border-[#dcd7fe] px-3 py-2.5 text-xs text-neutral-700">
                    <ShieldCheck className="h-4 w-4 text-[#6b5ce7] shrink-0 mt-0.5" />
                    <span>
                      {isCustom
                        ? 'Custom quote enquiries go straight to the Website Admin team for workstation setup.'
                        : 'Share your details below to register your selected plan and license setup.'}
                    </span>
                  </div>

                  {tier.id === 'pro' && (
                    <div className="flex items-center justify-between rounded-xl bg-[#f4f4f7] border border-neutral-200/80 px-3.5 py-2 text-xs">
                      <span className="font-semibold text-neutral-700">Billing Cycle</span>
                      <div className="inline-flex rounded-lg bg-white border border-neutral-200 p-0.5">
                        {[
                          { label: 'Monthly ($10/mo)', value: false },
                          { label: 'Annual ($100/yr)', value: true },
                        ].map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setFormBillingAnnual(opt.value)}
                            className={`px-2.5 py-1 rounded-md font-bold transition-colors cursor-pointer ${
                              formBillingAnnual === opt.value
                                ? 'bg-[#7565f5] text-white'
                                : 'text-neutral-600 hover:text-[#141416]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        {isCustom ? 'Press / Organization *' : 'Publisher / Company'}
                      </label>
                      <input
                        type="text"
                        required={isCustom}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Publishing house or team"
                        className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {isCustom && (
                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        Estimated Windows Workstations
                      </label>
                      <select
                        value={seats}
                        onChange={(e) => setSeats(e.target.value)}
                        className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none"
                      >
                        {SEAT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[#141416] mb-1">
                      {isCustom ? 'Custom Requirements for Admin *' : 'Book Details / Notes (Optional)'}
                    </label>
                    <textarea
                      rows={3}
                      required={isCustom}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isCustom
                          ? 'Describe custom trim sizes, multi-seat licensing, or deployment requirements...'
                          : 'Share typical page counts, DPI format, or questions (optional)...'
                      }
                      className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="flex items-start space-x-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-lg px-4 py-2 text-xs font-semibold text-neutral-600 hover:text-[#141416] hover:bg-neutral-100 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <motion.button
                      type="submit"
                      disabled={submitState === 'submitting'}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_TACTILE}
                      className="btn-shimmer inline-flex items-center space-x-2 rounded-lg bg-[#141416] hover:bg-[#7565f5] disabled:opacity-60 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
                    >
                      {submitState === 'submitting' ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {submitState === 'submitting'
                          ? isCustom
                            ? 'Sending to Admin...'
                            : 'Submitting...'
                          : isCustom
                          ? 'Send to Admin'
                          : 'Submit Plan Details'}
                      </span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
