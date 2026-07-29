import Link from "next/link"
import { ArrowRight, Home } from "lucide-react"
import { Container } from "@/components/shared/container"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-gradient-dark py-24">
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.06]" />
      <GradientBlob className="-top-24 -right-24 size-96" />
      <GradientBlob className="-bottom-32 -left-24 size-80 opacity-10" />
      <Container className="relative text-center">
        <p className="font-heading text-8xl font-bold text-gradient-brand sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Page Not Found</h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/60">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button asChild variant="gradient" size="xl">
            <Link href="/">
              <Home />
              Back to Home
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="xl"
            className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/contact">
              Contact Us
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
