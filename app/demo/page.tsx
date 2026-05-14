import Header from "@/components/shop/Header"
import HeroBanner from "@/components/shop/HeroBanner"
import Categories from "@/components/shop/Categories"
import ProductSection from "@/components/shop/ProductSection"
// и так далее для всех компонентов магазина

const hitsProducts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop",
    category: "УВЛАЖНЯЮЩИЙ ШАМПУНЬ",
    brand: "HADAT COSMETICS",
    name: "hydro nourishing moisture shampoo",
    oldPrice: 3590,
    newPrice: 2872,
    discount: 20,
    isHit: true,
    sizes: ["250", "800"],
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop",
    category: "КОСМЕТИЧКА",
    brand: "YASNA",
    name: "russian chic, size m",
    oldPrice: 6900,
    newPrice: 5865,
    discount: 15,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&h=400&fit=crop",
    category: "ЖЕНСКАЯ БРИТВА СТАНОК + 12 КАССЕТ",
    brand: "INFINITY",
    name: "comfort glide",
    oldPrice: 1399,
    newPrice: 1210,
    discount: 13,
    isHit: true,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop",
    category: "АППАРАТ ДЛЯ ФРАКЦИОННОГО МИКРОШТАМПИНГА",
    brand: "DR.PEN",
    name: "biopen q2",
    oldPrice: 21000,
    newPrice: 17535,
    discount: 16,
    isHit: true,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
    category: "СЫВОРОТКА ДЛЯ ЛИЦА",
    brand: "THE ORDINARY",
    name: "niacinamide 10% + zinc 1%",
    oldPrice: 1290,
    newPrice: 990,
    discount: 23,
    isHit: true,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop",
    category: "КРЕМ ДЛЯ РУК",
    brand: "LOCCITANE",
    name: "shea butter hand cream",
    oldPrice: 2100,
    newPrice: 1680,
    discount: 20,
  },
];

const newProducts = [
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop",
    category: "ПАРФЮМЕРНАЯ ВОДА",
    brand: "JO MALONE",
    name: "English Pear & Freesia",
    newPrice: 12500,
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    category: "ПАРФЮМЕРНАЯ ВОДА",
    brand: "DIPTYQUE",
    name: "Do Son Eau de Toilette",
    newPrice: 15900,
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    category: "ТОНАЛЬНЫЙ КРЕМ",
    brand: "NARS",
    name: "Natural Radiant Longwear Foundation",
    newPrice: 5200,
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&h=400&fit=crop",
    category: "ПАЛЕТКА ТЕНЕЙ",
    brand: "CHARLOTTE TILBURY",
    name: "Luxury Palette",
    newPrice: 6100,
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    category: "ПОМАДА",
    brand: "MAC",
    name: "Retro Matte Lipstick - Ruby Woo",
    newPrice: 2700,
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop",
    category: "ТУШЬ ДЛЯ РЕСНИЦ",
    brand: "LANCOME",
    name: "Hypnose Drama Mascara",
    newPrice: 4300,
  },
];

export default function Home() {
  return (
    // Добавили pt-16 md:pt-20 для компенсации высоты фиксированного Header
    <main className="min-h-screen bg-white pt-16 md:pt-20">
      <Header />
      <HeroBanner />
      <Categories />
      <ProductSection title="ХИТЫ" products={hitsProducts} />
      <ProductSection title="НОВИНКИ" products={newProducts} />

      {/* Footer spacer */}
      <div className="h-20" />
    </main>
  );
}