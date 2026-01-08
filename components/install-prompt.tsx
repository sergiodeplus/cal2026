"use client"

import { useState, useEffect } from "react"
import { Download, X, Share } from "lucide-react"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches
    setIsStandalone(standalone)

    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
    setIsIOS(iOS)

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setTimeout(() => setShowPrompt(true), 3000)
    }

    window.addEventListener("beforeinstallprompt", handler)

    if (iOS && !standalone) {
      setTimeout(() => setShowPrompt(true), 5000)
    }

    return () => window.removeEventListener("beforeinstallprompt", handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    await deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setDeferredPrompt(null)
    }
    setShowPrompt(false)
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    sessionStorage.setItem("installDismissed", "true")
  }

  if (isStandalone || !showPrompt) return null
  if (typeof window !== "undefined" && sessionStorage.getItem("installDismissed")) return null

  return (
    <div className="fixed bottom-24 left-0 right-0 z-50 px-4 animate-fade-in-up">
      <div className="max-w-lg mx-auto">
        <div className="bg-surface rounded-2xl p-4 shadow-xl border border-primary/10">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
              {isIOS ? <Share className="w-6 h-6 text-white" /> : <Download className="w-6 h-6 text-white" />}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-accent text-sm">Instalar App</h3>
              {isIOS ? (
                <p className="text-xs text-muted-foreground mt-0.5">
                  Toque em <Share className="w-3 h-3 inline" /> e depois em &quot;Adicionar à Tela de Início&quot;
                </p>
              ) : (
                <p className="text-xs text-muted-foreground mt-0.5">Acesse offline como um app nativo</p>
              )}
            </div>
            <button
              onClick={handleDismiss}
              className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center flex-shrink-0"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {!isIOS && deferredPrompt && (
            <button
              onClick={handleInstall}
              className="w-full mt-3 py-2.5 bg-primary text-white rounded-xl font-semibold text-sm active:scale-[0.98] transition-transform"
            >
              Instalar Agora
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
