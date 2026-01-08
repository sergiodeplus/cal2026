"use client"

import { useState, useEffect } from "react"
import { HelpCircle, GraduationCap, X } from "lucide-react"
import { createPortal } from "react-dom"

export function Header() {
  const [today, setToday] = useState<Date | null>(null)
  const [showHelp, setShowHelp] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setToday(new Date())
    setMounted(true)
  }, [])

  const formatDay = (date: Date) => date.getDate()
  const formatMonth = (date: Date) =>
    date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "").toUpperCase()

  const helpModal =
    showHelp &&
    mounted &&
    createPortal(
      <div
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 animate-fade-in-up"
        style={{ zIndex: 9999 }}
        onClick={() => setShowHelp(false)}
      >
        <div
          className="bg-surface rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-lg font-bold text-accent">Como usar</h2>
            </div>
            <button
              onClick={() => setShowHelp(false)}
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              aria-label="Fechar"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              <strong className="text-accent">Visao Geral:</strong> Acompanhe o progresso da unidade atual e proximos
              eventos.
            </p>
            <p>
              <strong className="text-accent">Planejador:</strong> Calcule suas aulas descontando feriados
              automaticamente.
            </p>
            <p>
              <strong className="text-accent">Calendario:</strong> Consulte o documento oficial digitalizado.
            </p>
          </div>
          <button
            onClick={() => setShowHelp(false)}
            className="w-full mt-5 py-3 bg-primary text-white rounded-xl font-semibold active:scale-[0.98] transition-transform"
          >
            Entendi
          </button>
        </div>
      </div>,
      document.body,
    )

  return (
    <>
      <header className="pt-4 animate-fade-in-up">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-accent">Calendario 2026</h1>
              <p className="text-xs text-muted-foreground font-medium">Salinas da Margarida</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowHelp(true)}
              className="w-9 h-9 rounded-xl bg-surface border border-primary/10 flex items-center justify-center hover:bg-primary/5 active:scale-95 transition-all"
              aria-label="Ajuda"
            >
              <HelpCircle className="w-4 h-4 text-primary" />
            </button>

            {today && (
              <div className="bg-surface border border-primary/10 rounded-xl px-3 py-2 text-center min-w-[56px] shadow-sm">
                <span className="block text-lg font-bold text-primary leading-none">{formatDay(today)}</span>
                <span className="block text-[10px] font-semibold text-muted-foreground mt-0.5">
                  {formatMonth(today)}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {helpModal}
    </>
  )
}
