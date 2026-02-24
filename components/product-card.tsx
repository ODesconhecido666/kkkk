"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/data";
import { formatPrice } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produto/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-sm bg-ml-card shadow-sm transition-shadow hover:shadow-md"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-ml-card p-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
        />
        {product.discount && (
          <span className="absolute left-2 top-2 rounded-full bg-ml-green px-2 py-0.5 text-xs font-bold text-ml-card">
            {product.discount}% OFF
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-3">
        {/* Price */}
        <div className="flex flex-col">
          {product.originalPrice && (
            <span className="text-xs text-ml-text-light line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          <span className="text-xl font-light text-ml-text">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Installments */}
        {product.installments && (
          <span className="text-xs text-ml-green">
            em {product.installments.count}x{" "}
            {formatPrice(product.installments.value)} sem juros
          </span>
        )}

        {/* Free shipping */}
        {product.freeShipping && (
          <span className="text-xs font-bold text-ml-green">Frete gratis</span>
        )}

        {/* Title */}
        <h3 className="mt-1 line-clamp-2 text-sm leading-snug text-ml-text">
          {product.name}
        </h3>

        {/* Seller & Rating */}
        <div className="mt-auto flex items-center gap-1 pt-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`text-xs ${
                  i < Math.floor(product.rating)
                    ? "text-ml-blue"
                    : "text-ml-border"
                }`}
              >
                &#9733;
              </span>
            ))}
          </div>
          <span className="text-xs text-ml-text-light">
            ({product.soldCount.toLocaleString("pt-BR")})
          </span>
        </div>
      </div>
    </Link>
  );
}
