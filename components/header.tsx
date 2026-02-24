"use client";

import Link from "next/link";
import { ShoppingCart, MapPin, ChevronDown } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { SearchBar } from "@/components/search-bar";

const categories = [
  "Veiculos",
  "Supermercado",
  "Tecnologia",
  "Casa e Decoracao",
  "Esportes",
  "Ferramentas",
  "Moda",
  "Brinquedos",
  "Saude",
];

export function Header() {
  const { totalItems } = useCart();

  return (
    <header>
      {/* Top bar */}
      <div className="bg-ml-yellow">
        <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-1 text-xs text-ml-text">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>Informe seu CEP</span>
            <ChevronDown className="h-3 w-3" />
          </div>
          <nav className="ml-auto flex items-center gap-4">
            <Link href="/" className="hover:underline">Categorias</Link>
            <Link href="/" className="hover:underline">Ofertas do dia</Link>
            <Link href="/" className="hover:underline">Historico</Link>
            <Link href="/" className="hover:underline">Supermercado</Link>
            <Link href="/" className="hover:underline">Moda</Link>
            <Link href="/" className="hover:underline">Vender</Link>
            <Link href="/" className="hover:underline">Ajuda</Link>
          </nav>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-ml-yellow pb-2">
        <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-4 py-2">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <div className="flex items-baseline gap-0.5">
              <span className="text-2xl font-bold text-ml-blue">Mercado</span>
              <span className="text-2xl font-light text-ml-blue">Livre</span>
            </div>
          </Link>

          {/* Search */}
          <SearchBar />

          {/* User actions */}
          <div className="hidden shrink-0 items-center gap-6 text-sm text-ml-text lg:flex">
            <div className="flex flex-col">
              <span className="text-xs text-ml-text-light">Bem-vindo!</span>
              <div className="flex items-center gap-2">
                <Link href="/" className="font-medium hover:underline">
                  Entre
                </Link>
                <span className="text-ml-text-light">ou</span>
                <Link href="/" className="font-medium hover:underline">
                  cadastre-se
                </Link>
              </div>
            </div>

            <Link href="/" className="hover:underline">
              Minhas compras
            </Link>

            <Link href="/carrinho" className="relative">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ml-red text-xs font-bold text-ml-card">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Categories bar */}
      <div className="border-b border-ml-border bg-ml-card">
        <div className="mx-auto flex max-w-[1200px] items-center gap-6 overflow-x-auto px-4 py-2 text-sm text-ml-text">
          {categories.map((cat) => (
            <Link
              key={cat}
              href="/"
              className="shrink-0 hover:text-ml-blue"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
