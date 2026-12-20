import { NextResponse } from "next/server";
import { SITE_INFO } from "@/data/site-content";

interface ContactPayload {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  mobilePhone?: unknown;
  company?: unknown;
  comments?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
  const lastName = typeof body.lastName === "string" ? body.lastName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const mobilePhone = typeof body.mobilePhone === "string" ? body.mobilePhone.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const comments = typeof body.comments === "string" ? body.comments.trim() : "";

  const fieldErrors: Record<string, string> = {};
  if (!firstName) fieldErrors.firstName = "First Name is required.";
  else if (firstName.length > 255) fieldErrors.firstName = "First Name must be 255 characters or fewer.";

  if (!lastName) fieldErrors.lastName = "Last Name is required.";
  else if (lastName.length > 255) fieldErrors.lastName = "Last Name must be 255 characters or fewer.";

  if (!email) fieldErrors.email = "Email is required.";
  else if (!EMAIL_RE.test(email) || email.length > 255)
    fieldErrors.email = "Please provide a valid email address.";

  if (!mobilePhone) fieldErrors.mobilePhone = "Mobile Phone is required.";
  else if (mobilePhone.length > 25)
    fieldErrors.mobilePhone = "Mobile Phone must be 25 characters or fewer.";

  if (company.length > 255) fieldErrors.company = "Company must be 255 characters or fewer.";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Email delivery via Resend REST API (requires RESEND_API_KEY and CONTACT_FROM_EMAIL)
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL || SITE_INFO.email.address;

  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Your inquiry passed validation, but automated email delivery is not yet configured on this Next.js deployment (set RESEND_API_KEY and CONTACT_FROM_EMAIL in the server environment to deliver submissions to admin@linkconsult.biz).",
      },
      { status: 503 }
    );
  }

  const textBody = [
    "New Customer Request Form Submission — LinkSource Consultants",
    "------------------------------------------------------------",
    `First Name:   ${firstName}`,
    `Last Name:    ${lastName}`,
    `Email:        ${email}`,
    `Mobile Phone: ${mobilePhone}`,
    `Company:      ${company || "(Not provided)"}`,
    "",
    "Comments:",
    comments || "(No comments provided)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Customer Request Form: ${firstName} ${lastName}${company ? ` (${company})` : ""}`,
        text: textBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The email service rejected the delivery request. Please contact admin@linkconsult.biz directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your inquiry has been received and a member of our management staff will contact you within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unable to reach the email delivery service. Please contact admin@linkconsult.biz directly.",
      },
      { status: 502 }
    );
  }
}
