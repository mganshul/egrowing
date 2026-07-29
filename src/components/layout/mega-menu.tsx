"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ChevronRight } from "lucide-react"
import { megaMenuColumns } from "@/lib/constants/services"
import { Button } from "@/components/ui/button"

interface MegaMenuProps {
  open: boolean
  onNavigate: () => void
}

export function MegaMenu({ open, onNavigate }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-full left-1/2 z-50 w-[min(72rem,94vw)] -translate-x-1/2 pt-4"
        >
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-black/5 bg-white p-8 shadow-soft-lg sm:grid-cols-2 lg:grid-cols-4">
            {megaMenuColumns.map((column, colIndex) => (
              <div key={column.title} className={colIndex === 3 ? "flex flex-col" : undefined}>
                <p className="mb-4 text-xs font-bold tracking-wide text-primary uppercase">
                  {column.title}
                </p>
                <ul className="space-y-1">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className="group flex items-center gap-1.5 rounded-lg py-1.5 text-sm text-ink-600 transition-colors hover:text-secondary"
                      >
                        <ChevronRight className="size-3.5 shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {colIndex === 3 && (
                  <div className="relative mt-6 flex-1 overflow-hidden rounded-2xl bg-gradient-dark p-5">
                    <div className="bg-grid-pattern absolute inset-0 opacity-[0.08]" />
                    <div className="relative">
                      <p className="font-heading text-base font-bold text-white">
                        Need Help Growing Online?
                      </p>
                      <p className="mt-1.5 text-sm text-white/70">
                        Schedule a free consultation with our Ecommerce experts.
                      </p>
                      <Button asChild variant="gradient" size="sm" className="mt-4 w-full">
                        <Link href="/book-consultation" onClick={onNavigate}>
                          Book Consultation
                          <ArrowRight />
                        </Link>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
