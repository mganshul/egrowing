"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Menu } from "lucide-react"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { navLinks } from "@/lib/constants/site"
import { megaMenuColumns } from "@/lib/constants/services"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="xl:hidden">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-0 sm:max-w-sm">
        <SheetHeader className="border-b border-border">
          <SheetTitle className="font-heading text-lg">Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) =>
              link.label === "Services" ? (
                <li key={link.href}>
                  <Accordion type="single" collapsible>
                    <AccordionItem value="services" className="border-none">
                      <AccordionTrigger className="rounded-xl px-3 py-3 text-base font-medium text-secondary hover:no-underline">
                        Services
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="flex flex-col gap-4 px-3 pb-2">
                          {megaMenuColumns.map((column) => (
                            <div key={column.title}>
                              <p className="mb-1.5 text-xs font-bold tracking-wide text-primary uppercase">
                                {column.title}
                              </p>
                              <ul className="space-y-1.5">
                                {column.items.map((item) => (
                                  <li key={item.label}>
                                    <SheetClose asChild>
                                      <Link
                                        href={item.href}
                                        className="block text-sm text-ink-600 hover:text-secondary"
                                      >
                                        {item.label}
                                      </Link>
                                    </SheetClose>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </li>
              ) : (
                <li key={link.href}>
                  <SheetClose asChild>
                    <Link
                      href={link.href}
                      className="block rounded-xl px-3 py-3 text-base font-medium text-secondary hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                </li>
              )
            )}
          </ul>
        </nav>
        <div className="border-t border-border p-4">
          <SheetClose asChild>
            <Button asChild variant="gradient" size="xl" className="w-full">
              <Link href="/book-consultation">
                Book Consultation
                <ArrowRight />
              </Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}
