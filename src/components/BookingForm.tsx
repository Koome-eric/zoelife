"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import {
  Home,
  Building2,
  Boxes,
  HardHat,
  ShieldCheck,
  Check,
  ArrowLeft,
  ArrowRight,
  Loader2,
  PartyPopper,
  MessageCircle,
  Phone,
} from "lucide-react";
import DatePicker from "./DatePicker";
import TimeSlotPicker from "./TimeSlotPicker";
import { services, businessInfo } from "@/lib/content";

const serviceIcons: Record<string, typeof Home> = {
  "residential-deep-cleaning": Home,
  "commercial-janitorial": Building2,
  "move-in-move-out": Boxes,
  "post-construction": HardHat,
  "sanitization-disinfection": ShieldCheck,
};

const schema = z.object({
  serviceType: z.string().min(1, "Please select a service"),
  propertyType: z.string().optional(),
  preferredDate: z.date({ error: "Please pick a date" }),
  preferredTime: z.string().min(1, "Please pick a time"),
  fullName: z.string().min(2, "Enter your full name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  address: z.string().min(4, "Enter the location/address"),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const steps = ["Service", "Date & Time", "Your Details"] as const;

export default function BookingForm({ defaultService }: { defaultService?: string }) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    reference: string;
    whatsappLink: string;
    emailSent: boolean;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    trigger,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      serviceType: defaultService ?? "",
      propertyType: "",
      preferredTime: "",
      fullName: "",
      phone: "",
      email: "",
      address: "",
      notes: "",
    },
  });

  const values = watch();

  async function goNext() {
    const fieldsByStep: (keyof FormValues)[][] = [
      ["serviceType"],
      ["preferredDate", "preferredTime"],
      ["fullName", "phone", "email", "address"],
    ];
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function onSubmit(data: FormValues) {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          preferredDate: format(data.preferredDate, "yyyy-MM-dd"),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setResult({
        reference: json.booking.reference,
        whatsappLink: json.whatsappLink,
        emailSent: json.emailSent,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-lg rounded-3xl border border-zest/20 bg-paper p-8 text-center shadow-lg shadow-zest/10 sm:p-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zest text-white"
        >
          <PartyPopper size={28} />
        </motion.div>
        <h2 className="mt-5 font-display text-2xl font-semibold text-pine">
          Booking received!
        </h2>
        <p className="mt-2 text-sm text-ink/60">
          Your reference number is
        </p>
        <p className="mt-1 font-mono text-xl font-semibold tracking-wider text-zest">
          {result.reference}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink/60">
          {result.emailSent
            ? "We've emailed you a confirmation. "
            : ""}
          Our team will confirm your appointment by phone or WhatsApp shortly.
          For the fastest response, send us your booking details directly:
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={result.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle size={16} /> Confirm on WhatsApp
          </a>
          <a
            href={`tel:${businessInfo.phoneIntl}`}
            className="focus-ring flex items-center justify-center gap-2 rounded-full border border-pine/15 px-6 py-3 text-sm font-semibold text-pine transition-colors hover:bg-mist"
          >
            <Phone size={16} /> Call us
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{
                  backgroundColor: i <= step ? "#3fa34d" : "#eaefe4",
                  color: i <= step ? "#ffffff" : "#0e1a2b66",
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold"
              >
                {i < step ? <Check size={14} /> : i + 1}
              </motion.div>
              <span
                className={`text-[11px] font-medium ${
                  i <= step ? "text-pine" : "text-ink/40"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="mb-4 h-[2px] w-8 sm:w-16 bg-pine/10 relative overflow-hidden rounded-full">
                <motion.div
                  animate={{ width: i < step ? "100%" : "0%" }}
                  className="absolute inset-y-0 left-0 bg-zest"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait" custom={step}>
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-pine/10 bg-paper p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-semibold text-ink">
                What do you need cleaned?
              </h2>
              <p className="mt-1 text-sm text-ink/50">Choose a service to get started.</p>

              <Controller
                control={control}
                name="serviceType"
                render={({ field }) => (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {services.map((s) => {
                      const Icon = serviceIcons[s.slug] ?? Home;
                      const active = field.value === s.slug;
                      return (
                        <button
                          type="button"
                          key={s.slug}
                          onClick={() => field.onChange(s.slug)}
                          className={`focus-ring flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-zest bg-zest/5 shadow-sm shadow-zest/20"
                              : "border-pine/10 hover:border-zest/40 hover:bg-mist"
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                              active ? "bg-zest text-white" : "bg-mist text-pine"
                            }`}
                          >
                            <Icon size={18} strokeWidth={1.75} />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink">
                              {s.name}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              />
              {errors.serviceType && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.serviceType.message}
                </p>
              )}

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-ink">
                  Property type <span className="font-normal text-ink/40">(optional)</span>
                </label>
                <select
                  {...register("propertyType")}
                  className="focus-ring w-full rounded-xl border border-pine/15 bg-paper px-4 py-3 text-sm text-ink"
                >
                  <option value="">Select one</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House / Bungalow</option>
                  <option value="office">Office</option>
                  <option value="construction-site">Construction site</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-pine/10 bg-paper p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-semibold text-ink">
                When should we come?
              </h2>
              <p className="mt-1 text-sm text-ink/50">Pick a preferred date and time slot.</p>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Controller
                  control={control}
                  name="preferredDate"
                  render={({ field }) => (
                    <DatePicker selected={field.value ?? null} onSelect={field.onChange} />
                  )}
                />
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink">Time slot</p>
                  <Controller
                    control={control}
                    name="preferredTime"
                    render={({ field }) => (
                      <TimeSlotPicker selected={field.value || null} onSelect={field.onChange} />
                    )}
                  />
                  {values.preferredDate && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm text-ink/70"
                    >
                      Selected:{" "}
                      <span className="font-semibold text-pine">
                        {format(values.preferredDate, "EEEE, d MMMM")}
                        {values.preferredTime ? ` · ${values.preferredTime}` : ""}
                      </span>
                    </motion.p>
                  )}
                </div>
              </div>
              {(errors.preferredDate || errors.preferredTime) && (
                <p className="mt-3 text-xs font-medium text-red-600">
                  Please select both a date and a time.
                </p>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-pine/10 bg-paper p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-semibold text-ink">
                Your details
              </h2>
              <p className="mt-1 text-sm text-ink/50">
                So we know who to confirm with and where to go.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Full name
                  </label>
                  <input
                    {...register("fullName")}
                    className="focus-ring w-full rounded-xl border border-pine/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/30"
                    placeholder="Jane Wanjiru"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Phone number
                  </label>
                  <input
                    {...register("phone")}
                    className="focus-ring w-full rounded-xl border border-pine/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/30"
                    placeholder="07XX XXX XXX"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Email <span className="font-normal text-ink/40">(optional)</span>
                  </label>
                  <input
                    {...register("email")}
                    className="focus-ring w-full rounded-xl border border-pine/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/30"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Location / address
                  </label>
                  <input
                    {...register("address")}
                    className="focus-ring w-full rounded-xl border border-pine/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/30"
                    placeholder="Estate, street, landmark..."
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.address.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Anything else we should know?{" "}
                    <span className="font-normal text-ink/40">(optional)</span>
                  </label>
                  <textarea
                    {...register("notes")}
                    rows={3}
                    className="focus-ring w-full resize-none rounded-xl border border-pine/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/30"
                    placeholder="Gate code, pets, specific areas to focus on..."
                  />
                </div>
              </div>

              {submitError && (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {submitError}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="focus-ring flex items-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-ink/60 transition-colors hover:bg-mist disabled:opacity-0"
          >
            <ArrowLeft size={15} /> Back
          </button>

          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="focus-ring group flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zest"
            >
              Continue
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="focus-ring flex items-center gap-2 rounded-full bg-zest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine disabled:opacity-60"
            >
              {submitting && <Loader2 size={15} className="animate-spin" />}
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
