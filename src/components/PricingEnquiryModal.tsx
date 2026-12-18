import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  Lock,
  Send,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { saveRegisteredOrganization } from '../data/indianOrganizations';
import { CompanyOrganizationField } from './CompanyOrganizationField';
import { COUNTRY_OPTIONS, CountryPhoneField, type CountryOption } from './CountryPhoneField';
import { EASE_POD, SPRING_TACTILE } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';
import { QrCodeGraphic } from './QrCodeGraphic';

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
  isPaid: boolean;
  amountPaid?: string;
  paymentMethod?: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  seats: string;
  message: string;
  paidAt?: string;
}

interface PricingEnquiryModalProps {
  tier: PricingTierInfo | null;
  annual: boolean;
  onClose: () => void;
  onSubmitted: (receipt: SubmittedReceipt) => void;
}

type ModalStep = 'details' | 'payment' | 'processing_payment' | 'sent';
type PaymentMethod = 'card' | 'upi' | 'netbanking';

const SEAT_OPTIONS = ['1-5 Workstations', '6-20 Workstations', '20+ Workstations'];

const BANK_OPTIONS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra'];

const UPI_APPS = [
  { label: 'GPay', handle: 'okicici' },
  { label: 'PhonePe', handle: 'ybl' },
  { label: 'Paytm', handle: 'paytm' },
  { label: 'BHIM', handle: 'upi' },
];

const PAYMENT_PHASES = [
  'Connecting securely to payment gateway...',
  'Verifying payment authorization...',
  'Confirming license & generating receipt...',
];

const DEFAULT_CUSTOM_REQUIREMENTS = [
  'We need an offline multi-seat license for our book team.',
  'We require 600 DPI PDF optimization and trim alignment.',
  'Please share custom trim templates and batch presets.',
  'Let us know enterprise pricing and setup availability.',
].join('\n');

