"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ShoppingBag, TrendingUp, Users } from "lucide-react"

const bars = [38, 58, 46, 72, 54, 88, 66]

export function HeroDashboard() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
      <div
        aria-hidden
        className="absolute inset-8 rounded-full bg-gradient-brand opacity-30 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-4 top-10 rounded-3xl border border-white/15 bg-white/10 p-6 shadow-soft-lg backdrop-blur-xl sm:inset-x-8"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-white/60">Total Sales</p>
            <p className="mt-1 font-heading text-2xl font-bold text-white">₹42.8L</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            <TrendingUp className="size-3.5" />
            +24.6%
          </span>
        </div>
        <div className="flex h-24 items-end gap-2">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: "easeOut" }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-300"
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          y: { delay: 1, duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -left-2 top-2 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/95 px-4 py-3 shadow-soft-lg sm:-left-6"
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-[#0F1621] text-sm font-bold text-[#FF9900]">
          a
        </span>
        <div>
          <p className="text-xs font-semibold text-secondary">Amazon Live</p>
          <p className="text-[0.7rem] text-ink-500">Buy Box 96%</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.6 },
          y: { delay: 1.2, duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -right-2 top-1/2 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/95 px-4 py-3 shadow-soft-lg sm:-right-8"
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-primary">
          <ShoppingBag className="size-4.5" />
        </span>
        <div>
          <p className="text-xs font-semibold text-secondary">1,204 Orders</p>
          <p className="text-[0.7rem] text-ink-500">Today, all channels</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { delay: 1.4, duration: 0.6 },
          y: { delay: 1.4, duration: 5.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/15 bg-white/95 px-4 py-3 shadow-soft-lg"
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-secondary text-white">
          <Users className="size-4.5" />
        </span>
        <div>
          <p className="text-xs font-semibold text-secondary">500+ Brands</p>
          <p className="text-[0.7rem] text-ink-500">Trust E-Growing</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, rotate: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.6, duration: 0.5 },
          scale: { delay: 1.6, duration: 0.5 },
          rotate: { delay: 1.6, duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -top-4 right-6 flex size-14 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glow-brand sm:right-10"
      >
        <ArrowUpRight className="size-6" />
      </motion.div>
    </div>
  )
}
