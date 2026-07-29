import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { siteConfig } from "@/lib/constants/site"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for using ${siteConfig.name}'s website and engaging our services.`,
  alternates: { canonical: "/terms-conditions" },
}

export default function TermsConditionsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" description="Last updated: July 1, 2026" crumb="Terms & Conditions" />
      <section className="py-20 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal className="prose-legal">
            <p>
              These Terms & Conditions (&ldquo;Terms&rdquo;) govern your use of the {siteConfig.name}
              website and your engagement of our ecommerce consulting and marketplace management
              services. By using our website or services, you agree to these Terms.
            </p>

            <h2>1. Services</h2>
            <p>
              {siteConfig.name} provides ecommerce consulting, marketplace account setup and management,
              advertising, creative and related services as agreed in a separate service agreement or
              statement of work with each client. Specific deliverables, timelines and pricing are defined
              in that agreement, not on this website.
            </p>

            <h2>2. Use of Website</h2>
            <p>
              You agree to use this website only for lawful purposes and in a manner that does not
              infringe the rights of, or restrict or inhibit the use of, this website by any third party.
            </p>

            <h2>3. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos and design, is the property of
              {" "}{siteConfig.name} or its licensors and is protected by applicable intellectual property
              laws, unless otherwise stated.
            </p>

            <h2>4. Client Responsibilities</h2>
            <p>
              Where we manage marketplace accounts on your behalf, you remain the account owner and are
              responsible for ensuring your business complies with each marketplace&apos;s policies,
              applicable tax and regulatory requirements, and product safety/compliance standards.
            </p>

            <h2>5. Payment Terms</h2>
            <p>
              Fees, billing cycles and payment terms are defined in your individual service agreement.
              Late payments may result in suspension of services until outstanding amounts are settled.
            </p>

            <h2>6. Limitation of Liability</h2>
            <p>
              While we work diligently to deliver measurable growth, marketplace performance depends on
              factors outside our control, including platform algorithm changes, competition and market
              conditions. We do not guarantee specific revenue, ranking or advertising outcomes.
            </p>

            <h2>7. Termination</h2>
            <p>
              Either party may terminate an active service agreement in accordance with the notice period
              specified in that agreement.
            </p>

            <h2>8. Governing Law</h2>
            <p>
              These Terms are governed by the laws of India, and any disputes shall be subject to the
              exclusive jurisdiction of the courts in {siteConfig.address.city}, {siteConfig.address.state}.
            </p>

            <h2>9. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of our website or services after
              changes are posted constitutes acceptance of the revised Terms.
            </p>

            <h2>10. Contact Us</h2>
            <p>
              For questions about these Terms, contact us at{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
