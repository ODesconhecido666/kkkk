import Image from "next/image";
import Link from "next/link";

export function Banner() {
  return (
    <div className="relative w-full overflow-hidden rounded-md">
      <Link href="/?categoria=pascoa">
        <div className="relative aspect-[3/1] w-full">
          <Image
            src="/images/banner-pascoa.jpg"
            alt="Ofertas de Pascoa - Ate 40% de desconto"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="absolute inset-0 flex items-center bg-gradient-to-r from-ml-text/70 via-ml-text/30 to-transparent">
            <div className="flex flex-col gap-2 pl-8 md:pl-12">
              <span className="text-xs font-bold uppercase tracking-widest text-ml-yellow">
                Especial Pascoa
              </span>
              <h2 className="text-2xl font-bold leading-tight text-ml-card md:text-4xl">
                Ate 40% OFF
              </h2>
              <p className="text-sm text-ml-card/80 md:text-base">
                Os melhores ovos de chocolate com frete gratis
              </p>
              <span className="mt-2 inline-block w-fit rounded-sm bg-ml-blue px-6 py-2 text-sm font-bold text-ml-card transition-colors hover:bg-ml-blue-dark">
                Ver ofertas
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
