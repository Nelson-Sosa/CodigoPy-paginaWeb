"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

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
    transition: { staggerChildren: 0.08 },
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

export default function ProyectosPage() {
  return (
    <>
      <section className="relative pt-36 pb-24 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-0 -right-32 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[128px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-[0.2em]">
              Portafolio
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Proyectos
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Conoce algunos de los proyectos que hemos desarrollado. Cada uno
              representa un desafío único y una solución a medida.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.link ? (
                      <Link href={project.link} target="_blank" rel="noopener noreferrer">
                        <div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center backdrop-blur-sm shadow-sm hover:bg-white transition-colors cursor-pointer">
                          <ExternalLink className="w-4 h-4 text-gray-700" />
                        </div>
                      </Link>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center backdrop-blur-sm shadow-sm">
                        <ExternalLink className="w-4 h-4 text-gray-700" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900 mt-1 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
