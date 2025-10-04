import Link from "next/link"
import { ShoppingCart, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
              <span className="font-mono text-lg font-bold text-primary-foreground">P</span>
            </div>
            <span className="font-sans text-xl font-semibold text-foreground">PeriphHub</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#produtos" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
              Produtos
            </Link>
            <Link
              href="#categorias"
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Categorias
            </Link>
            <Link href="#ofertas" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
              Ofertas
            </Link>
            <Link href="#contato" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
              Contato
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden w-64 lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input type="search" placeholder="Buscar produtos..." className="pl-10" />
            </div>
          </div>

          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              0
            </span>
            <span className="sr-only">Carrinho de compras</span>
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
