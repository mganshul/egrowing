import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { FaLinkedinIn, FaInstagram, FaXTwitter, FaFacebookF, FaYoutube } from "react-icons/fa6"
import { Container } from "@/components/shared/container"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { siteConfig, footerLinks } from "@/lib/constants/site"

const socialLinks = [
  { icon: FaLinkedinIn, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: FaInstagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: FaXTwitter, href: siteConfig.social.twitter, label: "Twitter / X" },
  { icon: FaFacebookF, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: FaYoutube, href: siteConfig.social.youtube, label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-dark pt-20">
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.05]" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-brand font-heading text-lg font-bold text-white shadow-glow-brand">
                E
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-base font-bold text-white">E-Growing</span>
                <span className="text-[0.65rem] font-medium tracking-wide text-white/50 uppercase">
                  Solutions
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2},<br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-primary" />
                <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-primary" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-5 font-heading text-sm font-semibold text-white">Quick Links</p>
            <ul className="space-y-3 text-sm text-white/60">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-5 font-heading text-sm font-semibold text-white">Services</p>
            <ul className="space-y-3 text-sm text-white/60">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 font-heading text-sm font-semibold text-white">Stay in the Loop</p>
            <p className="mb-4 text-sm text-white/60">
              Growth tips, marketplace updates and playbooks — straight to your inbox.
            </p>
            <NewsletterForm />
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
