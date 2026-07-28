"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-28">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.008)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[128px] animate-floating" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[128px] animate-floating" style={{ animationDuration: '8s', animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-normal tracking-wide mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            Agencia de desarrollo de software
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] mb-8 tracking-tighter"
        >
          <span className="font-semibold text-white/70">
            Construimos soluciones digitales{" "}
          </span>
          <span className="font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-text-gradient">
            que hacen crecer tu negocio
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Convertimos tus ideas en productos digitales modernos, escalables y
          diseñados para impulsar tu negocio al siguiente nivel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link
            href="/contacto"
            className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:scale-[1.02]"
          >
            Solicitar presupuesto
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/proyectos"
            className="group inline-flex items-center gap-2 border border-white/10 bg-white/5 text-white/70 px-8 py-3.5 rounded-full text-base font-medium hover:text-white hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <Play className="w-4 h-4" />
            Ver proyectos
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-gray-600">
          <span className="text-[10px] font-medium tracking-[0.15em] uppercase">Scroll</span>
          <div className="w-4 h-7 rounded-full border border-gray-600/30 flex justify-center pt-2">
            <div className="w-1 h-1.5 rounded-full bg-gray-500 animate-bounce" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
