"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { motion } from "framer-motion"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function About() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      <Navigation />
      <div className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">About Aurora</h1>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Aurora is a results-driven digital marketing agency dedicated to transforming brands through data,
                design, and strategic demand generation. We believe that great marketing is the intersection of creative
                excellence and measurable impact.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-3xl font-bold">Our Mission</h2>
              <p className="text-foreground/70 leading-relaxed">
                To empower businesses with innovative digital strategies that drive sustainable growth, build authentic
                brand connections, and deliver exceptional ROI.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-3xl font-bold">Our Values</h2>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Excellence:</strong> We pursue perfection in every project
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Transparency:</strong> Clear communication and honest partnerships
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Innovation:</strong> Cutting-edge strategies and creative solutions
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">•</span>
                  <span>
                    <strong>Results:</strong> Measurable impact and data-driven decisions
                  </span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
