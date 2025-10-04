import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="inline-block rounded-full bg-primary-foreground/10 px-4 py-1.5">
              <span className="text-sm font-medium text-primary-foreground">Novidade: Teclados Mecânicos</span>
            </div>

            <h1 className="font-sans text-4xl font-bold leading-tight text-primary-foreground text-balance md:text-5xl lg:text-6xl">
              Eleve sua experiência digital
            </h1>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-pretty md:text-xl">
              Descubra os melhores periféricos para computador. Teclados mecânicos, mouses de alta precisão, headsets
              imersivos e muito mais.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" className="group">
                Ver Produtos
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              >
                Ofertas Especiais
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-2xl bg-primary-foreground/10">
              <img src="/modern-gaming-keyboard-with-rgb-lighting-on-desk.jpg" alt="Teclado mecânico RGB" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
