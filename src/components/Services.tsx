"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Globe, ShoppingCart, Settings, Rocket, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Desarrollo Web",
    description:
      "Creamos sitios web modernos y ultrarrápidos que convierten visitantes en clientes. Diseño responsive, SEO optimizado y experiencia de usuario impecable.",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "E-commerce",
    description:
      "Tiendas online completas con carrito de compras, pasarela de pago, gestión de inventario y panel administrativo listas para vender.",
    icon: ShoppingCart,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Sistemas de Gestión",
    description:
      "Automatizamos procesos empresariales con sistemas a medida: CRMs, paneles de control, facturación y reportes en tiempo real.",
    icon: Settings,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Desarrollo a Medida",
    description:
      "Analizamos tu necesidad y construimos la solución perfecta con la tecnología más adecuada para tu proyecto o negocio.",
    icon: Rocket,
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

export default function Services() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]">
            Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-4 mb-4 tracking-tight">
            Todo lo que necesitas para crecer
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Soluciones completas de desarrollo web diseñadas para impulsar tu
            presencia digital y optimizar tus procesos.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-100 hover:border-transparent hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-br from-blue-500/20 to-purple-500/20 [mask-image:linear-gradient(white,white)] [mask-composite:exclude] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" style={{ WebkitMaskComposite: "destination-out" }} />
                <div
                  className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">
                  {service.description}
                </p>
                <div className="flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Saber más
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-14"
        >
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors border border-gray-200 hover:border-blue-200 px-5 py-2.5 rounded-full"
          >
            Ver todos los servicios
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
