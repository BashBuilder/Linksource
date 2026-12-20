"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, Copy, Check } from "lucide-react";
import { Button } from "./Button";
import { CONTACT_CONTENT, SITE_INFO } from "@/data/site-content";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  mobilePhone: string;
  company: string;
  comments: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

interface PreparedEmail {
  mailtoUrl: string;
  plainText: string;
}

const INITIAL_VALUES: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  mobilePhone: "",
  company: "",
  comments: "",
};

function validateClient(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.firstName.trim()) {
    errors.firstName = "First Name is required.";
  } else if (values.firstName.trim().length > 255) {
    errors.firstName = "First Name must be 255 characters or fewer.";
  }

  if (!values.lastName.trim()) {
    errors.lastName = "Last Name is required.";
  } else if (values.lastName.trim().length > 255) {
    errors.lastName = "Last Name must be 255 characters or fewer.";
  }

  const emailTrimmed = values.email.trim();
  if (!emailTrimmed) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Enter a valid email address (for example, name@company.com).";
  }

  const phoneTrimmed = values.mobilePhone.trim();
  if (!phoneTrimmed) {
    errors.mobilePhone = "Mobile Phone is required.";
  } else if (phoneTrimmed.length > 25) {
    errors.mobilePhone = "Mobile Phone must be 25 characters or fewer.";
  }

  if (values.company.length > 255) {
    errors.company = "Company must be 255 characters or fewer.";
  }

  return errors;
}

