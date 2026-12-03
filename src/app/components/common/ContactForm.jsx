"use client";

import { useId, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FaRegUser, FaPhone, FaRegEnvelope, FaRegComments } from "react-icons/fa6";
import { getAssetPath } from "@/utils/assetPath";

export default function ContactForm({ sourcePage = "Contact Us", submitLabel = "Send Message", legacyEndpoint, variant = "default" }) {
  const formId = useId();
  const router = useRouter();
  const pathname = usePathname();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    let { name, value } = e.target;
    if (name === "name") {
      value = value.replace(/[^a-zA-Z\s.-]/g, "");
    } else if (name === "contact") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitSuccess) setSubmitSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    // Frontend validations
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (/[0-9]/.test(formData.name) || !/^[a-zA-Z\s.-]{2,50}$/.test(formData.name.trim())) {
      newErrors.name = "Numbers are not allowed in name";
    }

    if (!formData.contact.trim()) {
      newErrors.contact = "Contact number is required";
    } else if (formData.contact.length !== 10 || !/^[0-9]{10}$/.test(formData.contact)) {
      newErrors.contact = "Mobile number must be exactly 10 digits";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Email must be a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const host = window.location.hostname;
      const useLegacyEndpoint = legacyEndpoint && (host === "digitallatte.in" || host === "www.digitallatte.in");
      const res = useLegacyEndpoint
        ? await fetch(legacyEndpoint, { method: "POST", body: new URLSearchParams(formData) })
        : await fetch(getAssetPath("/api/contact/"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...formData, sourcePage }),
          });

      const data = await res.json();

      const accepted = useLegacyEndpoint ? String(data.response) === "1" : data.success;
      if (!res.ok || !accepted) {
        setSubmitError(data.message || "Failed to submit. Please try again.");
      } else {
        const successMsg = data.message || "Thank you! Your message has been received.";
        setSubmitSuccess(successMsg);
        setFormData({ name: "", contact: "", email: "", message: "" });
        setErrors({});
        if (typeof window !== "undefined") {
          sessionStorage.setItem("thank_you_from", pathname || "/");
        }
        setTimeout(() => {
          router.push("/thank-you");
        }, 1200);
      }
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDialog = variant === "dialog";
  const fieldClass = isDialog ? "relative" : "relative mb-10";
  const iconClass = isDialog
    ? "absolute left-4 top-[25px] -translate-y-1/2 text-[#ff9000]"
    : "absolute -left-6 top-5 text-white";
  const inputClass = isDialog
    ? "h-[50px] w-full rounded-md border border-[#a0a0a0] bg-[#f5f6f7] pl-[46px] pr-3 font-libre text-sm text-[#16110f] placeholder:text-[#767676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a85000]"
    : "mt-[2px] w-full border-b border-white bg-transparent px-0 pt-[15px] pb-[6px] font-sans text-base text-[#ff9000] placeholder:text-[#ff9000] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9000]";

  function renderField({ name, label, placeholder, icon: Icon, ...inputProps }) {
    const inputId = `${formId}-${name}`;
    return (
      <div className={fieldClass}>
        <label htmlFor={inputId} className={iconClass} aria-hidden="true">
          <Icon className={isDialog ? "size-4" : "text-lg"} />
        </label>
        <input
          name={name}
          aria-label={label}
          id={inputId}
          value={formData[name]}
          onChange={handleInputChange}
          placeholder={placeholder}
          required
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${inputId}-error` : undefined}
          className={inputClass + (!isDialog && (name === "name" || name === "contact") ? " w1367:text-[15px]" : "")}
          {...inputProps}
        />
        {errors[name] && (
          <span id={`${inputId}-error`} className={isDialog ? "mt-1 block text-xs text-red-700" : "mt-1 block text-xs text-red-500"}>
            {errors[name]}
          </span>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className={isDialog ? "space-y-4 text-left sm:space-y-[25px]" : "relative w-full py-4 pr-2 pl-8 text-left md:pr-0 md:pb-8 md:pl-12 w991:pl-6"}>
        {renderField({ name: "name", label: "Name", placeholder: "Name*", icon: FaRegUser, type: "text" })}
        <div className={isDialog ? "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3" : "grid grid-cols-1 gap-x-8 md:grid-cols-2"}>
          {renderField({ name: "contact", label: "Contact number", placeholder: "Contact*", icon: FaPhone, type: "text", inputMode: "numeric", maxLength: 10 })}
          {renderField({ name: "email", label: "Email", placeholder: "Email*", icon: FaRegEnvelope, type: "email" })}
        </div>
        {renderField({ name: "message", label: "Message", placeholder: "Message*", icon: FaRegComments, type: "text" })}

        {submitError && (
          <div role="alert" className={`mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-left text-xs ${isDialog ? "text-red-700" : "text-red-400"}`}>
            {submitError}
          </div>
        )}

        {submitSuccess && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-left text-sm font-medium ${
              isDialog ? "text-emerald-700" : "text-emerald-400"
            }`}
          >
            {submitSuccess}
          </div>
        )}

        <div className={isDialog ? "text-left" : "send-button mt-6 text-right w992:text-left"}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-[35px] border-none font-bold uppercase tracking-[1px] outline-none transition-colors duration-300 hover:bg-[#e07f2a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9000] disabled:cursor-not-allowed disabled:opacity-50 ${isDialog ? "min-h-[46px] bg-[#16110f] px-[34px] font-libre text-sm text-white" : "bg-white px-[30px] py-2.5 font-sans text-[15px] text-[#16110f]"}`}
          >
            {isSubmitting ? (
              <>
                <span className="inline-block size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />
                <span>Sending...</span>
              </>
            ) : (
              <span>{submitLabel}</span>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
