import React from 'react';
import { Search } from "lucide-react";

export default function SeoPreview({ title, description, url = "www.tuweb.com" }) {
  if (!title && !description) return null;

  return (
    <div className="glass-3d p-4 border border-white/5 space-y-3 font-sans">
        <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
            <Search className="w-3 h-3" /> Previsualización Google
        </h4>
        <div className="bg-[#1f1f2e] p-4 rounded-xl font-arial max-w-xl">
            <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs text-white font-bold">W</div>
                <div className="flex flex-col">
                    <span className="text-xs text-[#dadce0] leading-tight">Tu Sitio Web</span>
                    <span className="text-[10px] text-[#bdc1c6] leading-tight">https://{url} › articulo</span>
                </div>
            </div>
            <h3 className="text-[#8ab4f8] text-lg hover:underline cursor-pointer truncate font-medium">
                {title || "Título del Artículo SEO..."}
            </h3>
            <p className="text-[#bdc1c6] text-sm mt-1 line-clamp-2">
                {description || "Aquí aparecerá la meta descripción generada para tu artículo, optimizada para atraer clics y mejorar tu posicionamiento..."}
            </p>
        </div>
    </div>
  );
}