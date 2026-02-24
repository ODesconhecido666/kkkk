"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ShieldCheck, Truck, CreditCard, ArrowLeft } from "lucide-react";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();

  function handleAddToCart() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  }

  function handleBuyNow() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    router.push("/carrinho");
  }

  return (
    <div>
      {/* Breadcrumb */}
      <button
        onClick={() => router.back()}
        className="mb-4 flex items-center gap-1 text-sm text-ml-blue hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </button>

      <div className="flex flex-col gap-6 rounded-md bg-ml-card p-6 shadow-sm md:flex-row">
        {/* Image */}
        <div className="flex-1">
          <div className="relative aspect-square w-full overflow-hidden rounded-sm">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col gap-3">
          {/* Condition & sold */}
          <div className="flex items-center gap-2 text-sm text-ml-text-light">
            <span>Novo</span>
            <span>|</span>
            <span>{product.soldCount.toLocaleString("pt-BR")} vendidos</span>
          </div>

          {/* Title */}
          <h1 className="text-xl font-semibold leading-snug text-ml-text md:text-2xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`text-base ${
                  i < Math.floor(product.rating)
                    ? "text-ml-blue"
                    : "text-ml-border"
                }`}
              >
                &#9733;
              </span>
            ))}
            <span className="ml-1 text-sm text-ml-text-light">
              ({product.rating})
            </span>
          </div>

          {/* Price */}
          <div className="flex flex-col gap-1">
            {product.originalPrice && (
              <span className="text-sm text-ml-text-light line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-light text-ml-text">
                {formatPrice(product.price)}
              </span>
              {product.discount && (
                <span className="text-base font-bold text-ml-green">
                  {product.discount}% OFF
                </span>
              )}
            </div>
            {product.installments && (
              <span className="text-sm text-ml-green">
                em {product.installments.count}x{" "}
                {formatPrice(product.installments.value)} sem juros
              </span>
            )}
          </div>

          {/* Shipping */}
          <div className="flex items-center gap-2 rounded-sm bg-ml-green/5 p-3">
            <Truck className="h-5 w-5 text-ml-green" />
            {product.freeShipping ? (
              <div className="flex flex-col">
                <span className="text-sm font-bold text-ml-green">
                  Frete gratis
                </span>
                <span className="text-xs text-ml-text-light">
                  Chegara gratis entre quinta e segunda
                </span>
              </div>
            ) : (
              <span className="text-sm text-ml-text-light">
                Calcule o frete informando seu CEP
              </span>
            )}
          </div>

          {/* Seller */}
          <div className="text-sm text-ml-text-light">
            Vendido por{" "}
            <span className="font-medium text-ml-blue">{product.seller}</span>
          </div>

          {/* Buttons */}
          <div className="mt-2 flex flex-col gap-2">
            <button
              onClick={handleBuyNow}
              className="w-full rounded-sm bg-ml-blue py-3 text-center font-bold text-ml-card transition-colors hover:bg-ml-blue-dark"
            >
              Comprar agora
            </button>
            <button
              onClick={handleAddToCart}
              className="w-full rounded-sm bg-ml-blue/10 py-3 text-center font-bold text-ml-blue transition-colors hover:bg-ml-blue/20"
            >
              Adicionar ao carrinho
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-4 flex flex-col gap-3 border-t border-ml-border pt-4">
            <div className="flex items-center gap-2 text-sm text-ml-text-light">
              <ShieldCheck className="h-4 w-4 text-ml-blue" />
              <span>Compra Garantida - Receba ou devolvemos seu dinheiro</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-ml-text-light">
              <CreditCard className="h-4 w-4 text-ml-blue" />
              <span>Parcelamento sem juros no cartao de credito</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6 rounded-md bg-ml-card p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-ml-text">Descricao</h2>
        <p className="leading-relaxed text-ml-text-light">
          {product.description}
        </p>
      </div>
    </div>
  );
}
