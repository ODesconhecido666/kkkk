import { Banner } from "@/components/banner";
import { CategoryCard } from "@/components/category-card";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6">
      {/* Banner */}
      <Banner />

      {/* Categories */}
      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-ml-text">
          Buscar por categoria
        </h2>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Featured Products - Pascoa */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ml-text">
            Especial Pascoa
          </h2>
          <a
            href="/?categoria=pascoa"
            className="text-sm text-ml-blue hover:underline"
          >
            Ver todos
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {products
            .filter((p) => p.category === "pascoa")
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>

      {/* All products */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ml-text">
            Recomendados para voce
          </h2>
          <a href="/" className="text-sm text-ml-blue hover:underline">
            Ver mais
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Info bar */}
      <section className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-md bg-ml-card p-6 shadow-sm">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ml-blue/10">
            <svg
              className="h-6 w-6 text-ml-blue"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-ml-text">Compra Garantida</h3>
            <p className="text-xs text-ml-text-light">
              Receba o produto que esta esperando ou devolvemos o dinheiro
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-md bg-ml-card p-6 shadow-sm">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ml-green/10">
            <svg
              className="h-6 w-6 text-ml-green"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-ml-text">Frete Gratis</h3>
            <p className="text-xs text-ml-text-light">
              Em milhares de produtos a partir de R$ 79
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-md bg-ml-card p-6 shadow-sm">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ml-yellow/30">
            <svg
              className="h-6 w-6 text-ml-text"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-ml-text">
              Parcelamento sem juros
            </h3>
            <p className="text-xs text-ml-text-light">
              Em ate 12x no cartao de credito
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
