import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Teclado Mecânico RGB Pro",
    price: "R$ 459,90",
    originalPrice: "R$ 599,90",
    rating: 4.8,
    reviews: 234,
    image: "/mechanical-rgb-keyboard-black.jpg",
    badge: "Mais Vendido",
  },
  {
    id: 2,
    name: "Mouse Gamer Precision X",
    price: "R$ 249,90",
    originalPrice: "R$ 329,90",
    rating: 4.9,
    reviews: 456,
    image: "/gaming-mouse-with-rgb-lighting.jpg",
    badge: "Oferta",
  },
  {
    id: 3,
    name: "Headset Surround 7.1",
    price: "R$ 389,90",
    originalPrice: null,
    rating: 4.7,
    reviews: 189,
    image: "/gaming-headset-with-microphone.jpg",
    badge: null,
  },
  {
    id: 4,
    name: "Webcam Full HD Pro",
    price: "R$ 299,90",
    originalPrice: "R$ 399,90",
    rating: 4.6,
    reviews: 123,
    image: "/webcam-full-hd-professional.jpg",
    badge: "Novo",
  },
  {
    id: 5,
    name: "Mousepad Extended RGB",
    price: "R$ 129,90",
    originalPrice: null,
    rating: 4.8,
    reviews: 567,
    image: "/extended-rgb-mousepad-gaming.jpg",
    badge: null,
  },
  {
    id: 6,
    name: "Controle Wireless Elite",
    price: "R$ 349,90",
    originalPrice: "R$ 449,90",
    rating: 4.9,
    reviews: 345,
    image: "/wireless-gaming-controller-black.jpg",
    badge: "Destaque",
  },
]

export function Products() {
  return (
    <section id="produtos" className="bg-secondary/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-sans text-3xl font-bold text-foreground text-balance md:text-4xl">
            Produtos em Destaque
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">Os periféricos mais populares e bem avaliados</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden transition-all hover:shadow-xl">
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  {product.badge && <Badge className="absolute left-4 top-4 z-10">{product.badge}</Badge>}
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <h3 className="mb-2 font-semibold text-foreground text-balance">{product.name}</h3>

                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-foreground">{product.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">({product.reviews} avaliações)</span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button className="w-full group/btn">
                  <ShoppingCart className="mr-2 h-4 w-4 transition-transform group-hover/btn:scale-110" />
                  Adicionar ao Carrinho
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline">
            Ver Todos os Produtos
          </Button>
        </div>
      </div>
    </section>
  )
}
