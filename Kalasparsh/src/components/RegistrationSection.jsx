"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CreditCard,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { eventsData } from "@/data/eventsData";
import { isSupabaseConfigured } from "@/lib/supabaseClient";
import { getRazorpayClientStatus } from "@/lib/razorpayConfig";
import { SectionHeader, SectionReveal } from "./MotionPrimitives";

const upcomingEvents = eventsData.filter((ev) => ev.status === "Upcoming");

export default function RegistrationSection({ selectedEventId }) {
  const [form, setForm] = useState({
    eventId: upcomingEvents[0]?.id || "",
    studentName: "",
    collegeEmail: "",
    phone: "",
    department: "",
    yearOfStudy: "1st Year",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (selectedEventId) {
      setForm((prev) => ({ ...prev, eventId: selectedEventId }));
    }
  }, [selectedEventId]);

  const selectedEvent =
    eventsData.find((ev) => ev.id === form.eventId) || upcomingEvents[0];
  const requiresPayment = Boolean(selectedEvent && selectedEvent.feeInr > 0);
  const razorpayStatus = getRazorpayClientStatus();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.eventId) next.eventId = "Please select an upcoming event.";
    if (!form.studentName.trim()) next.studentName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.collegeEmail.trim())) {
      next.collegeEmail = "Enter a valid college email.";
    }
    if (!form.department.trim()) next.department = "Enter your department.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    if (requiresPayment && !razorpayStatus.enabled) {
      setStatus({
        type: "payment_disabled",
        message: "Paid Checkout Is Disabled Until Razorpay Is Configured",
        details:
          "This sample event carries a placeholder fee, and online payment processing is intentionally disabled until valid Razorpay keys and server-side signature verification are configured. Switch to a free event or configure Razorpay to enable checkout.",
      });
      return;
    }

    setSubmitting(true);
    try {
      if (!isSupabaseConfigured) {
        await new Promise((r) => setTimeout(r, 400));
        setStatus({
          type: "preview",
          message: "Registration Validated in Preview Mode — Not Saved Yet",
          details: `Details for "${selectedEvent?.title}" passed validation locally. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to save registrations to Supabase.`,
        });
        return;
      }

      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          eventTitle: selectedEvent?.title || form.eventId,
          paymentRequired: requiresPayment,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.persisted) {
        setStatus({
          type: data.mode === "preview_unconfigured" ? "preview" : "error",
          message:
            data.mode === "preview_unconfigured"
              ? "Supabase Not Configured"
              : "Registration Failed",
          details: data.error || "Unable to store registration right now.",
        });
        return;
      }

      setStatus({
        type: "saved",
        message: "Registration Confirmed!",
        details: `You are registered for "${selectedEvent?.title}".`,
      });
      setForm((prev) => ({
        ...prev,
        studentName: "",
        collegeEmail: "",
        phone: "",
        department: "",
        notes: "",
      }));
    } catch (err) {
      setStatus({
        type: "error",
        message: "Registration Error",
        details: err?.message || "Something went wrong.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="register"
      aria-labelledby="register-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-warmwhite overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info & Razorpay Architecture Notice */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="Chapter 07 · Join a Session"
              title="Be Part of the Experience."
              handNote="Reserve your easel, seat, or sketchpad"
              subtitle="Register for upcoming workshops, competitions, and exhibitions. Clicking Register Now on any event above pre-selects it right here."
            />

            {/* Selected Event Summary Card */}
            {selectedEvent && (
              <SectionReveal
                delay={0.1}
                className="rounded-3xl bg-white border border-ink/10 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                    <CalendarCheck className="h-4 w-4 text-watercolor" aria-hidden="true" />
                    Selected Event
                  </span>
                  <span className="rounded-full bg-watercolor/12 px-3 py-0.5 text-xs font-semibold text-royal">
                    {selectedEvent.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {selectedEvent.title}
                </h3>
                <p className="text-xs text-ink/65">
                  {selectedEvent.date} · {selectedEvent.venue}
                </p>
                <p className="text-sm font-medium text-purple">
                  Fee: {selectedEvent.feeLabel}
                </p>
              </SectionReveal>
            )}

            {/* Razorpay Architecture Readiness Card */}
            <SectionReveal
              delay={0.16}
              className="rounded-3xl bg-lavender/[0.16] border border-purple/25 p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                  <CreditCard className="h-4 w-4 text-purple" aria-hidden="true" />
                  Razorpay Payment Architecture
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ink/75 border border-ink/10">
                  Disabled
                </span>
              </div>
              <p className="text-xs text-ink/75 leading-relaxed">
                {razorpayStatus.message}
              </p>
            </SectionReveal>
          </div>

          {/* Right Registration Form */}
          <div className="lg:col-span-7">
            <SectionReveal className="rounded-[2rem] bg-white border border-ink/10 p-6 sm:p-9 shadow-editorial">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="reg-eventId"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                  >
                    Select Event *
                  </label>
                  <select
                    id="reg-eventId"
                    name="eventId"
                    value={form.eventId}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                  >
                    {upcomingEvents.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title} ({ev.feeLabel})
                      </option>
                    ))}
                  </select>
                  {errors.eventId && (
                    <p className="mt-1 text-xs text-rose-600">{errors.eventId}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="reg-studentName"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Student Name *
                    </label>
                    <input
                      id="reg-studentName"
                      name="studentName"
                      type="text"
                      value={form.studentName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.studentName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-collegeEmail"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      College Email *
                    </label>
                    <input
                      id="reg-collegeEmail"
                      name="collegeEmail"
                      type="email"
                      value={form.collegeEmail}
                      onChange={handleChange}
                      placeholder="name@college.edu"
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                    {errors.collegeEmail && (
                      <p className="mt-1 text-xs text-rose-600">{errors.collegeEmail}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="reg-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 ..."
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-department"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Department *
                    </label>
                    <input
                      id="reg-department"
                      name="department"
                      type="text"
                      value={form.department}
                      onChange={handleChange}
                      placeholder="e.g., CSE / Design"
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                    {errors.department && (
                      <p className="mt-1 text-xs text-rose-600">{errors.department}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-yearOfStudy"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Year of Study
                    </label>
                    <select
                      id="reg-yearOfStudy"
                      name="yearOfStudy"
                      value={form.yearOfStudy}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Postgraduate">Postgraduate</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                  >
                    Notes / Preferred Medium (Optional)
                  </label>
                  <textarea
                    id="reg-notes"
                    name="notes"
                    rows={2}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any questions or preferred art medium..."
                    className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                  />
                </div>

                {requiresPayment && !razorpayStatus.enabled && (
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                    <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Paid Event Checkout Currently Disabled
                      </p>
                      <p className="opacity-85 mt-0.5">
                        This sample event lists a fee (₹{selectedEvent.feeInr}). Real
                        Razorpay payment processing is disabled until backend credentials
                        and signature verification are configured.
                      </p>
                    </div>
                  </div>
                )}

                {status && (
                  <div
                    role="status"
                    className={`rounded-2xl p-4 border flex items-start gap-3 ${
                      status.type === "saved"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                        : status.type === "preview"
                        ? "bg-lavender/20 border-purple/30 text-ink"
                        : "bg-rose-50 border-rose-200 text-rose-950"
                    }`}
                  >
                    {status.type === "saved" ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-purple shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs sm:text-sm space-y-1">
                      <p className="font-semibold">{status.message}</p>
                      <p className="opacity-80 leading-relaxed">{status.details}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || (requiresPayment && !razorpayStatus.enabled)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-warmwhite shadow-watercolor hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Processing Registration...</span>
                    </>
                  ) : requiresPayment && !razorpayStatus.enabled ? (
                    <span>Payment Gateway Disabled (Configure Razorpay)</span>
                  ) : (
                    <span>Complete Event Registration</span>
                  )}
                </button>
              </form>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
