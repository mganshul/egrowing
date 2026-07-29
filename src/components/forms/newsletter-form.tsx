"use client"

import { useState } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Honeypot } from "@/components/forms/honeypot"
import { submitLead } from "@/lib/submit-lead"

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address")
      return
    }
    const hp_website = new FormData(event.currentTarget).get("hp_website")
    setLoading(true)
    try {
      await submitLead({ type: "newsletter", email, hp_website })
      setEmail("")
      toast.success("You're subscribed! Watch your inbox for growth tips.")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm gap-2">
      <Honeypot />
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <Input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="h-11 rounded-full border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:ring-primary"
      />
      <Button
        type="submit"
        variant="gradient"
        size="icon-lg"
        className="size-11 shrink-0 rounded-full"
        disabled={loading}
        aria-label="Subscribe"
      >
        {loading ? <Loader2 className="animate-spin" /> : <ArrowRight />}
      </Button>
    </form>
  )
}
