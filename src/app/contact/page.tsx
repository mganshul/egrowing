import type { Metadata } from "next"
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa6"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { ContactForm } from "@/components/forms/contact-form"
import { siteConfig } from "@/lib/constants/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the E-Growing Solutions team — call, email, WhatsApp or send us a message.",
  alternates: { canonical: "/contact" },
}

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phoneHref}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    value: siteConfig.whatsapp,
    href: siteConfig.whatsappHref,
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon - Sat, 9:30 AM - 7:00 PM IST",
    href: undefined,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Talk About Growing Your Brand"
        description="Have a question or ready to get started? Reach out and our team will respond within 24 hours."
        crumb="Contact"
      />

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-4xl border border-black/5 bg-white p-8 shadow-soft-lg sm:p-10">
              <h2 className="font-heading text-2xl font-bold text-secondary">Send Us a Message</h2>
              <p className="mt-2 text-sm text-ink-500">
                Fill out the form and our team will get back to you shortly.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-2">
            {contactCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.06}>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                      <card.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink-500 uppercase">{card.title}</p>
                      <p className="mt-0.5 text-sm font-semibold text-secondary">{card.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <card.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink-500 uppercase">{card.title}</p>
                      <p className="mt-0.5 text-sm font-semibold text-secondary">{card.value}</p>
                    </div>
                  </div>
                )}
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-dark p-6">
                <div className="bg-grid-pattern absolute inset-0 opacity-[0.08]" />
                <div className="relative">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-primary">
                    <MapPin className="size-5" />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-white">Our Office</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                    {siteConfig.address.line1}, {siteConfig.address.line2},<br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip},{" "}
                    {siteConfig.address.country}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${siteConfig.address.line1}, ${siteConfig.address.city}, ${siteConfig.address.state}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-brand-300"
                  >
                    <MessageCircle className="size-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  )
}
