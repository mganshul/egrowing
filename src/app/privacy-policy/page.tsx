import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { siteConfig } from "@/lib/constants/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} — how we collect, use and protect your information.`,
  alternates: { canonical: "/privacy-policy" },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" description="Last updated: July 1, 2026" crumb="Privacy Policy" />
      <section className="py-20 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal className="prose-legal">
            <p>
              This Privacy Policy explains how {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;) collects, uses and protects information when you visit our website or
              engage our ecommerce consulting and marketplace management services.
            </p>

            <h2>1. Information We Collect</h2>
            <p>We may collect the following categories of information:</p>
            <ul>
              <li>Contact details you provide via forms, such as name, email, phone number and company.</li>
              <li>Business information relevant to the services you request, such as marketplace account details and revenue ranges.</li>
              <li>Usage data collected automatically, such as pages visited and general device/browser information.</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul>
              <li>Respond to consultation and contact requests.</li>
              <li>Deliver and improve our services.</li>
              <li>Send updates, growth tips and marketing communications, where you have opted in.</li>
              <li>Comply with legal and regulatory obligations.</li>
            </ul>

            <h2>3. How We Protect Your Information</h2>
            <p>
              We implement reasonable technical and organizational measures to protect the information we
              hold from unauthorized access, alteration, disclosure or destruction. No method of
              transmission or storage is completely secure, and we cannot guarantee absolute security.
            </p>

            <h2>4. Sharing of Information</h2>
            <p>
              We do not sell your personal information. We may share information with trusted service
              providers who support our operations (such as hosting or email delivery), or where required
              by law.
            </p>

            <h2>5. Cookies</h2>
            <p>
              Our website may use cookies and similar technologies to improve site functionality and
              understand how visitors use our website. You can control cookie preferences through your
              browser settings.
            </p>

            <h2>6. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information by
              contacting us at{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>

            <h2>7. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Material changes will be reflected by
              updating the &ldquo;Last updated&rdquo; date at the top of this page.
            </p>

            <h2>8. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or {siteConfig.phone}.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
