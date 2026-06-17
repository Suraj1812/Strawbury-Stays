"use client";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Home } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient + overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-rose-900/80 to-gray-900">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-30 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-rose-600/20 text-rose-300 text-sm font-medium mb-6">
            Trusted by teams across Manchester
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6"
        >
          Serviced homes for
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-200">
            teams on the move
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-lg text-gray-300 max-w-2xl mx-auto mb-10"
        >
          Fully furnished, ready‑to‑live‑in homes for corporate guests and
          long‑stay professionals. No hotel hassle. Just real homes with real
          service.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a href="#properties">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 group">
              <Home className="mr-2 h-5 w-5" /> Browse properties
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
          <a href="#contact">
            <Button
              size="lg"
              variant="outline"
              className="border-rose-400 text-rose-100 hover:bg-rose-600/20 hover:border-rose-300"
            >
              <Building2 className="mr-2 h-5 w-5" /> Partner with us
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}