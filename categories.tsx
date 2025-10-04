import { Card, CardContent } from "@/components/ui/card"
import { Keyboard, Mouse, Headphones, Webcam, MonitorSpeaker, Gamepad2 } from "lucide-react"

const categories = [
  {
    name: "Teclados",
    icon: Keyboard,
    count: "120+ produtos",
  },
  {
    name: "Mouses",
    icon: Mouse,
    count: "85+ produtos",
  },
  {
    name: "Headsets",
    icon: Headphones,
    count: "65+ produtos",
  },
  {
    name: "Webcams",
    icon: Webcam,
    count: "40+ produtos",
  },
  {
    name: "Caixas de Som",
    icon: MonitorSpeaker,
    count: "55+ produtos",
  },
  {
    name: "Controles",
    icon: Gamepad2,
    count: "30+ produtos",
  },
]

export function Categories() {
  return (
    <section id="categorias" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-sans text-3xl font-bold text-foreground text-balance md:text-4xl">
            Explore por Categoria
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Encontre exatamente o que você precisa para seu setup
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary/50"
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:bg-primary">
                  <category.icon className="h-7 w-7 text-foreground transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
