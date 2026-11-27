"use client";

import { careerAttachments, getCareerAttachmentError, submitCareerApplication } from "../../../utils/careerApplication";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { LuUpload, LuImage, LuFileCheck } from "react-icons/lu";

export default function CareerApplicationForm({ jobId = "0", jobTitle = "General Application" }) {
  const router = useRouter();
  const pathname = usePathname();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    photo: null,
    cv: null,
    coverLetter: "",
    jobId: jobId,
  });

  const [photoName, setPhotoName] = useState("");
  const [photoPreview, setPhotoPreview] = useState(null);
  const [cvName, setCvName] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNameChange = (e) => {
    const val = e.target.value.replace(/[^\p{L}\p{M} .’'-]/gu, "");
    setFormData((prev) => ({ ...prev, name: val }));
    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
  };

  const handleContactChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, contact: val }));
    if (errors.contact) setErrors((prev) => ({ ...prev, contact: "" }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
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

  const handleCvChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const error = getCareerAttachmentError(file, careerAttachments.resume);
    if (error) e.target.value = "";
    setFormData((prev) => ({ ...prev, cv: error ? null : file }));
    setCvName(error ? "" : file.name);
    setErrors((prev) => ({ ...prev, cv: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const newErrors = {};
    const name = formData.name.trim();
    if (name.length < 2 || name.length > 50 || !/\p{L}/u.test(name)) {
      newErrors.name = "Enter a name with 2 to 50 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.contact.trim()) {
      newErrors.contact = "Phone number is required";
    } else if (formData.contact.length !== 10 || !/^[0-9]{10}$/.test(formData.contact)) {
      newErrors.contact = "Phone number must be exactly 10 digits";
    }

    if (!formData.cv) {
      newErrors.cv = errors.cv || "Please upload your CV / Resume in PDF format";
    }

    if (errors.photo) newErrors.photo = errors.photo;
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("contact", formData.contact);
      data.append("jobId", formData.jobId || "general");
      data.append("jobTitle", jobTitle || "General Application");
      data.append("coverNote", formData.coverLetter || "");

      if (formData.photo) {
        data.append("photo", formData.photo);
      }
      if (formData.cv) {
        data.append("resume", formData.cv);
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
      sessionStorage.setItem("thank_you_from", pathname || "/submit-resume");
    } catch {
      // The confirmation page can fall back to its default return link.
    }
    router.push("/thank-you");
  };

  return (
    <form method="post" noValidate onSubmit={handleSubmit} aria-busy={isSubmitting} className="w-full space-y-6 text-left font-sans">
      {/* Full Name */}
      <div>
        <input
          type="text"
          name="name"
          aria-label="Full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "CareerApplicationForm-name-error" : undefined}
          value={formData.name}
          onChange={handleNameChange}
          placeholder="Full name*"
          required
          className="w-full bg-[#f9f9f9] border border-neutral-300 rounded-lg px-5 py-3.5 text-[#16110f] placeholder-neutral-400 text-[15px] outline-none focus:border-[#ff9000] focus:bg-white transition duration-200"
        />
        {errors.name && <p id="CareerApplicationForm-name-error" role="alert" className="text-red-500 text-xs mt-1.5 font-medium">{errors.name}</p>}
      </div>

      {/* Email Address */}
      <div>
        <input
          type="email"
          name="email"
          aria-label="Email address"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "CareerApplicationForm-email-error" : undefined}
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Email Address*"
          required
          className="w-full bg-[#f9f9f9] border border-neutral-300 rounded-lg px-5 py-3.5 text-[#16110f] placeholder-neutral-400 text-[15px] outline-none focus:border-[#ff9000] focus:bg-white transition duration-200"
        />
        {errors.email && <p id="CareerApplicationForm-email-error" role="alert" className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
      </div>

      {/* Phone Number */}
      <div>
        <input
          type="text"
          name="contact"
          aria-label="Phone number"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? "CareerApplicationForm-contact-error" : undefined}
          value={formData.contact}
          onChange={handleContactChange}
          maxLength={10}
          placeholder="Phone number*"
          required
          className="w-full bg-[#f9f9f9] border border-neutral-300 rounded-lg px-5 py-3.5 text-[#16110f] placeholder-neutral-400 text-[15px] outline-none focus:border-[#ff9000] focus:bg-white transition duration-200"
        />
        {errors.contact && <p id="CareerApplicationForm-contact-error" role="alert" className="text-red-500 text-xs mt-1.5 font-medium">{errors.contact}</p>}
      </div>

      {/* Photo Upload */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
          Photo <span className="text-neutral-400 font-normal">(JPG only, Max 1 MB)</span>
        </p>
        <div className="relative">
          <label className="flex items-center gap-4 w-full bg-[#f9f9f9] border border-dashed border-neutral-300 focus-within:ring-2 focus-within:ring-[#ff9000] hover:border-[#ff9000] rounded-lg px-4 py-2.5 cursor-pointer transition group">
            <div className="flex items-center gap-2 bg-[#16110f] group-hover:bg-[#e07f2a] text-white px-4 py-2 rounded-md font-semibold text-xs uppercase tracking-wider transition-colors duration-200 shrink-0">
              <LuImage className="text-base text-[#ff9000] group-hover:text-white" />
              <span>Browse</span>
            </div>
            <span className="text-sm text-neutral-500 truncate font-libre font-light">
              {photoName ? photoName : "Choose profile photo (JPG format, Max 1 MB)"}
            </span>
            <input
              type="file"
              name="photo"
              aria-label="Profile photo"
              aria-invalid={Boolean(errors.photo)}
              aria-describedby={errors.photo ? "CareerApplicationForm-photo-error" : undefined}
              accept=".jpg,.jpeg,image/jpeg,image/pjpeg"
              onChange={handlePhotoChange}
              className="sr-only"
            />
          </label>
        </div>
        {photoPreview && (
          <div className="mt-3 flex items-center gap-3 bg-neutral-50 p-2 rounded-lg border border-neutral-200 w-fit">
            <Image
              src={photoPreview}
              alt="Photo preview"
              width={48}
              height={48}
              className="w-12 h-12 object-cover rounded-md"
            />
            <span className="text-xs text-neutral-600 font-medium truncate max-w-[200px]">{photoName}</span>
          </div>
        )}
        {errors.photo && (
          <div className="mt-1.5 flex items-center gap-3 text-xs font-medium">
            <p id="CareerApplicationForm-photo-error" role="alert" className="text-red-700">{errors.photo}</p>
            <button type="button" className="underline" onClick={() => setErrors((prev) => ({ ...prev, photo: "" }))}>
              Continue without a photo
            </button>
          </div>
        )}
      </div>

      {/* CV / Resume Upload */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
          CV / Resume <span className="text-[#ff9000] font-normal">(PDF only, Max 5 MB)*</span>
        </p>
        <div className="relative">
          <label className="flex items-center gap-4 w-full bg-[#f9f9f9] border border-dashed border-neutral-300 focus-within:ring-2 focus-within:ring-[#ff9000] hover:border-[#ff9000] rounded-lg px-4 py-2.5 cursor-pointer transition group">
            <div className="flex items-center gap-2 bg-[#16110f] group-hover:bg-[#e07f2a] text-white px-4 py-2 rounded-md font-semibold text-xs uppercase tracking-wider transition-colors duration-200 shrink-0">
              <LuUpload className="text-base text-[#ff9000] group-hover:text-white" />
              <span>Upload PDF</span>
            </div>
            <span className="text-sm text-neutral-500 truncate font-libre font-light">
              {cvName ? cvName : "Upload Resume (PDF format, Max 5 MB)*"}
            </span>
            <input
              type="file"
              name="cv"
              aria-label="CV or resume"
              aria-invalid={Boolean(errors.cv)}
              aria-describedby={errors.cv ? "CareerApplicationForm-cv-error" : undefined}
              accept=".pdf,application/pdf,application/x-pdf"
              onChange={handleCvChange}
              required
              className="sr-only"
            />
          </label>
        </div>
        {cvName && (
          <div className="mt-2 flex items-center gap-2 text-xs text-emerald-600 font-medium">
            <LuFileCheck className="text-sm" />
            <span>{cvName}</span>
          </div>
        )}
        {errors.cv && <p id="CareerApplicationForm-cv-error" role="alert" className="text-red-500 text-xs mt-1.5 font-medium">{errors.cv}</p>}
      </div>

      {/* Cover Letter */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">Cover Letter</p>
        <textarea
          name="coverLetter"
          aria-label="Cover letter"
          maxLength={5000}
          value={formData.coverLetter}
          onChange={handleInputChange}
          rows={4}
          placeholder="Insert your cover letter here..."
          className="w-full bg-[#f9f9f9] border border-neutral-300 rounded-lg px-5 py-3.5 text-[#16110f] placeholder-neutral-400 text-[15px] outline-none focus:border-[#ff9000] focus:bg-white transition duration-200 resize-none font-sans"
        ></textarea>
      </div>

      {errors.server && (
        <p role="alert" className="text-sm font-medium text-red-700">{errors.server}</p>
      )}

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center bg-[#16110f] hover:bg-[#e07f2a] text-white font-sans font-bold text-[14px] uppercase tracking-[1.5px] px-10 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer active:scale-95"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}
