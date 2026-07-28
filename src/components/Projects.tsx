"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "CodigoPy POS",
    image: "/CodigoPy POS.png",
    category: "Sistema de Gestión",
    description:
      "Sistema de punto de venta e inventario diseñado para automatizar operaciones comerciales en negocios reales, con control de caja, ventas y reportes en tiempo real. Optimiza la gestión diaria de ventas e inventario, reduciendo errores manuales y mejorando el control financiero del negocio.",
    tech: ["TypeScript", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    gradient: "from-violet-600 to-indigo-500",
    link: "https://codigo-py-frontend.onrender.com/#/login",
  },
  {
    title: "PuraTech",
    image: "/PuraTechNuevo.png",
    category: "E-commerce",
    description:
      "Plataforma de comercio electrónico para productos tecnológicos con catálogo dinámico, gestión de pedidos y panel administrativo completo. Permite a negocios vender productos online con un sistema completo de gestión desde catálogo hasta administración de pedidos.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    gradient: "from-blue-600 to-cyan-500",
    link: "https://puratech-store.vercel.app/",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Projects() {
  return (
    <section className="py-28 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]">
            Proyectos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-4 mb-4 tracking-tight">
            Trabajo reciente
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Conoce algunos de los proyectos que hemos desarrollado para nuestros
            clientes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 max-w-5xl mx-auto gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-50 flex items-center justify-center p-6 border-b border-gray-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 ease-out drop-shadow-sm"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.link ? (
                    <Link href={project.link} target="_blank" rel="noopener noreferrer">
                      <motion.div 
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center backdrop-blur-sm shadow-md hover:shadow-lg hover:text-blue-600 text-gray-700 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.div>
                    </Link>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center backdrop-blur-sm shadow-sm">
                      <ExternalLink className="w-4 h-4 text-gray-700" />
                    </div>
                  )}
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-base font-semibold text-gray-900 mt-1 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-medium border border-blue-100/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-14"
        >
          <Link
            href="/proyectos"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors border border-gray-200 hover:border-blue-200 px-5 py-2.5 rounded-full"
          >
            Ver todos los proyectos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
