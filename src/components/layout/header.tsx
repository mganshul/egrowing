"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { navLinks } from "@/lib/constants/site"
import { Button } from "@/components/ui/button"
import { MegaMenu } from "@/components/layout/mega-menu"
import { MobileNav } from "@/components/layout/mobile-nav"

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [prevPathname, setPrevPathname] = useState(pathname)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const transparent = isHome && !scrolled

  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    setServicesOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150)
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        transparent ? "bg-transparent" : "border-b border-black/5 bg-white/90 backdrop-blur-lg"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-brand font-heading text-lg font-bold text-white shadow-glow-brand">
            E
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-heading text-base font-bold transition-colors",
                transparent ? "text-white" : "text-secondary"
              )}
            >
              E-Growing
            </span>
            <span
              className={cn(
                "text-[0.65rem] font-medium tracking-wide uppercase transition-colors",
                transparent ? "text-white/60" : "text-ink-500"
              )}
            >
              Solutions
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) =>
            link.label === "Services" ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={openServices}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onFocus={openServices}
                  aria-expanded={servicesOpen}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    transparent
                      ? "text-white/90 hover:text-white"
                      : "text-ink-600 hover:text-secondary",
                    servicesOpen && (transparent ? "text-white" : "text-secondary")
                  )}
                >
                  Services
                  <ChevronDown className={cn("size-3.5 transition-transform", servicesOpen && "rotate-180")} />
                </button>
                <MegaMenu open={servicesOpen} onNavigate={() => setServicesOpen(false)} />
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  transparent
                    ? "text-white/90 hover:text-white"
                    : "text-ink-600 hover:text-secondary"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gradient" size="lg" className="hidden rounded-full sm:inline-flex">
            <Link href="/book-consultation">
              Book Consultation
              <ArrowRight />
            </Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
