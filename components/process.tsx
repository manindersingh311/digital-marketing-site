"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We dive deep into understanding your business, market, and goals.",
  },
  {
    number: "02",
    title: "Planning & Design",
    description: "Crafting detailed strategies and stunning designs tailored to your vision.",
  },
  {
    number: "03",
    title: "Development & Launch",
    description: "Building high-performance solutions and launching them to the world.",
  },
  {
    number: "04",
    title: "Growth & Optimization",
    description: "Continuously optimizing and scaling your results through data insights.",
  },
]

export default function Process() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const stepVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section id="process" className="py-20 px-6 relative bg-card/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">How We Work</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">A proven process for success</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {steps.map((step, i) => (
            <motion.div key={i} variants={stepVariants} className="flex gap-8 items-start relative">
              {i !== steps.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-12 bg-gradient-to-b from-accent/50 to-transparent" />
              )}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-accent text-background flex items-center justify-center font-bold text-sm relative z-10">
                  {step.number}
                </div>
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-foreground/60">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
