"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      href="https://wa.me/595986735234"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center bg-white rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.2)] border border-gray-100 transition-all duration-300 group cursor-pointer"
      aria-label="WhatsApp"
    >
      <div className="relative flex items-center justify-center w-[60px] h-[60px] shrink-0">
        <Image 
          src="/whatsapp.png" 
          alt="WhatsApp Logo" 
          width={32} 
          height={32} 
          className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-300" 
        />
        <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 border-2 border-white rounded-full animate-pulse" />
      </div>
      
      <div className="flex flex-col justify-center max-w-0 opacity-0 group-hover:max-w-[160px] group-hover:opacity-100 group-hover:pr-6 transition-all duration-500 ease-in-out whitespace-nowrap overflow-hidden">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Estamos en línea</span>
        <span className="text-sm font-semibold text-gray-800">Chatea con nosotros</span>
      </div>
    </motion.a>
  );
}
