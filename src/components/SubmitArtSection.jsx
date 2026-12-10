"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Database,
} from "lucide-react";
import { galleryCategories } from "@/data/galleryData";
import { isSupabaseConfigured } from "@/lib/supabaseClient";
import { SectionHeader, SectionReveal } from "./MotionPrimitives";

const artworkCategories = galleryCategories.filter((c) => c !== "All");

const initialForm = {
  studentName: "",
  collegeEmail: "",
  department: "",
  artworkTitle: "",
  artworkDescription: "",
  category: "Paintings",
};

export default function SubmitArtSection() {
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [submitState, setSubmitState] = useState(null); // { type: 'saved' | 'preview' | 'error', message, details }

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const processSelectedFile = (selected) => {
    if (!selected) return;
    if (!selected.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        artworkFile: "Please upload a valid image file (PNG, JPG, WEBP).",
      }));
      return;
    }
    if (selected.size > 8 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        artworkFile: "Image must be 8 MB or smaller.",
      }));
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setErrors((prev) => ({ ...prev, artworkFile: "" }));
  };

  const clearFile = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl("");
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.studentName.trim()) nextErrors.studentName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.collegeEmail.trim())) {
      nextErrors.collegeEmail = "Enter a valid college email address.";
    }
    if (!form.department.trim()) nextErrors.department = "Enter your department.";
    if (!form.artworkTitle.trim()) nextErrors.artworkTitle = "Enter an artwork title.";
    if (form.artworkDescription.trim().length < 10) {
      nextErrors.artworkDescription = "Add a brief description (at least 10 characters).";
    }
    if (!file) {
      nextErrors.artworkFile = "Please attach an image of your artwork.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState(null);

    if (!validate()) return;

    setSubmitting(true);
    setProgress(25);

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => payload.append(k, v));
      if (file) payload.append("artworkFile", file);

      setProgress(60);

      if (!isSupabaseConfigured) {
        await new Promise((r) => setTimeout(r, 450));
        setProgress(100);
        setSubmitState({
          type: "preview",
          message: "Validated in Preview Mode — Not Permanently Saved Yet",
          details:
            "Supabase credentials are not configured yet, so no files were uploaded to permanent storage. Configure NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and run supabase/schema.sql to enable live submissions.",
          snapshot: { ...form, fileName: file?.name },
        });
        return;
      }

      const res = await fetch("/api/artworks", {
        method: "POST",
        body: payload,
      });
      const data = await res.json();
      setProgress(100);

      if (!res.ok || !data.persisted) {
        setSubmitState({
          type: data.mode === "preview_unconfigured" ? "preview" : "error",
          message:
            data.mode === "preview_unconfigured"
              ? "Supabase Backend Not Configured"
              : "Submission Could Not Be Completed",
          details: data.error || "Please try again after configuring Supabase.",
        });
        return;
      }

      setSubmitState({
        type: "saved",
        message: "Artwork Submitted Successfully!",
        details:
          "Your artwork and details have been uploaded to the KALASPARSH exhibition queue for review.",
      });
      setForm(initialForm);
      clearFile();
    } catch (err) {
      setSubmitState({
        type: "error",
        message: "Upload Error",
        details: err?.message || "Something went wrong while submitting.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="submit-art"
      aria-labelledby="submit-art-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-warmwhite overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro & Live Preview Card */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="Chapter 05 · Open Call for Creators"
              title="Your Art Deserves to Be Seen."
              handNote="Share your canvas with the campus"
              subtitle="Submit your paintings, sketches, digital art, photography, or crafts for upcoming KALASPARSH exhibitions and our digital gallery."
            />

            {/* Supabase Integration Readiness Card */}
            <SectionReveal
              delay={0.12}
              className="rounded-3xl bg-white border border-ink/10 p-5 shadow-sm space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                  <Database className="h-4 w-4 text-watercolor" aria-hidden="true" />
                  Storage & Database Status
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    isSupabaseConfigured
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-lavender/35 text-ink"
                  }`}
                >
                  {isSupabaseConfigured ? "Supabase Connected" : "Preview Mode"}
                </span>
              </div>
              <p className="text-xs text-ink/70 leading-relaxed">
                {isSupabaseConfigured
                  ? "Connected to Supabase Storage & Database. Submissions upload directly to the club review table."
                  : "Built with a Supabase-ready API route (/api/artworks). While unconfigured, submissions validate locally and never fake permanent storage."}
              </p>
            </SectionReveal>

            {/* Live Image Preview Card */}
            <SectionReveal
              delay={0.18}
              className="rounded-[2rem] bg-white border border-ink/10 p-4 shadow-editorial"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/55 mb-3 px-1">
                Live Exhibition Preview
              </p>
              <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/3] bg-warmwhite border border-dashed border-ink/15 flex items-center justify-center">
                {previewUrl ? (
                  <>
                    <img
                      src={previewUrl}
                      alt="Uploaded artwork preview"
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={clearFile}
                      aria-label="Remove selected artwork image"
                      className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink/80 text-warmwhite hover:bg-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon className="h-10 w-10 mx-auto text-watercolor/60 mb-2" />
                    <p className="text-sm font-medium text-ink/70">
                      Your artwork preview appears here
                    </p>
                    <p className="text-xs text-ink/50 mt-1">
                      PNG, JPG, or WEBP up to 8 MB
                    </p>
                  </div>
                )}
              </div>
              <div className="px-1.5 pt-3">
                <p className="font-display text-xl font-semibold text-ink truncate">
                  {form.artworkTitle.trim() || "Untitled Submission"}
                </p>
                <p className="text-xs text-ink/60 truncate">
                  {form.studentName.trim() || "Student Creator"} ·{" "}
                  {form.category}
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Right Submission Form */}
          <div className="lg:col-span-7">
            <SectionReveal className="rounded-[2rem] bg-white border border-ink/10 p-6 sm:p-9 shadow-editorial">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="art-studentName"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Student Name *
                    </label>
                    <input
                      id="art-studentName"
                      name="studentName"
                      type="text"
                      value={form.studentName}
                      onChange={handleFieldChange}
                      placeholder="Your full name"
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.studentName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="art-collegeEmail"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      College Email *
                    </label>
                    <input
                      id="art-collegeEmail"
                      name="collegeEmail"
                      type="email"
                      value={form.collegeEmail}
                      onChange={handleFieldChange}
                      placeholder="name@college.edu"
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                    {errors.collegeEmail && (
                      <p className="mt-1 text-xs text-rose-600">{errors.collegeEmail}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="art-department"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Department & Year *
                    </label>
                    <input
                      id="art-department"
                      name="department"
                      type="text"
                      value={form.department}
                      onChange={handleFieldChange}
                      placeholder="e.g., Architecture · 2nd Year"
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    />
                    {errors.department && (
                      <p className="mt-1 text-xs text-rose-600">{errors.department}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="art-category"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                    >
                      Artwork Category *
                    </label>
                    <select
                      id="art-category"
                      name="category"
                      value={form.category}
                      onChange={handleFieldChange}
                      className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                    >
                      {artworkCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="art-title"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                  >
                    Artwork Title *
                  </label>
                  <input
                    id="art-title"
                    name="artworkTitle"
                    type="text"
                    value={form.artworkTitle}
                    onChange={handleFieldChange}
                    placeholder="Give your piece a title"
                    className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                  />
                  {errors.artworkTitle && (
                    <p className="mt-1 text-xs text-rose-600">{errors.artworkTitle}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="art-description"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                  >
                    Artwork Description & Medium *
                  </label>
                  <textarea
                    id="art-description"
                    name="artworkDescription"
                    rows={3}
                    value={form.artworkDescription}
                    onChange={handleFieldChange}
                    placeholder="Share your medium, dimensions, and the story behind this piece..."
                    className="w-full rounded-2xl border border-ink/15 bg-warmwhite/60 px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-watercolor focus:bg-white focus:outline-none focus:ring-2 focus:ring-watercolor/20"
                  />
                  {errors.artworkDescription && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.artworkDescription}
                    </p>
                  )}
                </div>

                {/* Image Upload Zone */}
                <div>
                  <label
                    htmlFor="art-file"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink/80 mb-1.5"
                  >
                    Upload Artwork Image *
                  </label>
                  <label
                    htmlFor="art-file"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const dropped = e.dataTransfer.files?.[0];
                      processSelectedFile(dropped);
                    }}
                    className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-watercolor/35 bg-watercolor/[0.04] hover:bg-watercolor/[0.08] px-6 py-7 text-center cursor-pointer transition"
                  >
                    <UploadCloud className="h-8 w-8 text-royal mb-2" aria-hidden="true" />
                    <span className="text-sm font-semibold text-ink">
                      {file ? file.name : "Click to choose or drag & drop your artwork"}
                    </span>
                    <span className="text-xs text-ink/55 mt-1">
                      High-resolution PNG, JPG, or WEBP (max 8 MB)
                    </span>
                    <input
                      id="art-file"
                      type="file"
                      accept="image/*"
                      onChange={(e) => processSelectedFile(e.target.files?.[0])}
                      className="sr-only"
                    />
                  </label>
                  {errors.artworkFile && (
                    <p className="mt-1 text-xs text-rose-600">{errors.artworkFile}</p>
                  )}
                </div>

                {/* Progress Bar */}
                {submitting && (
                  <div className="space-y-1.5" aria-live="polite">
                    <div className="flex justify-between text-xs font-medium text-royal">
                      <span>Processing submission...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-brand-gradient"
                      />
                    </div>
                  </div>
                )}

                {/* Result State */}
                {submitState && (
                  <div
                    role="status"
                    className={`rounded-2xl p-4 border flex items-start gap-3 ${
                      submitState.type === "saved"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                        : submitState.type === "preview"
                        ? "bg-lavender/20 border-purple/30 text-ink"
                        : "bg-rose-50 border-rose-200 text-rose-950"
                    }`}
                  >
                    {submitState.type === "saved" ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-purple shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs sm:text-sm space-y-1">
                      <p className="font-semibold">{submitState.message}</p>
                      <p className="opacity-80 leading-relaxed">{submitState.details}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-warmwhite shadow-watercolor hover:opacity-95 disabled:opacity-60 transition"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Artwork...</span>
                    </>
                  ) : (
                    <span>Submit Your Artwork</span>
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
