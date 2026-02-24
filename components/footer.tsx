import Link from "next/link";

const footerSections = [
  {
    title: "Sobre",
    links: ["Mercado Livre", "Investor relations", "Tendencias", "Sustentabilidade"],
  },
  {
    title: "Outros sites",
    links: ["Desenvolvedores", "Mercado Pago", "Mercado Envios", "Mercado Shops"],
  },
  {
    title: "Contato",
    links: ["Comprar", "Vender", "Resolucao de problemas", "Seguranca"],
  },
  {
    title: "Redes sociais",
    links: ["Twitter", "Facebook", "Instagram", "YouTube"],
  },
];

export function Footer() {
  return (
    <footer className="mt-10 border-t border-ml-border bg-ml-card">
      <div className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-sm font-bold text-ml-text">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="/"
                      className="text-sm text-ml-text-light hover:text-ml-blue"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-ml-border pt-6 text-center text-xs text-ml-text-light">
          <p>Copyright &copy; 1999-2026 MercadoLivre.com Ltda.</p>
          <p className="mt-1">
            CNPJ: 03.007.331/0001-41 / Av. das Nacoes Unidas, 3003 - Bonfim,
            Osasco/SP - CEP 06233-903
          </p>
        </div>
      </div>
    </footer>
  );
}
