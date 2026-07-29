"use client"

import { motion, type Variants } from "framer-motion"
import { fadeUp } from "@/lib/motion"

interface RevealProps {
  children: React.ReactNode
  variants?: Variants
  delay?: number
  className?: string
  as?: "div" | "li"
}

export function Reveal({ children, variants = fadeUp, delay = 0, className, as = "div" }: RevealProps) {
  const MotionTag = as === "li" ? motion.li : motion.div

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}

interface RevealGroupProps {
  children: React.ReactNode
  className?: string
  stagger?: number
}

export function RevealGroup({ children, className, stagger = 0.12 }: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  )
}