const makeRefId = (prefix: string) => `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

const detectCardNetwork = (num: string): 'VISA' | 'MC' | 'RUPAY' | null => {
  const clean = num.replace(/\D/g, '');
  if (!clean) return null;
  if (clean.startsWith('5') || clean.startsWith('2')) return 'MC';
  if (clean.startsWith('6')) return 'RUPAY';
  if (clean.startsWith('4')) return 'VISA';
  return null;
};

export const PricingEnquiryModal: React.FC<PricingEnquiryModalProps> = ({
  tier,
  annual,
  onClose,
  onSubmitted,
}) => {
  const [step, setStep] = useState<ModalStep>('details');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRY_OPTIONS[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [organization, setOrganization] = useState('');
  const [seats, setSeats] = useState(SEAT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [formBillingAnnual, setFormBillingAnnual] = useState(annual);
  const [submitting, setSubmitting] = useState(false);
  const [payPhaseIdx, setPayPhaseIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  // Manual Checkout Inputs (Zero Pre-Fills)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [selectedUpiApp, setSelectedUpiApp] = useState(UPI_APPS[0]);
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState(BANK_OPTIONS[0]);

  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copied, setCopied] = useState(false);
  const payTimersRef = useRef<number[]>([]);

  const clearPayTimers = () => {
    payTimersRef.current.forEach((id) => window.clearTimeout(id));
    payTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearPayTimers();
  }, []);

  useEffect(() => {
    clearPayTimers();
    setFormBillingAnnual(annual);
    setStep('details');
    setSubmitting(false);
    setPayPhaseIdx(0);
    setReceipt(null);
    setErrorMsg('');
    setCopied(false);
    setFullName('');
    setEmail('');
    setSelectedCountry(COUNTRY_OPTIONS[0]);
    setPhoneNumber('');
    setOrganization('');
    setSeats(SEAT_OPTIONS[0]);
    setMessage(tier?.id === 'enterprise' ? DEFAULT_CUSTOM_REQUIREMENTS : '');
    setPaymentMethod('card');
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
    setCardHolder('');
    setSelectedUpiApp(UPI_APPS[0]);
    setUpiId('');
  }, [tier, annual]);

  useEffect(() => {
    if (!tier) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step !== 'processing_payment') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tier, step, onClose]);

  const isCustom = tier?.id === 'enterprise';
  const isPaidPlan = tier?.id === 'pro';
  const unitPrice = tier
    ? formBillingAnnual
      ? tier.annualPrice
      : tier.monthlyPrice
    : '0';
  const billingSuffix = formBillingAnnual ? '/yr.' : '/mo.';
  const planSummary = tier
    ? tier.isCustom
      ? 'Enterprise (Custom Quote)'
      : `${tier.badge} ($${unitPrice}${billingSuffix})`
    : '';

  const fullPhone = `${selectedCountry.dial} ${phoneNumber.trim()}`.trim();
  const cardNetwork = detectCardNetwork(cardNumber);

  // Authentic UPI QR deep-link payload dynamically matching selected amount
  const upiQrPayload = `upi://pay?pa=podtextsuite@${selectedUpiApp.handle}&pn=POD%20Text%20Suite&am=${unitPrice}.00&cu=USD&tn=POD-${tier?.badge ?? 'Pro'}`;

  const validateDetails = (): boolean => {
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return false;
    }
    const digitCount = phoneNumber.replace(/\D/g, '').length;
    if (digitCount < selectedCountry.minDigits || digitCount > selectedCountry.maxDigits) {
      const rangeLabel =
        selectedCountry.minDigits === selectedCountry.maxDigits
          ? `${selectedCountry.maxDigits}-digit`
          : `${selectedCountry.minDigits} to ${selectedCountry.maxDigits}-digit`;
      setErrorMsg(
        `Please enter a valid ${rangeLabel} mobile number for ${selectedCountry.name} (${selectedCountry.dial}).`
      );
      return false;
    }
    if (isCustom && (!organization.trim() || !message.trim())) {
      setErrorMsg('Please provide your company name and project requirements.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const buildSnapshot = (paid: boolean, methodLabel?: string): SubmittedReceipt => {
    const prefix = paid ? 'TXN-POD' : isCustom ? 'POD-ENT' : 'POD-TRL';
    const dateStamp = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    return {
      tierId: tier!.id,
      refId: makeRefId(prefix),
      planSummary,
      isCustom: Boolean(isCustom),
      isPaid: paid,
      amountPaid: paid ? `$${unitPrice}.00` : undefined,
      paymentMethod: methodLabel,
      name: fullName.trim(),
      email: email.trim(),
      phone: fullPhone,
      organization: organization.trim(),
      seats,
      message: message.trim(),
      paidAt: dateStamp,
    };
  };

  const finalizeDirectSubmission = async () => {
    if (!tier) return;
    setSubmitting(true);
    setErrorMsg('');
    await new Promise((resolve) => window.setTimeout(resolve, 600));

    const snapshot = buildSnapshot(false);
    if (organization.trim()) {
      saveRegisteredOrganization(organization.trim());
    }

    setSubmitting(false);
    setReceipt(snapshot);
    setStep('sent');
    onSubmitted(snapshot);
  };

  const runGatewayAuthorization = (methodLabel: string) => {
    if (!tier) return;
    clearPayTimers();
    setErrorMsg('');
    setPayPhaseIdx(0);
    setStep('processing_payment');

    const t1 = window.setTimeout(() => setPayPhaseIdx(1), 850);
    const t2 = window.setTimeout(() => setPayPhaseIdx(2), 1700);
    const t3 = window.setTimeout(() => {
      const snapshot = buildSnapshot(true, methodLabel);
      if (organization.trim()) {
        saveRegisteredOrganization(organization.trim());
      }
      setReceipt(snapshot);
      setStep('sent');
      onSubmitted(snapshot);
    }, 2550);

    payTimersRef.current = [t1, t2, t3];
  };

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tier || !validateDetails()) return;

    if (isPaidPlan) {
      setStep('payment');
      return;
    }

    await finalizeDirectSubmission();
  };

  const handleManualPay = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      const [mmStr, yyStr] = cardExpiry.split('/');
      const mm = Number(mmStr);
      if (digits.length < 13) {
        setErrorMsg('Please enter a valid 13 to 16-digit card number.');
        return;
      }
      if (!mmStr || !yyStr || yyStr.length < 2 || mm < 1 || mm > 12) {
        setErrorMsg('Please enter a valid card expiry date (MM/YY).');
        return;
      }
      if (cardCvc.trim().length < 3) {
        setErrorMsg('Please enter a valid 3 or 4-digit CVV/CVC.');
        return;
      }
      if (!cardHolder.trim()) {
        setErrorMsg('Please enter the cardholder name.');
        return;
      }
      runGatewayAuthorization(`${cardNetwork ?? 'CARD'} •••• ${digits.slice(-4)}`);
      return;
    }

    if (paymentMethod === 'upi') {
      const trimmedUpi = upiId.trim();
      if (!/^[^\s@]+@[a-zA-Z0-9.-]+$/.test(trimmedUpi)) {
        setErrorMsg('Please enter a valid UPI ID (e.g., name@okicici).');
        return;
      }
      runGatewayAuthorization(`UPI • ${trimmedUpi}`);
      return;
    }

    runGatewayAuthorization(`Net Banking • ${selectedBank}`);
  };

  const handleSelectUpiApp = (app: (typeof UPI_APPS)[number]) => {
    setSelectedUpiApp(app);
    const localPart = upiId.split('@')[0]?.trim();
    if (localPart) {
      setUpiId(`${localPart}@${app.handle}`);
    }
  };

  const handleFormatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    setCardNumber(digits.replace(/(.{4})/g, '$1 ').trim());
  };

  const handleFormatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    setCardExpiry(digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);
  };

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    const text = [
      `Reference: ${receipt.refId}`,
      `Plan: ${receipt.planSummary}`,
      receipt.isPaid ? `Paid: ${receipt.amountPaid} via ${receipt.paymentMethod}` : null,
      `Name: ${receipt.name}`,
      `Email: ${receipt.email}`,
      `Mobile: ${receipt.phone}`,
      receipt.organization ? `Organization: ${receipt.organization}` : null,
      receipt.isCustom ? `Workstations: ${receipt.seats}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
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
          onClick={() => {
            if (step !== 'processing_payment') onClose();
          }}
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
            className={`relative w-full ${
              step === 'processing_payment' || (step === 'sent' && !receipt?.isPaid)
                ? 'max-w-[380px]'
                : step === 'payment' || step === 'sent'
                ? 'max-w-[440px]'
                : 'max-w-xl'
            } max-h-[94vh] overflow-y-auto rounded-2xl bg-white border border-neutral-200/90 shadow-[0_28px_80px_-18px_rgba(117,101,245,0.35)] transition-[max-width] duration-200`}
          >
            <span
              className="pointer-events-none block h-1 w-full bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
              aria-hidden="true"
            />

            <div
              className={
                step === 'sent' && !receipt?.isPaid
                  ? 'p-5 space-y-3'
                  : 'p-5 sm:p-6 space-y-4'
              }
            >
              {/* Top Modal Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <PodBrandMark className="h-9 w-9 shrink-0" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tier.badgeClass}`}
                      >
                        {tier.badge}
                      </span>
                      <span className="font-mono-code text-xs font-bold text-[#6b5ce7]">
                        {tier.isCustom ? 'Custom Quote' : `$${unitPrice}${billingSuffix}`}
                      </span>
                    </div>
                    {!(step === 'sent' && !receipt?.isPaid) && (
                      <h3
                        id="pricing-enquiry-title"
                        className="text-lg font-extrabold text-[#141416] mt-1"
                      >
                        {step === 'payment'
                          ? 'Secure Checkout'
                          : step === 'processing_payment'
                          ? 'Processing Payment'
                          : step === 'sent'
                          ? 'Order Confirmed'
                          : isCustom
                          ? 'Request Custom Quote'
                          : 'Enter Your Plan Details'}
                      </h3>
                    )}
                  </div>
                </div>

                {step !== 'processing_payment' && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-[#141416] hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* STEP 1: USER DETAILS FORM */}
              {step === 'details' && (
                <form onSubmit={handleDetailsSubmit} className="space-y-4">
                  {isPaidPlan && (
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
                        Mobile Number *
                      </label>
                      <CountryPhoneField
                        selectedCountry={selectedCountry}
                        onSelectCountry={setSelectedCountry}
                        phoneNumber={phoneNumber}
                        onChangePhoneNumber={setPhoneNumber}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        {isCustom ? 'Company / Organization *' : 'Company / Organization'}
                      </label>
                      <CompanyOrganizationField
                        value={organization}
                        onChange={setOrganization}
                        required={isCustom}
                      />
                    </div>
                  </div>

                  {isCustom && (
                    <div>
                      <label className="block text-xs font-bold text-[#141416] mb-1">
                        Team Size / Workstations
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
                    <label className="block text-xs font-bold text-[#141416] mb-1.5">
                      {isCustom ? 'Project Requirements *' : 'Book Details / Notes (Optional)'}
                    </label>
                    <textarea
                      rows={isCustom ? 5 : 4}
                      required={isCustom}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isCustom
                          ? 'Describe your team size, trim specs, and requirements...'
                          : 'Share typical page counts, DPI format, or questions (optional)...'
                      }
                      className="w-full min-h-[124px] rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3.5 py-2.5 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none resize-none leading-relaxed"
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
                      disabled={submitting}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_TACTILE}
                      className="btn-shimmer inline-flex items-center space-x-2 rounded-lg bg-[#141416] hover:bg-[#7565f5] disabled:opacity-60 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : isPaidPlan ? (
                        <CreditCard className="h-3.5 w-3.5" />
                      ) : (
                        <Send className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {submitting
                          ? 'Processing...'
                          : isPaidPlan
                          ? `Continue to Payment ($${unitPrice})`
                          : isCustom
                          ? 'Send Message'
                          : 'Activate Free Trial'}
                      </span>
                    </motion.button>
                  </div>
                </form>
              )}

              {/* STEP 2: PAYMENT GATEWAY (MANUAL ENTRY + REAL SCANNABLE QR) */}
              {step === 'payment' && (
                <form onSubmit={handleManualPay} className="space-y-4">
                  {/* Order Summary Strip */}
                  <div className="rounded-xl bg-[#f4f4f7] border border-neutral-200/90 px-4 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-[#141416] truncate">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>POD Text Suite &mdash; {tier.badge}</span>
                      </div>
                      <div className="text-[11px] text-neutral-500 truncate mt-0.5">
                        {fullName} &bull; {email}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-lg font-extrabold font-mono-code text-[#141416]">
                        ${unitPrice}.00
                      </div>
                      <div className="text-[10px] font-semibold text-[#6b5ce7]">
                        {formBillingAnnual ? 'Billed Annually' : 'Billed Monthly'}
                      </div>
                    </div>
                  </div>

                  {/* Method Tabs */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card' as const, label: 'Card', icon: <CreditCard className="h-3.5 w-3.5" /> },
                      { id: 'upi' as const, label: 'UPI / QR', icon: <Smartphone className="h-3.5 w-3.5" /> },
                      {
                        id: 'netbanking' as const,
                        label: 'Net Banking',
                        icon: <Building2 className="h-3.5 w-3.5" />,
                      },
                    ].map((method) => {
                      const active = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => {
                            setPaymentMethod(method.id);
                            setErrorMsg('');
                          }}
                          className={`flex items-center justify-center space-x-1.5 rounded-xl border py-2.5 px-2 text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#f4f3ff] border-[#7565f5] text-[#6b5ce7] shadow-xs'
                              : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300'
                          }`}
                        >
                          {method.icon}
                          <span>{method.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Manual Card Input Box (Blank by default) */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3 rounded-xl border border-neutral-200/90 p-4 bg-[#f4f4f7]/45">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-bold text-[#141416]">
                            Card Number *
                          </label>
                          <div className="flex items-center space-x-1">
                            {(['VISA', 'MC', 'RUPAY'] as const).map((net) => (
                              <span
                                key={net}
                                className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider border transition-colors ${
                                  cardNetwork === net
                                    ? 'bg-[#141416] border-[#141416] text-white'
                                    : 'bg-white border-neutral-200 text-neutral-400'
                                }`}
                              >
                                {net}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="relative">
                          <input
                            type="text"
                            inputMode="numeric"
                            required
                            autoComplete="cc-number"
                            value={cardNumber}
                            onChange={(e) => handleFormatCardNumber(e.target.value)}
                            placeholder="0000 0000 0000 0000"
                            className="w-full rounded-xl border border-neutral-200 bg-white pl-3 pr-9 py-2.5 font-mono-code text-sm text-[#141416] focus:border-[#7565f5] focus:outline-none"
                          />
                          <CreditCard className="h-4 w-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#141416] mb-1">
                            Expiry Date *
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            required
                            autoComplete="cc-exp"
                            value={cardExpiry}
                            onChange={(e) => handleFormatExpiry(e.target.value)}
                            placeholder="MM / YY"
                            className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 font-mono-code text-sm text-[#141416] focus:border-[#7565f5] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#141416] mb-1">
                            CVV / CVC *
                          </label>
                          <input
                            type="password"
                            inputMode="numeric"
                            required
                            maxLength={4}
                            autoComplete="cc-csc"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                            placeholder="123"
                            className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 font-mono-code text-sm text-[#141416] focus:border-[#7565f5] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#141416] mb-1">
                          Cardholder Name *
                        </label>
                        <input
                          type="text"
                          required
                          autoComplete="cc-name"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="Full name on card"
                          className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Real Scannable QR + Manual UPI ID */}
                  {paymentMethod === 'upi' && (
                    <div className="space-y-3 rounded-xl border border-neutral-200/90 p-4 bg-[#f4f4f7]/45">
                      <div className="flex items-center space-x-3.5 rounded-xl bg-white border border-neutral-200 p-3">
                        <QrCodeGraphic value={upiQrPayload} size={98} />

                        <div className="space-y-2 min-w-0">
                          <div>
                            <div className="text-xs font-bold text-[#141416]">Scan QR to Pay</div>
                            <div className="text-[11px] text-neutral-500">
                              podtextsuite@{selectedUpiApp.handle} &bull; ${unitPrice}.00
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {UPI_APPS.map((app) => {
                              const activeApp = selectedUpiApp.label === app.label;
                              return (
                                <button
                                  key={app.label}
                                  type="button"
                                  onClick={() => handleSelectUpiApp(app)}
                                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold border transition-colors cursor-pointer ${
                                    activeApp
                                      ? 'bg-[#7565f5] border-[#7565f5] text-white'
                                      : 'bg-[#f4f4f7] border-neutral-200 text-neutral-700 hover:border-[#7565f5]'
                                  }`}
                                >
                                  {app.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#141416] mb-1">
                          Enter Your UPI ID *
                        </label>
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder={`yourname@${selectedUpiApp.handle}`}
                          className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Net Banking Box */}
                  {paymentMethod === 'netbanking' && (
                    <div className="space-y-3 rounded-xl border border-neutral-200/90 p-4 bg-[#f4f4f7]/45">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {BANK_OPTIONS.map((bank) => {
                          const picked = selectedBank === bank;
                          return (
                            <button
                              key={bank}
                              type="button"
                              onClick={() => setSelectedBank(bank)}
                              className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold text-center transition-all cursor-pointer truncate ${
                                picked
                                  ? 'bg-[#f4f3ff] border-[#7565f5] text-[#6b5ce7]'
                                  : 'bg-white border-neutral-200 text-neutral-700 hover:border-neutral-300'
                              }`}
                            >
                              {bank.replace('State Bank of India', 'SBI')}
                            </button>
                          );
                        })}
                      </div>
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        aria-label="Choose bank"
                        className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs sm:text-sm text-[#141416] focus:border-[#7565f5] focus:outline-none"
                      >
                        {BANK_OPTIONS.map((bank) => (
                          <option key={bank} value={bank}>
                            {bank}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {errorMsg && (
                    <div className="flex items-start space-x-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep('details');
                      }}
                      className="inline-flex items-center space-x-1 rounded-lg px-3 py-2 text-xs font-semibold text-neutral-600 hover:text-[#141416] hover:bg-neutral-100 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </button>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_TACTILE}
                      className="btn-shimmer inline-flex items-center space-x-2 rounded-lg bg-[#7565f5] hover:bg-[#6b5ce7] px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#7565f5]/25 transition-colors cursor-pointer"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      <span>Pay ${unitPrice}.00</span>
                    </motion.button>
                  </div>

                  <p className="flex items-center justify-center space-x-1.5 text-[11px] text-neutral-400">
                    <Lock className="h-3 w-3" />
                    <span>Secured test checkout &bull; No real charge is made</span>
                  </p>
                </form>
              )}

              {/* STEP 2.5: SPINNING PAYMENT AUTHORIZATION */}
              {step === 'processing_payment' && (
                <div className="py-8 px-2 flex flex-col items-center text-center space-y-6">
                  <div className="relative h-24 w-24 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border-[3px] border-[#eceafe] border-t-[#7565f5] border-r-[#a855f7]"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-2.5 rounded-full border-2 border-dashed border-[#6c7df7]/60"
                    />
                    <motion.div
                      animate={{ scale: [0.95, 1.06, 0.95] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-12 w-12 rounded-full bg-[#f4f3ff] border border-[#dcd7fe] flex items-center justify-center"
                    >
                      <Lock className="h-5 w-5 text-[#6b5ce7]" />
                    </motion.div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-mono-code text-xl font-extrabold text-[#141416]">
                      ${unitPrice}.00
                    </div>
                    <motion.p
                      key={payPhaseIdx}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-sm font-semibold text-[#6b5ce7]"
                    >
                      {PAYMENT_PHASES[payPhaseIdx]}
                    </motion.p>
                  </div>

                  <div className="w-full max-w-xs space-y-2 text-left rounded-xl bg-[#f4f4f7] border border-neutral-200/80 p-3.5">
                    {PAYMENT_PHASES.map((label, idx) => {
                      const done = idx < payPhaseIdx;
                      const current = idx === payPhaseIdx;
                      return (
                        <div key={label} className="flex items-center space-x-2.5 text-xs">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          ) : current ? (
                            <Loader2 className="h-4 w-4 text-[#7565f5] animate-spin shrink-0" />
                          ) : (
                            <span className="h-4 w-4 rounded-full border border-neutral-300 shrink-0" />
                          )}
                          <span
                            className={
                              done
                                ? 'text-neutral-600 font-medium'
                                : current
                                ? 'text-[#141416] font-bold'
                                : 'text-neutral-400'
                            }
                          >
                            {label.replace('...', '')}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[11px] text-neutral-400">
                    Please wait while confirming your transaction...
                  </p>
                </div>
              )}

              {/* STEP 3A: REAL PAID RECEIPT CARD */}
              {step === 'sent' && receipt && receipt.isPaid && (
                <div className="space-y-4">
                  <div className="text-center space-y-2 pt-1">
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={SPRING_TACTILE}
                      className="h-13 w-13 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto"
                    >
                      <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                    </motion.div>
                    <h4 className="text-xl font-extrabold text-[#141416]">
                      Payment Successful
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600">
                      Your <strong className="text-[#141416]">{receipt.planSummary}</strong> subscription is active.
                    </p>
                  </div>

                  {/* Unified Executive Receipt Card */}
                  <div className="rounded-2xl border border-neutral-200/90 bg-white shadow-xs overflow-hidden">
                    <div className="px-4 py-3 bg-[#f4f4f7]/80 border-b border-neutral-200/80 flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-code font-bold text-[#141416]">
                        {receipt.refId}
                      </span>
                      <span className="inline-flex items-center space-x-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>Paid &bull; {receipt.paidAt}</span>
                      </span>
                    </div>

                    <div className="divide-y divide-neutral-100 text-xs">
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className="text-neutral-500 shrink-0 whitespace-nowrap">Amount Paid</span>
                        <span className="font-mono-code text-sm font-extrabold text-[#141416]">
                          {receipt.amountPaid} <span className="text-[11px] font-medium text-neutral-400">(Test)</span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className="text-neutral-500 shrink-0 whitespace-nowrap">Payment Method</span>
                        <span className="font-semibold text-[#141416] text-right truncate">
                          {receipt.paymentMethod}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className="text-neutral-500 shrink-0 whitespace-nowrap">Customer</span>
                        <span className="font-semibold text-[#141416] text-right truncate">
                          {receipt.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className="text-neutral-500 shrink-0 whitespace-nowrap">Receipt Email</span>
                        <span className="font-medium text-neutral-700 text-right truncate">
                          {receipt.email}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyReceipt}
                      className="inline-flex items-center justify-center space-x-1.5 rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 px-4 py-2.5 text-xs font-semibold text-neutral-700 whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? 'Copied!' : 'Copy Receipt'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-shimmer rounded-lg bg-[#141416] hover:bg-[#7565f5] px-6 py-2.5 text-xs sm:text-sm font-bold text-white whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3B: SIMPLE COMPACT MESSAGE SENT & TRIAL CONFIRMATION */}
              {step === 'sent' && receipt && !receipt.isPaid && (
                <div className="pt-1 text-center space-y-3.5">
                  <motion.div
                    initial={{ scale: 0.45, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={SPRING_TACTILE}
                    className="h-13 w-13 rounded-full bg-emerald-50 border border-emerald-200/90 flex items-center justify-center mx-auto shadow-[0_6px_20px_-6px_rgba(16,185,129,0.28)]"
                  >
                    <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                  </motion.div>

                  <div className="space-y-1.5">
                    <h3
                      id="pricing-enquiry-title"
                      className="text-xl font-extrabold text-[#141416] tracking-tight"
                    >
                      {receipt.isCustom ? 'Message Sent!' : 'Free Trial Ready!'}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                      {receipt.isCustom ? (
                        <>
                          Thank you, <strong className="text-[#141416]">{receipt.name}</strong>. Your
                          message has been sent and we&apos;ll reply to{' '}
                          <span className="font-medium text-[#141416] break-all">{receipt.email}</span>{' '}
                          soon.
                        </>
                      ) : (
                        <>
                          Thank you, <strong className="text-[#141416]">{receipt.name}</strong>. Your
                          trial request has been sent for{' '}
                          <span className="font-medium text-[#141416] break-all">{receipt.email}</span>.
                        </>
                      )}
                    </p>
                  </div>

                  {receipt.isCustom && (
                    <div className="inline-flex items-center space-x-2 rounded-full bg-[#f4f4f7] border border-neutral-200/80 px-3 py-1 text-[11px] font-medium text-neutral-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Our team typically responds within 24 hours</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-shimmer w-full rounded-xl bg-[#141416] hover:bg-[#7565f5] px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
