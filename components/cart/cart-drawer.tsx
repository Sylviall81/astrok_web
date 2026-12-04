"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { CartItem } from "./cart-item"
import { useCart } from "@/context/cart-context"
import { useNotification } from "@/context/notification-context"
import { useEffect, useRef, useState } from "react"
import { CondicionesCompletas, TextoMinimo } from "@/components/curso/texto-condiciones"
import {
  requiereInicioAnticipado,
  SLUG_CATEGORIA_CURSOS,
  TEXTO_CASILLAS,
  TEXTO_PEDIDO_CON_OBLIGACION,
  TEXTO_PROTECCION_DATOS,
} from "@/lib/condiciones-curso"

export function CartDrawer() {
  const { cartItems, updateQuantity, removeItem, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart()
  const [isLoading, setIsLoading] = useState(false)
  const cajaRef = useRef<HTMLDivElement>(null)
  const [leidas, setLeidas] = useState(false)
  const [aceptaCondiciones, setAceptaCondiciones] = useState(false)
  const [aceptaInicio, setAceptaInicio] = useState(false)
  const [aceptaGrabacion, setAceptaGrabacion] = useState(false)
  const hayCurso = cartItems.some((item) => item.product.categories?.some((c) => c.slug === SLUG_CATEGORIA_CURSOS))
  const comprobarScroll = () => {
    const el = cajaRef.current
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 8) setLeidas(true)
  }
  useEffect(() => {
    if (hayCurso && isCartOpen) setTimeout(comprobarScroll, 50)
  }, [hayCurso, isCartOpen])
  const pideInicio = hayCurso && requiereInicioAnticipado()
  const faltanCasillas = hayCurso && !(aceptaCondiciones && aceptaGrabacion && (!pideInicio || aceptaInicio))
  const { showNotification } = useNotification()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(price)
  }

  const handleCheckout = async () => {
    if (cartItems.length === 0) return
    if (faltanCasillas) {
      showNotification("error", "Faltan casillas", "Marca las casillas de aceptación para continuar.")
      return
    }
    setIsLoading(true)

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Solo qué y cuánto: nombre, precio e imagen los pone el servidor desde WooCommerce
          items: cartItems.map((item) => ({
            id: item.product.id,
            variationId: item.variationId ?? null,
            quantity: item.quantity,
          })),
          consent: hayCurso ? { condiciones: aceptaCondiciones, inicioAnticipado: aceptaInicio, grabacion: aceptaGrabacion } : undefined,
        }),
      })

      const data = await response.json().catch(() => ({}))

      // 400 = el carrito no es válido (producto retirado, falta opción, cantidad...):
      // se muestra el motivo que da el servidor.
      if (response.status === 400 && data.error) {
        showNotification("error", "Revisa tu carrito", data.error)
        return
      }
      if (!response.ok) throw new Error("Error en la respuesta del servidor")

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error("No se recibió URL de checkout")
      }
    } catch (error: any) {
      console.error("Error creating checkout session:", error)
      showNotification("error", "Error", "No se pudo procesar el pago. Inténtalo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
              {totalItems}
            </span>
          )}
          <span className="sr-only">Abrir carrito</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-lg bg-white/70 dark:bg-slate-900/80 backdrop-blur-md border-l border-white/20 shadow-2xl">
        <SheetHeader className="space-y-2.5 pr-6">
          <SheetTitle className="text-2xl">Tu carrito</SheetTitle>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center space-y-4">
            <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            <div className="text-center">
              <h3 className="text-lg font-medium">Tu carrito está vacío</h3>
              <p className="text-sm text-muted-foreground">Añade algunos productos para comenzar</p>
            </div>
            <Button onClick={() => setIsCartOpen(false)}>Continuar comprando</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-6">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>
            <div className="space-y-4 border-t pt-6">
              <div className="flex items-center justify-between">
                <span className="text-base font-medium">Total</span>
                <span className="text-xl font-semibold">{formatPrice(totalPrice)}</span>
              </div>
              {hayCurso && (
                <div className="space-y-3 text-left">
                  <p className="text-sm font-semibold">Condiciones del curso</p>
                  <div ref={cajaRef} onScroll={comprobarScroll} tabIndex={0} className="max-h-56 overflow-y-auto rounded-md border bg-white/60 p-3">
                    <CondicionesCompletas />
                  </div>
                  {!leidas && <p className="text-xs text-muted-foreground">Desplázate hasta el final de las condiciones para poder aceptarlas.</p>}
                  <label className={`flex items-start gap-2 text-xs leading-snug ${leidas ? "cursor-pointer" : "opacity-50"}`}>
                    <input type="checkbox" disabled={!leidas} checked={aceptaCondiciones} onChange={(e) => setAceptaCondiciones(e.target.checked)} className="w-4 h-4 mt-0.5 shrink-0 cursor-pointer accent-primary" />
                    <span><TextoMinimo texto={TEXTO_CASILLAS.condiciones} /></span>
                  </label>
                  {pideInicio && (
                    <label className={`flex items-start gap-2 text-xs leading-snug ${leidas ? "cursor-pointer" : "opacity-50"}`}>
                      <input type="checkbox" disabled={!leidas} checked={aceptaInicio} onChange={(e) => setAceptaInicio(e.target.checked)} className="w-4 h-4 mt-0.5 shrink-0 cursor-pointer accent-primary" />
                      <span>{TEXTO_CASILLAS.inicioAnticipado}</span>
                    </label>
                  )}
                  <label className={`flex items-start gap-2 text-xs leading-snug ${leidas ? "cursor-pointer" : "opacity-50"}`}>
                    <input type="checkbox" disabled={!leidas} checked={aceptaGrabacion} onChange={(e) => setAceptaGrabacion(e.target.checked)} className="w-4 h-4 mt-0.5 shrink-0 cursor-pointer accent-primary" />
                    <span>{TEXTO_CASILLAS.grabacion}</span>
                  </label>
                  <p className="text-xs text-muted-foreground"><TextoMinimo texto={TEXTO_PROTECCION_DATOS} /></p>
                </div>
              )}
              <Button
                className="w-full bg-primary hover:bg-primary/90"
                onClick={handleCheckout}
                disabled={isLoading || faltanCasillas}
              >
                {isLoading ? "Procesando..." : hayCurso ? "Pagar" : "Finalizar compra"}
              </Button>
              {hayCurso && <p className="text-xs text-center text-muted-foreground">{TEXTO_PEDIDO_CON_OBLIGACION}</p>}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}