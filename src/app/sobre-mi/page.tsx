"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Globe,
  Layers,
  Zap,
  ExternalLink,
} from "lucide-react";

const techStack = [
  { name: "MongoDB", icon: Database },
  { name: "Express", icon: Server },
  { name: "React", icon: Globe },
  { name: "Node.js", icon: Server },
  { name: "TypeScript", icon: Code2 },
  { name: "Next.js", icon: Layers },
  { name: "Tailwind CSS", icon: Zap },
  { name: "PostgreSQL", icon: Database },
  { name: "Firebase", icon: Server },
  { name: "Git", icon: Code2 },
  { name: "Docker", icon: Layers },
  { name: "Python", icon: Code2 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function SobreMiPage() {
  return (
    <>
      <section className="relative pt-36 pb-24 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[128px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-[0.2em]">
              Equipo
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Sobre nosotros
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Conoce al equipo de CodigoPy y la visión detrás del proyecto.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-2"
            >
              <div className="relative w-64 h-64 md:w-72 md:h-72 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl rotate-6 opacity-30" />
                <div className="relative w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl">
                  <span className="text-7xl font-bold text-white/90">CP</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-3"
            >
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]">
                Full Stack Development Team
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-1 tracking-tight">
                Equipo de CodigoPy
              </h2>
              <p className="text-lg text-gray-500 mb-6">
                Construyendo el futuro digital, un proyecto a la vez.
              </p>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Somos un equipo de desarrolladores Full Stack en CodigoPy.
                  Especializados en el stack MERN, transformamos ideas en productos
                  digitales modernos, escalables y de alto rendimiento.
                </p>
                <p>
                  Nuestra misión es ayudar a emprendedores y empresas a dar el salto
                  digital con soluciones que generen impacto real en sus negocios.
                </p>
                <p>
                  Cada proyecto es una oportunidad para crear algo
                  extraordinario. Trabajamos junto a nuestros clientes para
                  entender sus necesidades y ofrecer soluciones que superen sus
                  expectativas.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-gray-100">
                {[
                  { value: "+30", label: "Proyectos" },
                  { value: "+15", label: "Clientes" },
                  { value: "3+", label: "Años" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]">
              Stack
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-4 mb-4 tracking-tight">
              Tecnologías que domino
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Herramientas modernas que utilizo para construir soluciones
              robustas y escalables.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4"
          >
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  variants={itemVariants}
                  className="group bg-white rounded-2xl p-5 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Icon className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-700">
                    {tech.name}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              ¿Tienes un proyecto en mente?
            </h2>
            <p className="text-lg text-gray-500 mb-8">
              Hablemos y convirtamos tu idea en realidad.
            </p>
            <a
              href="https://wa.me/595986735234"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-[1.02]"
            >
              Hablemos por WhatsApp
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