function buildMailtoPayload(values: FormValues): PreparedEmail {
  const firstName = values.firstName.trim();
  const lastName = values.lastName.trim();
  const email = values.email.trim();
  const mobilePhone = values.mobilePhone.trim();
  const company = values.company.trim();
  const comments = values.comments.trim();

  const subject = `Customer Request Form: ${firstName} ${lastName}${
    company ? ` (${company})` : ""
  }`;

  const bodyLines = [
    "Customer Request Form — LinkSource Consultants",
    "----------------------------------------------",
    `First Name: ${firstName}`,
    `Last Name: ${lastName}`,
    `Email: ${email}`,
    `Mobile Phone: ${mobilePhone}`,
    `Company: ${company || "Not provided"}`,
    "",
    "Comments:",
    comments || "No additional comments provided.",
  ];

  const body = bodyLines.join("\r\n");
  const mailtoUrl = `mailto:${SITE_INFO.email.address}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return {
    mailtoUrl,
    plainText: `To: ${SITE_INFO.email.address}\nSubject: ${subject}\n\n${bodyLines.join("\n")}`,
  };
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>("");
  const [prepared, setPrepared] = useState<PreparedEmail | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) setFormError("");
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setFormError("");
    setPrepared(null);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setFormError("Please review the highlighted required fields before submitting.");
      setPrepared(null);
      return;
    }

    setErrors({});
    setFormError("");
    setCopied(false);

    const emailPayload = buildMailtoPayload(values);
    setPrepared(emailPayload);

    // Open the device's default email application with the preloaded message
    window.location.href = emailPayload.mailtoUrl;
  };

  return (
    <div className="rounded-[2px] border border-border-subtle bg-paper p-6 sm:p-8 lg:p-10">
      <h2 className="font-serif text-[1.625rem] font-medium text-navy-900">
        {CONTACT_CONTENT.formTitle}
      </h2>
      <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-[1.7] text-ink-secondary">
        {CONTACT_CONTENT.introParagraph}
      </p>
      <p className="mt-3 text-xs text-ink-muted">
        Fields marked with <span className="font-bold text-crimson">*</span> are required.
        Submitting will prepare your message and open your device&apos;s email application addressed to{" "}
        <span className="font-medium text-navy-900">{SITE_INFO.email.address}</span>.
      </p>

      {/* Email App Launch Confirmation & Direct Fallbacks */}
      {prepared && (
        <div
          role="status"
          className="mt-6 rounded-[2px] border border-success/30 bg-success/[0.06] p-4 text-sm text-ink-primary"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-success"
              aria-hidden="true"
            />
            <div className="flex-1 space-y-2">
              <p className="font-semibold text-success">
                Your email message has been prepared for {SITE_INFO.email.address}.
              </p>
              <p className="text-ink-secondary">
                If your email application did not open automatically, use the button below to launch it or copy the prefilled message into your webmail client.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={prepared.mailtoUrl}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-[background-color] duration-150 hover:bg-navy-800"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-navy-900 bg-paper px-4 py-2 text-xs font-semibold text-navy-900 transition-[background-color] duration-150 hover:bg-canvas"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      <span>Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Message Details</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[2px] border border-crimson/30 bg-crimson/[0.05] p-4 text-sm text-crimson"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{formError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} onReset={handleReset} noValidate className="mt-7 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* First Name */}
          <div>
            <label
              htmlFor="contact-first-name"
              className="block text-sm font-semibold text-navy-900"
            >
              First Name: <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-first-name"
              name="firstName"
              type="text"
              autoComplete="given-name"
              maxLength={255}
              required
              value={values.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? "error-first-name" : undefined}
              className={`mt-1.5 h-[44px] w-full rounded-[2px] border bg-paper px-3.5 text-[0.9375rem] text-ink-primary transition-[border-color] duration-150 ${
                errors.firstName
                  ? "border-crimson"
                  : "border-border-strong hover:border-navy-900"
              }`}
            />
            {errors.firstName && (
              <p id="error-first-name" className="mt-1.5 text-xs font-medium text-crimson">
                {errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label
              htmlFor="contact-last-name"
              className="block text-sm font-semibold text-navy-900"
            >
              Last Name: <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-last-name"
              name="lastName"
              type="text"
              autoComplete="family-name"
              maxLength={255}
              required
              value={values.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? "error-last-name" : undefined}
              className={`mt-1.5 h-[44px] w-full rounded-[2px] border bg-paper px-3.5 text-[0.9375rem] text-ink-primary transition-[border-color] duration-150 ${
                errors.lastName
                  ? "border-crimson"
                  : "border-border-strong hover:border-navy-900"
              }`}
            />
            {errors.lastName && (
              <p id="error-last-name" className="mt-1.5 text-xs font-medium text-crimson">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-navy-900"
            >
              Email: <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={255}
              required
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              className={`mt-1.5 h-[44px] w-full rounded-[2px] border bg-paper px-3.5 text-[0.9375rem] text-ink-primary transition-[border-color] duration-150 ${
                errors.email
                  ? "border-crimson"
                  : "border-border-strong hover:border-navy-900"
              }`}
            />
            {errors.email && (
              <p id="error-email" className="mt-1.5 text-xs font-medium text-crimson">
                {errors.email}
              </p>
            )}
          </div>

          {/* Mobile Phone */}
          <div>
            <label
              htmlFor="contact-mobile-phone"
              className="block text-sm font-semibold text-navy-900"
            >
              Mobile Phone: <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-mobile-phone"
              name="mobilePhone"
              type="tel"
              autoComplete="tel"
              maxLength={25}
              required
              value={values.mobilePhone}
              onChange={(e) => handleChange("mobilePhone", e.target.value)}
              aria-invalid={Boolean(errors.mobilePhone)}
              aria-describedby={errors.mobilePhone ? "error-mobile-phone" : undefined}
              className={`mt-1.5 h-[44px] w-full rounded-[2px] border bg-paper px-3.5 text-[0.9375rem] text-ink-primary tabular-nums transition-[border-color] duration-150 ${
                errors.mobilePhone
                  ? "border-crimson"
                  : "border-border-strong hover:border-navy-900"
              }`}
            />
            {errors.mobilePhone && (
              <p id="error-mobile-phone" className="mt-1.5 text-xs font-medium text-crimson">
                {errors.mobilePhone}
              </p>
            )}
          </div>
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-semibold text-navy-900"
          >
            Company:
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={255}
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "error-company" : undefined}
            className="mt-1.5 h-[44px] w-full rounded-[2px] border border-border-strong bg-paper px-3.5 text-[0.9375rem] text-ink-primary transition-[border-color] duration-150 hover:border-navy-900"
          />
          {errors.company && (
            <p id="error-company" className="mt-1.5 text-xs font-medium text-crimson">
              {errors.company}
            </p>
          )}
        </div>

        {/* Comments */}
        <div>
          <label
            htmlFor="contact-comments"
            className="block text-sm font-semibold text-navy-900"
          >
            Comments:
          </label>
          <textarea
            id="contact-comments"
            name="comments"
            rows={6}
            value={values.comments}
            onChange={(e) => handleChange("comments", e.target.value)}
            className="mt-1.5 w-full rounded-[2px] border border-border-strong bg-paper px-3.5 py-2.5 text-[0.9375rem] text-ink-primary transition-[border-color] duration-150 hover:border-navy-900"
          />
        </div>

        {/* Submit / Reset Actions */}
        <fieldset className="border-t border-border-subtle pt-5">
          <legend className="mb-3 text-sm font-semibold text-navy-900">
            Submit Your Message:
          </legend>
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" variant="primary" size="lg">
              Submit
            </Button>
            <Button type="reset" variant="secondary" size="lg">
              Reset
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
