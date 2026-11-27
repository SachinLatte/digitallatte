import { getAssetPath } from "./assetPath.js";

export const careerAttachments = {
  photo: {
    label: "Photo",
    format: "JPG",
    mime: "image/jpeg",
    validMimes: ["image/jpeg", "image/jpg", "image/pjpeg"],
    extension: /\.jpe?g$/i,
    maxMB: 1,
  },
  resume: {
    label: "Resume",
    format: "PDF",
    mime: "application/pdf",
    validMimes: ["application/pdf", "application/x-pdf"],
    extension: /\.pdf$/i,
    maxMB: 5,
  },
};

export function getCareerAttachmentError(file, rules) {
  const { label, format, mime, validMimes, extension, maxMB } = rules;
  const mimeList = validMimes || [mime];
  const fileType = (file.type || "").toLowerCase();
  const fileName = file.name || "";
  const hasGenericMime = !fileType || fileType === "application/octet-stream";
  const matchesMime = mimeList.includes(fileType);
  const matchesExtension = extension.test(fileName);
  const hasExpectedFormat = matchesMime || matchesExtension || (hasGenericMime && matchesExtension);

  if (!file.size || !hasExpectedFormat) {
    return `${label} must be a valid ${format} file.`;
  }

  if (file.size > maxMB * 1024 * 1024) {
    return `${label} must be ${maxMB} MB or smaller.`;
  }

  return "";
}

export async function submitCareerApplication(data) {
  const response = await fetch(getAssetPath("/api/careers/apply/"), { method: "POST", body: data });
  const result = await response.json().catch(() => null);
  if (response.ok && result?.success) return "";

  return result?.message || "We couldn't submit your application. Please try again.";
}
