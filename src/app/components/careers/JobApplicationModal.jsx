"use client";

import { careerAttachments, getCareerAttachmentError, submitCareerApplication } from "../../../utils/careerApplication";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { FaXmark, FaRegUser, FaPhone, FaRegEnvelope, FaBriefcase, FaRegCommentDots } from "react-icons/fa6";
import { LuUpload, LuImage, LuFileSpreadsheet } from "react-icons/lu";

export default function JobApplicationModal({ isOpen, onClose, job, allOpenings }) {
  const router = useRouter();
  const pathname = usePathname();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    openingId: job?.id || "",
    photo: null,
    resume: null,
    message: "",
  });
  const [prevJobId, setPrevJobId] = useState(job?.id);
  if (job?.id !== prevJobId) {
    setPrevJobId(job?.id);
    setFormData((prev) => ({ ...prev, openingId: job?.id || "" }));
  }

  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoName, setPhotoName] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        if (!isSubmitting) onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  // Prevent scroll of body when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleNameChange = (e) => {
    // Restrict name to letters and spaces, numbers not allowed
    const val = e.target.value.replace(/[^\p{L}\p{M} .’'-]/gu, "");
    setFormData((prev) => ({ ...prev, name: val }));
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

  const handleMobileChange = (e) => {
    // Keep only numbers, max 10 digits
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: val }));
    if (errors.mobile) {
      setErrors((prev) => ({ ...prev, mobile: "" }));
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const error = getCareerAttachmentError(file, careerAttachments.photo);
    if (error) e.target.value = "";
    setFormData((prev) => ({ ...prev, photo: error ? null : file }));
    setPhotoName(error ? "" : file.name);
    setPhotoPreview(null);
    setErrors((prev) => ({ ...prev, photo: error }));
    if (!error) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (e.target.files[0] === file) setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const error = getCareerAttachmentError(file, careerAttachments.resume);
    if (error) e.target.value = "";
    setFormData((prev) => ({ ...prev, resume: error ? null : file }));
    setResumeName(error ? "" : file.name);
    setErrors((prev) => ({ ...prev, resume: error }));
  };

  const validateForm = () => {
    const newErrors = {};
    const name = formData.name.trim();
    if (name.length < 2 || name.length > 50 || !/\p{L}/u.test(name)) {
      newErrors.name = "Enter a name with 2 to 50 characters.";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (formData.mobile.length !== 10) {
      newErrors.mobile = "Mobile number must be exactly 10 digits";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.openingId) newErrors.openingId = "Please select an opening";
    if (!formData.photo) newErrors.photo = errors.photo || "Photo attachment is required";
    if (!formData.resume) newErrors.resume = errors.resume || "Resume attachment is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const selectedJob = allOpenings?.find((o) => o.id === formData.openingId) || job;
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("contact", formData.mobile);
      data.append("jobId", formData.openingId || "general");
      data.append("jobTitle", selectedJob?.title || selectedJob?.position || "Job Application");
      data.append("coverNote", formData.message || "");

      if (formData.photo) {
        data.append("photo", formData.photo);
      }
      if (formData.resume) {
        data.append("resume", formData.resume);
      }

      const message = await submitCareerApplication(data);
      if (message) {
        setErrors({ server: message });
        setIsSubmitting(false);
        return;
      }
    } catch {
      setErrors({ server: "Network error. Please check your connection and try again." });
      setIsSubmitting(false);
      return;
    }

    try {
      sessionStorage.setItem("thank_you_from", pathname || "/careers");
    } catch {
      // The confirmation page can fall back to its default return link.
    }
    onClose();
    router.push("/thank-you");
  };

  return createPortal(
    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
      {/* Modal Container */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Job application"
        className="bg-white text-[#16110f] rounded-2xl w-full max-w-2xl shadow-2xl relative flex flex-col max-h-[90vh] animate-[scaleIn_0.25s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-end px-6 py-4 border-b border-neutral-100">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-neutral-400 hover:text-neutral-700 transition p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer"
            aria-label="Close modal"
          >
            <FaXmark className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form method="post" noValidate onSubmit={handleSubmit} aria-busy={isSubmitting} className="flex-1 overflow-y-auto p-6 space-y-6 font-sans">
          {/* Name Field */}
          <div className="relative">
            <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
              Full Name*
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                <FaRegUser className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="name"
                aria-label="Full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "JobApplicationModal-name-error" : undefined}
                value={formData.name}
                onChange={handleNameChange}
                placeholder="John Doe"
                className={`w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white text-sm pl-11 pr-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-[#898989] focus:ring-[#ff9000]/20'} outline-none focus:ring-4 focus:border-[#ff9000] transition duration-200`}
              />
            </div>
            {errors.name && <span id="JobApplicationModal-name-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.name}</span>}
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mobile Field */}
            <div>
              <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
                Mobile Number*
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                  <FaPhone className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="mobile"
                  aria-label="Mobile number"
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={errors.mobile ? "JobApplicationModal-mobile-error" : undefined}
                  maxLength={10}
                  value={formData.mobile}
                  onChange={handleMobileChange}
                  placeholder="9876543210"
                  className={`w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white text-sm pl-11 pr-4 py-3 rounded-xl border ${errors.mobile ? 'border-red-500 focus:ring-red-200' : 'border-[#898989] focus:ring-[#ff9000]/20'} outline-none focus:ring-4 focus:border-[#ff9000] transition duration-200`}
                />
              </div>
              {errors.mobile && <span id="JobApplicationModal-mobile-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.mobile}</span>}
            </div>

            {/* Email Field */}
            <div>
              <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
                Email Address*
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                  <FaRegEnvelope className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  aria-label="Email address"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "JobApplicationModal-email-error" : undefined}
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className={`w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white text-sm pl-11 pr-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-[#898989] focus:ring-[#ff9000]/20'} outline-none focus:ring-4 focus:border-[#ff9000] transition duration-200`}
                />
              </div>
              {errors.email && <span id="JobApplicationModal-email-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.email}</span>}
            </div>
          </div>

          {/* Position Selector */}
          <div>
            <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
              Select Position*
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                <FaBriefcase className="w-4 h-4" />
              </span>
              <select
                name="openingId"
                aria-label="Select position"
                aria-invalid={Boolean(errors.openingId)}
                aria-describedby={errors.openingId ? "JobApplicationModal-openingId-error" : undefined}
                value={formData.openingId}
                onChange={handleInputChange}
                className={`w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white text-sm pl-11 pr-4 py-3 rounded-xl border ${errors.openingId ? 'border-red-500 focus:ring-red-200' : 'border-[#898989] focus:ring-[#ff9000]/20'} outline-none focus:ring-4 focus:border-[#ff9000] appearance-none transition duration-200 cursor-pointer`}
              >
                <option value="">-- Choose Position --</option>
                {allOpenings.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.title}
                  </option>
                ))}
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-neutral-500 w-0 h-0"></span>
            </div>
            {errors.openingId && <span id="JobApplicationModal-openingId-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.openingId}</span>}
          </div>

          {/* Document Attachments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Photo Attachment */}
            <div>
              <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
                Photo Attachment*
              </label>
              <div className="relative focus-within:ring-2 focus-within:ring-[#ff9000] rounded-xl">
                <input
                  type="file"
                  id="photo-upload"
                  aria-label="Photo attachment"
                  aria-invalid={Boolean(errors.photo)}
                  aria-describedby={errors.photo ? "JobApplicationModal-photo-error" : undefined}
                  accept=".jpg,.jpeg,image/jpeg,image/pjpeg"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
                <label
                  htmlFor="photo-upload"
                  className={`flex flex-col items-center justify-center w-full min-h-[100px] border-2 border-dashed rounded-xl cursor-pointer p-4 text-center transition hover:bg-neutral-50 ${errors.photo ? 'border-red-400 bg-red-50/20' : 'border-[#898989] bg-neutral-50/40'}`}
                >
                  {photoPreview ? (
                    <div className="flex flex-col items-center gap-1.5 w-full">
                      <Image
                        src={photoPreview}
                        alt="Photo Preview"
                        width={48}
                        height={48}
                        unoptimized
                        className="w-12 h-12 rounded-full object-cover border border-[#ff9000]"
                      />
                      <span className="text-xs text-[#16110f] font-semibold truncate max-w-[150px]">
                        {photoName}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <LuImage className="w-6 h-6 text-[#ff9000]" />
                      <span className="text-xs text-neutral-600 font-semibold font-libre">Upload Photo</span>
                      <span className="text-[10px] text-neutral-400">JPG format (Max 1 MB)</span>
                    </div>
                  )}
                </label>
              </div>
              {errors.photo && <span id="JobApplicationModal-photo-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.photo}</span>}
            </div>

            {/* Resume Attachment */}
            <div>
              <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
                Resume Attachment*
              </label>
              <div className="relative focus-within:ring-2 focus-within:ring-[#ff9000] rounded-xl">
                <input
                  type="file"
                  id="resume-upload"
                  aria-label="Resume attachment"
                  aria-invalid={Boolean(errors.resume)}
                  aria-describedby={errors.resume ? "JobApplicationModal-resume-error" : undefined}
                  accept=".pdf,application/pdf,application/x-pdf"
                  onChange={handleResumeChange}
                  className="sr-only"
                />
                <label
                  htmlFor="resume-upload"
                  className={`flex flex-col items-center justify-center w-full min-h-[100px] border-2 border-dashed rounded-xl cursor-pointer p-4 text-center transition hover:bg-neutral-50 ${errors.resume ? 'border-red-400 bg-red-50/20' : 'border-[#898989] bg-neutral-50/40'}`}
                >
                  {formData.resume ? (
                    <div className="flex flex-col items-center gap-1.5 w-full">
                      <LuFileSpreadsheet className="w-8 h-8 text-emerald-600 animate-bounce" />
                      <span className="text-xs text-[#16110f] font-semibold truncate max-w-[150px]">
                        {resumeName}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <LuUpload className="w-6 h-6 text-[#ff9000]" />
                      <span className="text-xs text-neutral-600 font-semibold font-libre">Upload Resume</span>
                      <span className="text-[10px] text-neutral-400">PDF format (Max 5 MB)</span>
                    </div>
                  )}
                </label>
              </div>
              {errors.resume && <span id="JobApplicationModal-resume-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.resume}</span>}
            </div>
          </div>

          {/* Message Field */}
          <div>
            <label className="text-sm font-semibold text-[#505050] uppercase tracking-wider block mb-1.5 select-none">
              Your Message*
            </label>
            <div className="relative">
              <span className="absolute left-4 top-4 text-neutral-400">
                <FaRegCommentDots className="w-4 h-4" />
              </span>
              <textarea
                name="message"
                aria-label="Your message"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "JobApplicationModal-message-error" : undefined}
                maxLength={5000}
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Why do you want to join us?"
                className={`w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white text-sm pl-11 pr-4 py-3 rounded-xl border ${errors.message ? 'border-red-500 focus:ring-red-200' : 'border-[#898989] focus:ring-[#ff9000]/20'} outline-none focus:ring-4 focus:border-[#ff9000] resize-none transition duration-200`}
              />
            </div>
            {errors.message && <span id="JobApplicationModal-message-error" role="alert" className="text-red-500 text-xs mt-1 block font-libre">{errors.message}</span>}
          </div>

          {errors.server && (
            <p role="alert" className="text-sm font-medium text-red-700">{errors.server}</p>
          )}

          {/* Submit Action */}
          <div className="flex items-center justify-start gap-3 select-none">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-7 py-2.5 bg-[#16110f] hover:bg-[#e07f2a] text-white rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow hover:shadow-md cursor-pointer flex items-center gap-2 ${isSubmitting ? 'opacity-80 cursor-not-allowed bg-[#e07f2a]' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-1 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
