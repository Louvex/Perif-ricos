import { Truck, Shield, CreditCard, Headphones } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Frete Grátis",
    description: "Em compras acima de R$ 299",
  },
  {
    icon: Shield,
    title: "Garantia Estendida",
    description: "12 meses de garantia em todos os produtos",
  },
  {
    icon: CreditCard,
    title: "Pagamento Seguro",
    description: "Parcele em até 12x sem juros",
  },
  {
    icon: Headphones,
    title: "Suporte 24/7",
    description: "Atendimento sempre disponível",
  },
]

export function Features() {
  return (
    <section className="border-y border-border bg-card py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-card-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
