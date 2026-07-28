"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code2, Sparkles, Users, Zap } from "lucide-react";

const services = [
  {
    title: "Desarrollo Web",
    description:
      "Creamos sitios web modernos, rápidos y optimizados para convertir visitantes en clientes. Diseño responsive, rendimiento excepcional y UX impecable.",
    features: [
      "Diseño UI/UX moderno",
      "Optimización SEO",
      "Rendimiento ultrarrápido",
      "Panel de administración",
    ],
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "E-commerce",
    description:
      "Tiendas online completas listas para vender. Integración de pasarelas de pago, gestión de inventario, carrito y panel administrativo.",
    features: [
      "Catálogo de productos",
      "Carrito de compras",
      "Pasarela de pago",
      "Panel administrativo",
    ],
    icon: Sparkles,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Sistemas de Gestión",
    description:
      "Automatizamos procesos empresariales con sistemas a medida. CRMs, paneles de control, facturación electrónica y reportes en tiempo real.",
    features: [
      "Panel de control en tiempo real",
      "Reportes y estadísticas",
      "Gestión de usuarios",
      "Facturación electrónica",
    ],
    icon: Users,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Desarrollo a Medida",
    description:
      "¿Tienes una idea o necesidad específica? Analizamos tu proyecto y construimos la solución perfecta con la tecnología más adecuada.",
    features: [
      "Análisis de requerimientos",
      "Arquitectura escalable",
      "Tecnología moderna",
      "Soporte y mantenimiento",
    ],
    icon: Zap,
    gradient: "from-orange-500 to-red-500",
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

export default function ServiciosPage() {
  return (
    <>
      <section className="relative pt-36 pb-24 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-0 -right-32 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[128px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-[0.2em]">
              Servicios
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Todo lo que necesitas para crecer
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Ofrecemos soluciones completas de desarrollo web para impulsar tu
              presencia digital y optimizar tus procesos.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-8"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={cardVariants}
                  className="group p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-sm`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-gray-500 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              ¿Listo para empezar tu proyecto?
            </h2>
            <p className="text-lg text-gray-500 mb-8">
              Contáctanos hoy y recibe una cotización personalizada sin
              compromiso.
            </p>
            <Link
              href="/contacto"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-full text-base font-medium transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-[1.02]"
            >
              Solicitar presupuesto
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
