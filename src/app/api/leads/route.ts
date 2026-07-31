import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { Resend } from "resend"
import { z } from "zod"
import { siteConfig } from "@/lib/constants/site"

const contactLeadSchema = z.object({
  type: z.literal("contact"),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  subject: z.string().min(3),
  message: z.string().min(10),
})

const consultationLeadSchema = z.object({
  type: z.literal("consultation"),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7).max(20),
  company: z.string().min(2),
  marketplace: z.string().min(1),
  monthlyRevenue: z.string().min(1),
  message: z.string().optional(),
})

const newsletterLeadSchema = z.object({
  type: z.literal("newsletter"),
  email: z.string().email(),
})

const leadSchema = z.discriminatedUnion("type", [
  contactLeadSchema,
  consultationLeadSchema,
  newsletterLeadSchema,
])

type LeadInput = z.infer<typeof leadSchema>

function emailSubject(data: LeadInput) {
  switch (data.type) {
    case "contact":
      return `New contact form message from ${data.name}`
    case "consultation":
      return `New consultation request from ${data.name} (${data.company})`
    case "newsletter":
      return `New newsletter signup — ${data.email}`
  }
}

function emailBody(data: LeadInput) {
  return Object.entries(data)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n")
}

const fieldLabels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  company: "Company",
  subject: "Subject",
  message: "Message",
  marketplace: "Marketplace",
  monthlyRevenue: "Monthly Revenue",
}

function emailHtml(data: LeadInput) {
  const rows = Object.entries(data)
    .filter(([key]) => key !== "type")
    .map(([key, value]) => {
      const label = fieldLabels[key] ?? key
      const isMessage = key === "message"
      return `
        <tr>
          <td style="padding:14px 20px;border-bottom:1px solid #f1ede8;font-size:13px;font-weight:600;color:#9a4600;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;vertical-align:top;width:140px;">
            ${label}
          </td>
          <td style="padding:14px 20px;border-bottom:1px solid #f1ede8;font-size:15px;color:#1f2937;line-height:1.5;${isMessage ? "white-space:pre-wrap;" : ""}">
            ${String(value)}
          </td>
        </tr>`
    })
    .join("")

  const typeLabel =
    data.type === "consultation" ? "Consultation Request" : data.type === "contact" ? "Contact Message" : "Newsletter Signup"

  return `
  <div style="background-color:#f5f4f2;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.06);">
      <tr>
        <td style="background:#1f2937;padding:24px 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-family:Arial,Helvetica,sans-serif;color:#ffffff;font-size:16px;font-weight:700;">
                E-Growing Solutions
              </td>
              <td align="right">
                <span style="display:inline-block;background:#ff7a00;color:#ffffff;font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px;">
                  ${typeLabel}
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px 8px;">
          <p style="margin:0;font-size:20px;font-weight:700;color:#1f2937;font-family:Arial,Helvetica,sans-serif;">
            New ${typeLabel.toLowerCase()}
          </p>
          <p style="margin:6px 0 0;font-size:14px;color:#6b7280;font-family:Arial,Helvetica,sans-serif;">
            Received just now from your website
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 8px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${rows}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 28px 28px;">
          <a href="mailto:${data.email}" style="display:inline-block;background:#ff7a00;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:999px;font-family:Arial,Helvetica,sans-serif;">
            Reply to ${data.email}
          </a>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background:#faf9f7;border-top:1px solid #f1ede8;">
          <p style="margin:0;font-size:12px;color:#9ca3af;font-family:Arial,Helvetica,sans-serif;">
            Sent automatically from the E-Growing Solutions website lead form.
          </p>
        </td>
      </tr>
    </table>
  </div>`
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 })
  }

  // Honeypot: bots fill every field, real users never see this one. Pretend
  // success without saving or emailing anything, so bots don't learn they were caught.
  if (typeof body.hp_website === "string" && body.hp_website.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid submission" }, { status: 400 })
  }
  const data = parsed.data

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("Missing Supabase environment variables — lead was not saved.")
    return NextResponse.json(
      { ok: false, error: "Server is not configured to accept submissions yet." },
      { status: 500 }
    )
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  const { error: dbError } = await supabase.from("leads").insert({
    type: data.type,
    name: "name" in data ? data.name : null,
    email: data.email,
    phone: "phone" in data ? data.phone : null,
    company: "company" in data ? data.company : null,
    subject: "subject" in data ? data.subject : null,
    message: "message" in data ? (data.message ?? null) : null,
    marketplace: "marketplace" in data ? data.marketplace : null,
    monthly_revenue: "monthlyRevenue" in data ? data.monthlyRevenue : null,
    source_path: request.headers.get("referer"),
    user_agent: request.headers.get("user-agent"),
  })

  if (dbError) {
    console.error("Supabase insert failed:", dbError.message)
    return NextResponse.json(
      { ok: false, error: "Could not save your submission. Please try again." },
      { status: 500 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey)
      await resend.emails.send({
        from: process.env.LEADS_FROM_EMAIL ?? "E-Growing Website <onboarding@resend.dev>",
        to: process.env.LEADS_NOTIFICATION_EMAIL ?? siteConfig.email,
        replyTo: data.email,
        subject: emailSubject(data),
        text: emailBody(data),
        html: emailHtml(data),
      })
    } catch (emailError) {
      // The lead is already safely in the database — a failed notification
      // email shouldn't fail the request or lose the submission.
      console.error("Resend email notification failed:", emailError)
    }
  } else {
    console.warn("RESEND_API_KEY not set — lead was saved but no notification email was sent.")
  }

  return NextResponse.json({ ok: true })
}
