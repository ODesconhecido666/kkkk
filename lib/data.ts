export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  freeShipping: boolean;
  installments?: { count: number; value: number };
  seller: string;
  category: string;
  rating: number;
  soldCount: number;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "pascoa", name: "Pascoa", icon: "Egg" },
  { id: "tecnologia", name: "Tecnologia", icon: "Smartphone" },
  { id: "moda", name: "Moda", icon: "Shirt" },
  { id: "casa", name: "Casa", icon: "Home" },
  { id: "esportes", name: "Esportes", icon: "Dumbbell" },
  { id: "eletrodomesticos", name: "Eletrodomesticos", icon: "Tv" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Ovo de Pascoa Lacta Sonho de Valsa 350g",
    price: 49.9,
    originalPrice: 69.9,
    discount: 29,
    image: "/images/produto-ovo-lacta.jpg",
    freeShipping: true,
    installments: { count: 3, value: 16.63 },
    seller: "Mercado Livre",
    category: "pascoa",
    rating: 4.8,
    soldCount: 5200,
    description:
      "Ovo de Pascoa Lacta Sonho de Valsa 350g. Chocolate ao leite com recheio de castanha de caju e wafer. Acompanha bombons Sonho de Valsa. Embalagem premium para presente.",
  },
  {
    id: "2",
    name: "Ovo de Pascoa Garoto Baton 380g",
    price: 39.9,
    originalPrice: 54.9,
    discount: 27,
    image: "/images/produto-ovo-garoto.jpg",
    freeShipping: true,
    installments: { count: 3, value: 13.3 },
    seller: "Doceria Express",
    category: "pascoa",
    rating: 4.6,
    soldCount: 3800,
    description:
      "Ovo de Pascoa Garoto Baton 380g. Chocolate ao leite cremoso com recheio. Acompanha chocolates Baton. Ideal para presentear.",
  },
  {
    id: "3",
    name: "Ovo de Pascoa Kopenhagen Lajotinha 350g",
    price: 89.9,
    originalPrice: 119.9,
    discount: 25,
    image: "/images/produto-ovo-kopenhagen.jpg",
    freeShipping: true,
    installments: { count: 6, value: 14.98 },
    seller: "Kopenhagen Oficial",
    category: "pascoa",
    rating: 4.9,
    soldCount: 2100,
    description:
      "Ovo de Pascoa Kopenhagen Lajotinha 350g. Chocolate ao leite premium com tabletes Lajotinha. Embalagem luxuosa. Produto oficial Kopenhagen.",
  },
  {
    id: "4",
    name: "Fone de Ouvido Bluetooth JBL Tune 520BT",
    price: 189.9,
    originalPrice: 279.9,
    discount: 32,
    image: "/images/produto-fone.jpg",
    freeShipping: true,
    installments: { count: 12, value: 15.83 },
    seller: "Tech Store BR",
    category: "tecnologia",
    rating: 4.7,
    soldCount: 15600,
    description:
      "Fone de Ouvido Bluetooth JBL Tune 520BT. Som JBL Pure Bass. Bateria de ate 57 horas. Conexao multiponto. Microfone integrado. Leve e confortavel.",
  },
  {
    id: "5",
    name: "Smartphone Samsung Galaxy A15 128GB",
    price: 849.0,
    originalPrice: 1199.0,
    discount: 29,
    image: "/images/produto-smartphone.jpg",
    freeShipping: true,
    installments: { count: 12, value: 70.75 },
    seller: "Samsung Oficial",
    category: "tecnologia",
    rating: 4.5,
    soldCount: 22300,
    description:
      "Smartphone Samsung Galaxy A15 128GB 4GB RAM. Tela Super AMOLED 6.5 polegadas. Camera tripla 50MP. Bateria 5000mAh. Processador MediaTek Helio G99.",
  },
  {
    id: "6",
    name: "Tenis Nike Revolution 6 Masculino",
    price: 219.9,
    originalPrice: 349.9,
    discount: 37,
    image: "/images/produto-tenis.jpg",
    freeShipping: true,
    installments: { count: 10, value: 21.99 },
    seller: "Nike Store",
    category: "esportes",
    rating: 4.6,
    soldCount: 8900,
    description:
      "Tenis Nike Revolution 6 Masculino. Cabedal em mesh respiravel. Entressola em espuma macia. Solado emborrachado. Ideal para corrida e caminhada.",
  },
  {
    id: "7",
    name: "Cafeteira Expresso Nespresso Essenza Mini",
    price: 399.0,
    originalPrice: 549.0,
    discount: 27,
    image: "/images/produto-cafeteira.jpg",
    freeShipping: true,
    installments: { count: 12, value: 33.25 },
    seller: "Nespresso BR",
    category: "eletrodomesticos",
    rating: 4.8,
    soldCount: 6700,
    description:
      "Cafeteira Expresso Nespresso Essenza Mini. Sistema de capsulas Nespresso. 19 bar de pressao. Duas opcoes de volume. Design compacto e elegante.",
  },
  {
    id: "8",
    name: "Smart TV LG 55 4K UHD NanoCell",
    price: 2299.0,
    originalPrice: 3199.0,
    discount: 28,
    image: "/images/produto-tv.jpg",
    freeShipping: true,
    installments: { count: 12, value: 191.58 },
    seller: "LG Oficial",
    category: "eletrodomesticos",
    rating: 4.7,
    soldCount: 4200,
    description:
      "Smart TV LG 55 polegadas 4K UHD NanoCell. Processador a5 Gen5 AI. ThinQ AI. WebOS 23. HDR10 Pro. Bluetooth. Wi-Fi.",
  },
  {
    id: "9",
    name: "Notebook Lenovo IdeaPad 3i Intel Core i5 8GB 256GB SSD",
    price: 2599.0,
    originalPrice: 3499.0,
    discount: 26,
    image: "/images/produto-notebook.jpg",
    freeShipping: true,
    installments: { count: 12, value: 216.58 },
    seller: "Lenovo Oficial",
    category: "tecnologia",
    rating: 4.5,
    soldCount: 7800,
    description:
      "Notebook Lenovo IdeaPad 3i. Intel Core i5 12a geracao. 8GB RAM DDR4. SSD 256GB. Tela 15.6 Full HD. Windows 11. Webcam HD.",
  },
  {
    id: "10",
    name: "Camiseta Basica Algodao Premium Masculina",
    price: 49.9,
    originalPrice: 79.9,
    discount: 38,
    image: "/images/produto-camiseta.jpg",
    freeShipping: false,
    installments: { count: 3, value: 16.63 },
    seller: "Moda Brasil",
    category: "moda",
    rating: 4.4,
    soldCount: 32000,
    description:
      "Camiseta Basica Algodao Premium Masculina. 100% algodao penteado. Tecido macio e confortavel. Gola redonda. Varias cores disponiveis.",
  },
  {
    id: "11",
    name: "Smartwatch Xiaomi Redmi Watch 3 Active",
    price: 199.9,
    originalPrice: 299.9,
    discount: 33,
    image: "/images/produto-relogio.jpg",
    freeShipping: true,
    installments: { count: 6, value: 33.32 },
    seller: "Xiaomi Store",
    category: "tecnologia",
    rating: 4.5,
    soldCount: 11500,
    description:
      "Smartwatch Xiaomi Redmi Watch 3 Active. Tela LCD 1.83 polegadas. Mais de 200 modos esportivos. Monitoramento cardiaco e SpO2. Bateria de ate 12 dias. Resistente a agua 5ATM.",
  },
  {
    id: "12",
    name: "Ovo de Pascoa Cacau Show Trufas 400g",
    price: 69.9,
    originalPrice: 89.9,
    discount: 22,
    image: "/images/produto-ovo-lacta.jpg",
    freeShipping: true,
    installments: { count: 3, value: 23.3 },
    seller: "Cacau Show Oficial",
    category: "pascoa",
    rating: 4.7,
    soldCount: 4500,
    description:
      "Ovo de Pascoa Cacau Show Trufas 400g. Chocolate ao leite com recheio de trufa. Acompanha mini trufas sortidas. Embalagem para presente.",
  },
];

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
