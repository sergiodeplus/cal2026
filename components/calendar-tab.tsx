"use client"

import { useState } from "react"
import { FileText, ZoomIn, ZoomOut, X } from "lucide-react"
import Image from "next/image"

export function CalendarTab() {
  const [showModal, setShowModal] = useState(false)
  const [zoom, setZoom] = useState(1)

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="bg-surface rounded-3xl p-5 shadow-sm border border-primary/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-accent">Documento Oficial</h2>
            <p className="text-xs text-muted-foreground">Calendário Escolar 2026 digitalizado</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Documento da Secretaria Municipal de Educação de Salinas da Margarida com todas as informações do ano letivo
          de 2026.
        </p>
      </div>

      <button
        onClick={() => setShowModal(true)}
        className="w-full bg-surface rounded-3xl overflow-hidden shadow-sm border border-primary/5 group active:scale-[0.99] transition-transform"
      >
        <div className="relative aspect-[3/4] bg-gray-50">
          <Image
            src="/images/calendario.jpg"
            alt="Calendário Escolar 2026"
            fill
            className="object-contain group-hover:scale-[1.02] transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
            <p className="text-white font-bold text-sm">Toque para ampliar</p>
            <p className="text-white/70 text-xs">Use gestos para navegar</p>
          </div>
        </div>
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 safe-top">
            <div className="flex gap-2">
              <button
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
              >
                <ZoomOut className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
              >
                <ZoomIn className="w-5 h-5 text-white" />
              </button>
            </div>
            <button
              onClick={() => {
                setShowModal(false)
                setZoom(1)
              }}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:bg-white/20"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-auto flex items-center justify-center p-4">
            <Image
              src="/images/calendario.jpg"
              alt="Calendário Escolar 2026"
              width={800}
              height={1200}
              className="max-w-none transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
            />
          </div>

          <div className="p-4 text-center safe-bottom">
            <p className="text-white/50 text-xs">Use dois dedos para ampliar</p>
          </div>
        </div>
      )}
    </div>
  )
}
