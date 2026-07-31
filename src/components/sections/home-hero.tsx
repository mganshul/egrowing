"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, PlayCircle } from "lucide-react"
import { Container } from "@/components/shared/container"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { HeroDashboard } from "@/components/illustrations/hero-dashboard"
import { Button } from "@/components/ui/button"
import { fadeUp, staggerContainer } from "@/lib/motion"

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-dark pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.06]" />
      <GradientBlob className="-top-32 -right-32 size-[28rem]" />
      <GradientBlob className="bottom-0 -left-40 size-96 opacity-10" />

      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer(0.12)}>
          <motion.span
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-300 uppercase"
          >
            <span className="size-1.5 rounded-full bg-primary" />
            Ecommerce Growth Partner
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Grow Faster.
            <br />
            Sell Smarter.
            <br />
            <span className="text-gradient-brand">Scale Your Ecommerce Business.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            We manage marketplace operations, run performance advertising, build custom storefronts
            and automate your workflows across Amazon, Flipkart, Meesho, Shopify and every other
            marketplace that matters to your brand.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild variant="gradient" size="xl">
              <Link href="/book-consultation">
                Book Consultation
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="xl"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/services">
                <PlayCircle />
                Explore Services
              </Link>
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/50">
            <span>Platforms we manage:</span>
            {["Amazon", "Flipkart", "Meesho", "Myntra", "Shopify", "Meta Ads", "Google Ads", "WhatsApp"].map(
              (platform) => (
                <span key={platform} className="font-heading font-semibold text-white/80">
                  {platform}
                </span>
              )
            )}
          </motion.div>
        </motion.div>

        <HeroDashboard />
      </Container>
    </section>
  )
}
