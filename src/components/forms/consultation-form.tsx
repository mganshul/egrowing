"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CalendarCheck, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Honeypot } from "@/components/forms/honeypot"
import { cn } from "@/lib/utils"
import { consultationSchema, type ConsultationFormValues } from "@/lib/validations/consultation-schema"
import { submitLead } from "@/lib/submit-lead"

const marketplaceOptions = [
  "Amazon",
  "Flipkart",
  "Meesho",
  "Myntra / Ajio / Nykaa",
  "Shopify / WooCommerce",
  "Not selling yet",
  "Multiple marketplaces",
]

const revenueOptions = [
  "Pre-launch",
  "Under ₹5L / month",
  "₹5L - ₹25L / month",
  "₹25L - ₹1Cr / month",
  "₹1Cr+ / month",
]

const selectClass = cn(
  "h-11 w-full min-w-0 rounded-xl border border-input bg-transparent px-4 py-2 text-sm text-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
)

export function ConsultationForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues>({ resolver: zodResolver(consultationSchema) })

  const onSubmit = async (data: ConsultationFormValues, event?: React.BaseSyntheticEvent) => {
    const hp_website = new FormData(event?.target).get("hp_website")
    try {
      await submitLead({ type: "consultation", ...data, hp_website })
      toast.success("Consultation request received! We'll reach out within one business day.")
      reset()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.")
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Honeypot />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-name">Full Name</Label>
          <Input id="c-name" placeholder="Jane Doe" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-company">Company / Brand Name</Label>
          <Input
            id="c-company"
            placeholder="Your Brand"
            {...register("company")}
            aria-invalid={!!errors.company}
          />
          {errors.company && <p className="text-xs text-destructive">{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-email">Email Address</Label>
          <Input
            id="c-email"
            type="email"
            placeholder="jane@brand.com"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-phone">Phone Number</Label>
          <Input
            id="c-phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-marketplace">Primary Marketplace</Label>
          <select
            id="c-marketplace"
            defaultValue=""
            className={selectClass}
            {...register("marketplace")}
            aria-invalid={!!errors.marketplace}
          >
            <option value="" disabled>
              Select a marketplace
            </option>
            {marketplaceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.marketplace && <p className="text-xs text-destructive">{errors.marketplace.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-revenue">Current Monthly Revenue</Label>
          <select
            id="c-revenue"
            defaultValue=""
            className={selectClass}
            {...register("monthlyRevenue")}
            aria-invalid={!!errors.monthlyRevenue}
          >
            <option value="" disabled>
              Select a range
            </option>
            {revenueOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.monthlyRevenue && (
            <p className="text-xs text-destructive">{errors.monthlyRevenue.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="c-message">What are you looking to achieve? (optional)</Label>
        <Textarea id="c-message" rows={4} placeholder="Tell us a bit about your goals..." {...register("message")} />
      </div>

      <Button type="submit" variant="gradient" size="xl" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="animate-spin" /> : <CalendarCheck />}
        Book My Free Consultation
      </Button>
    </form>
  )
}
