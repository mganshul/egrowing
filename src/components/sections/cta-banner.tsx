import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/components/shared/container"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"

interface CtaBannerProps {
  title?: string
  description?: string
}

export function CtaBanner({
  title = "Ready to Grow Faster Online?",
  description = "Book a free consultation with our ecommerce experts and get a tailored growth roadmap for your brand.",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-gradient-dark px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]" />
            <GradientBlob className="-top-20 left-1/4 size-72" />
            <GradientBlob className="-bottom-24 right-1/4 size-72 opacity-10" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">{description}</p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
