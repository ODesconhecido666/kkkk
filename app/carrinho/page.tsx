"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/data";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-4 py-20">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-ml-border/30">
          <ShoppingCart className="h-10 w-10 text-ml-text-light" />
        </div>
        <h1 className="text-xl font-semibold text-ml-text">
          Seu carrinho esta vazio
        </h1>
        <p className="text-center text-sm text-ml-text-light">
          Descubra os melhores produtos e as melhores ofertas ao melhor preco!
        </p>
        <Link
          href="/"
          className="rounded-sm bg-ml-blue px-8 py-3 font-bold text-ml-card transition-colors hover:bg-ml-blue-dark"
        >
          Descobrir produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      <h1 className="mb-6 text-xl font-semibold text-ml-text">
        Carrinho de compras ({items.length}{" "}
        {items.length === 1 ? "produto" : "produtos"})
      </h1>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Items */}
        <div className="flex flex-1 flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-md bg-ml-card p-4 shadow-sm"
            >
              <Link href={`/produto/${item.id}`} className="shrink-0">
                <div className="relative h-24 w-24 overflow-hidden rounded-sm">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                    sizes="96px"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col gap-2">
                <Link
                  href={`/produto/${item.id}`}
                  className="text-sm font-medium text-ml-text hover:text-ml-blue"
                >
                  {item.name}
                </Link>

                <span className="text-lg font-light text-ml-text">
                  {formatPrice(item.price)}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-ml-border text-ml-text-light transition-colors hover:bg-ml-border/30"
                    aria-label="Diminuir quantidade"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2ch] text-center text-sm font-medium text-ml-text">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-ml-border text-ml-blue transition-colors hover:bg-ml-blue/5"
                    aria-label="Aumentar quantidade"
                  >
                    <Plus className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-auto flex items-center gap-1 text-sm text-ml-blue hover:underline"
                    aria-label="Remover produto"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remover
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="self-start text-sm text-ml-blue hover:underline"
          >
            Limpar carrinho
          </button>
        </div>

        {/* Summary */}
        <div className="w-full lg:w-[340px]">
          <div className="sticky top-4 rounded-md bg-ml-card p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-ml-text">
              Resumo da compra
            </h2>

            <div className="flex flex-col gap-3 border-b border-ml-border pb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ml-text-light">
                  Produtos ({items.reduce((a, i) => a + i.quantity, 0)})
                </span>
                <span className="text-ml-text">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ml-text-light">Frete</span>
                <span className="font-bold text-ml-green">Gratis</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="font-semibold text-ml-text">Total</span>
              <span className="text-xl font-semibold text-ml-text">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <button className="w-full rounded-sm bg-ml-blue py-3 text-center font-bold text-ml-card transition-colors hover:bg-ml-blue-dark">
              Continuar compra
            </button>

            <Link
              href="/"
              className="mt-3 block text-center text-sm text-ml-blue hover:underline"
            >
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
