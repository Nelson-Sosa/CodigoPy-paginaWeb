"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Zap,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import ContactForm from "./ContactForm";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ns5389188@gmail.com",
    href: "mailto:ns5389188@gmail.com",
  },
  {
    icon: Phone,
    label: "Teléfono / WhatsApp",
    value: "+595 986 735 234",
    href: "https://wa.me/595986735234",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Encarnacion, Paraguay",
  },
];

export default function ContactoPage() {
  return (
    <>
      <section className="relative pt-36 pb-24 overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute bottom-0 -right-32 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[128px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-[0.2em]">
              Contacto
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Hablemos de tu proyecto
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Estoy listo para escuchar tu idea. Contáctame y te responderé a la
              brevedad.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]">
                Formulario
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-2 tracking-tight">
                Envíame un mensaje
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Completa el formulario y te contactaré en menos de 24 horas
                para coordinar una reunión sin compromiso.
              </p>
              <ContactForm />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]">
                Información
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-8 tracking-tight">
                Datos de contacto
              </h2>

              <div className="space-y-6">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="pt-1">
                        <p className="text-sm text-gray-500">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={
                              item.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-gray-900 font-medium">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shrink-0 shadow-sm">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 mb-1">
                      Respuesta rápida
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Por consultas urgentes, escríbeme directamente a{" "}
                      <a
                        href="https://wa.me/595986735234"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 font-medium hover:underline inline-flex items-center gap-1"
                      >
                        WhatsApp
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>{" "}
                      y te responderé en el menor tiempo posible.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="https://wa.me/595986735234"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/25 hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Escribir por WhatsApp
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
