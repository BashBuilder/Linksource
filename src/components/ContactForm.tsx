"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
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

interface SubmissionState {
  status: "idle" | "submitting" | "success" | "unconfigured" | "error";
  message: string;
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

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
    message: "",
  });

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmission({ status: "idle", message: "" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setSubmission({
        status: "error",
        message: "Please review the highlighted required fields before submitting.",
      });
      return;
    }

    setSubmission({ status: "submitting", message: "" });
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (response.ok && data.ok) {
        setSubmission({
          status: "success",
          message:
            data.message ||
            "Your inquiry has been submitted. A member of our management staff will contact you within 24 hours.",
        });
        setValues(INITIAL_VALUES);
        return;
      }

      if (data.fieldErrors) {
        setErrors(data.fieldErrors);
      }

      if (response.status === 503 && data.code === "EMAIL_NOT_CONFIGURED") {
        setSubmission({
          status: "unconfigured",
          message:
            data.message ||
            "Automated email delivery is not yet configured on this server.",
        });
        return;
      }

      setSubmission({
        status: "error",
        message:
          data.message ||
          "We could not process your request right now. Please contact us directly by phone or email.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "A network error occurred while sending your message. Please contact us directly by phone or email.",
      });
    }
  };

  const isSubmitting = submission.status === "submitting";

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
      </p>

      {/* Live Status Alerts */}
      {submission.status === "success" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-[2px] border border-success/30 bg-success/[0.06] p-4 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{submission.message}</p>
        </div>
      )}

      {submission.status === "unconfigured" && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[2px] border border-bronze/50 bg-canvas p-4 text-sm text-ink-primary"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-bronze-dark" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold text-navy-900">
              Form validated — email delivery configuration required
            </p>
            <p className="text-ink-secondary">{submission.message}</p>
            <p className="text-ink-secondary">
              In the meantime, please email{" "}
              <a
                href={SITE_INFO.email.href}
                className="font-semibold text-navy-900 underline underline-offset-4"
              >
                {SITE_INFO.email.address}
              </a>{" "}
              or call{" "}
              <a
                href={SITE_INFO.phone.href}
                className="font-semibold text-navy-900 tabular-nums underline underline-offset-4"
              >
                {SITE_INFO.phone.raw}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {submission.status === "error" && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-[2px] border border-crimson/30 bg-crimson/[0.05] p-4 text-sm text-crimson"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{submission.message}</p>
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
            <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
            <Button type="reset" variant="secondary" size="lg" disabled={isSubmitting}>
              Reset
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
