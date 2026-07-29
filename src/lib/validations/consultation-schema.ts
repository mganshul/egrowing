import { z } from "zod"

export const consultationSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .max(20, "Enter a valid phone number"),
  company: z.string().min(2, "Please enter your company/brand name"),
  marketplace: z.string().min(1, "Please select a marketplace"),
  monthlyRevenue: z.string().min(1, "Please select a revenue range"),
  message: z.string().optional(),
})

export type ConsultationFormValues = z.infer<typeof consultationSchema>
