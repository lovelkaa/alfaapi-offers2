"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight, Info } from "lucide-react";
import { useState } from "react";

const productCards = [
  {
    title: "Смартфон Samsung Galaxy A57 8/256ГБ...",
    benefit: "-3 000 ₽ со связью",
    price: "37 999 ₽",
    oldPrice: "49 999",
    image: "/megafon-alfa/products/galaxy-a57-1.png",
    images: [
      "/megafon-alfa/products/galaxy-a57-1.png",
      "/megafon-alfa/products/galaxy-a57-2.png",
      "/megafon-alfa/products/galaxy-a57-3.png",
    ],
  },
  {
    title: "Смартфон realme 16 Pro 5G 12/512ГБ, Серый RU",
    benefit: "-4 000 ₽ со связью",
    price: "44 999 ₽",
    oldPrice: "46 999",
    image: "/megafon-alfa/products/realme-16-pro.png",
  },
  {
    title: "Смартфон Apple iPhone 17e 256ГБ Черный",
    benefit: "Рассрочка",
    price: "59 999 ₽",
    oldPrice: "64 999",
    image: "/megafon-alfa/products/iphone-17e.png",
  },
  {
    title: "Смартфон Samsung Galaxy S25 FE 8/512ГБ...",
    benefit: "Выгода 10 000 ₽",
    price: "54 999 ₽",
    oldPrice: "64 999",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop",
  },
  {
    title: "Смартфон Samsung Galaxy S26 12/256ГБ...",
    benefit: "Выгода 6 000 ₽",
    price: "74 999 ₽",
    oldPrice: "84 999",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&h=600&fit=crop",
  },
  {
    title: "Смартфон Samsung Galaxy A57 8/256ГБ...",
    benefit: "-3 000 ₽ со связью",
    price: "37 999 ₽",
    oldPrice: "49 999",
    image: "/megafon-alfa/products/galaxy-a57-1.png",
    images: [
      "/megafon-alfa/products/galaxy-a57-1.png",
      "/megafon-alfa/products/galaxy-a57-2.png",
      "/megafon-alfa/products/galaxy-a57-3.png",
    ],
  },
  {
    title: "Смартфон realme 5G 8/256ГБ, Бежевый RU",
    benefit: "-4 000 ₽ со связью",
    price: "38 999 ₽",
    oldPrice: "40 999",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600&h=600&fit=crop",
  },
];

const hitProducts = [
  {
    title: "Смартфон HONOR 400 8/256ГБ Черный EAC",
    price: "27 299 ₽",
    oldPrice: "40 999",
    monthly: "1 137 ₽ x 24 мес",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&h=500&fit=crop",
  },
  {
    title: "Смартфон HONOR 400 Pro 12/512ГБ Серый EAC",
    price: "49 299 ₽",
    oldPrice: "69 999",
    monthly: "2 055 ₽ x 24 мес",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&h=500&fit=crop",
  },
  {
    title: "Смартфон Samsung Galaxy A57 8/256ГБ",
    price: "37 999 ₽",
    oldPrice: "49 999",
    monthly: "1 583 ₽ x 24 мес",
    image: "https://images.unsplash.com/photo-1721332155637-8b339526cf4c?w=500&h=500&fit=crop",
  },
];

const baseMenuItems = [
  "Частным лицам",
  "Интернет-магазин",
  "Бизнесу",
  "Предпринимателям",
];

const catalogNavItems = [
  "Акции",
  "Новинки",
  "Тарифы",
  "Красивые номера",
  "Перенос номера",
  "eSIM",
  "Модемы и роутеры",
  "Рассрочка и кредит",
];

function MegaFonLogo() {
  return (
    <Image
      src="/megafon-alfa/logo-2.png"
      alt="МегаФон"
      width={400}
      height={71}
      priority
      className="h-5 w-auto"
    />
  );
}

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" role="img" aria-hidden="true">
      <path d="M17 9a7 7 0 10-3.32 6l2.49 3 .77-.64-2.47-3A7 7 0 0017 9zM4 9a6 6 0 116 6 6 6 0 01-6-6z" />
    </svg>
  );
}

function BurgerIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" role="img" aria-hidden="true">
      <path d="M8 9h16v2H8V9zm0 12h16v2H8v-2zm0-6h16v2H8v-2z" />
    </svg>
  );
}

function LocationIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" role="img" aria-hidden="true">
      <path d="M9.1 10.9l-3.6-.7 8-3.7-3.7 8z" />
    </svg>
  );
}

function CompareIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" role="img" aria-hidden="true">
      <path d="M4.75 3L1 9.87V10a4 4 0 008 0v-.13L6 4.33l8.27 2.47L11 12.87V13a4 4 0 008 0v-.13l-3.66-6.79zM5 13a3 3 0 01-2.81-2h5.62A3 3 0 015 13zm2.93-3H2.07L5 4.55zM15 7.55L17.93 13h-5.86zM15 16a3 3 0 01-2.81-2h5.63A3 3 0 0115 16z" />
    </svg>
  );
}

function CartIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" role="img" aria-hidden="true">
      <path d="M17.62 6H5.2l-.13-.53A1.87 1.87 0 003.24 4H2v.94h1.24a.94.94 0 01.92.74L6 13.44a1.92 1.92 0 001.84 1.5H16V14H7.84a1 1 0 01-.92-.78v-.07l7.7-1a3.28 3.28 0 002.78-2.72l.6-3zm-1.14 3.26a2.35 2.35 0 01-2 1.91l-7.79 1.06-1.27-5.29h11.52zM16 17a1 1 0 11-1-1 1 1 0 011 1zm-7 0a1 1 0 11-1-1 1 1 0 011 1z" />
    </svg>
  );
}

function ProductDots({
  count = 4,
  activeIndex = 2,
  onSelect,
}: {
  count?: number;
  activeIndex?: number;
  onSelect?: (index: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === activeIndex;
        const className = `${isActive ? "h-[6px] w-5 bg-[#9a9a9a]" : "h-[6px] w-[6px] bg-[#e3e3e3]"} rounded-full transition`;

        if (!onSelect) {
          return <span key={index} className={className} />;
        }

        return (
          <button
            key={index}
            type="button"
            aria-label={`Показать фото ${index + 1}`}
            onClick={() => onSelect(index)}
            className={className}
          />
        );
      })}
    </div>
  );
}

function OldPrice({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`relative inline-block text-[#9a9a9a] ${className}`}>
      {value}
      <span className="absolute left-0 top-1/2 h-px w-full rotate-[-6deg] bg-[#e45a5a]" />
    </span>
  );
}

function MegafonHeader() {
  return (
    <header data-testid="headerCatalog-headerBlock" className="sticky top-0 z-40 bg-white shadow-[0_4px_14px_rgba(31,35,41,0.10)]">
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 md:px-10 2xl:px-0">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/megafon" aria-label="Интернет-магазин «МегаФон»" className="shrink-0">
            <MegaFonLogo />
          </Link>

          <nav className="hidden min-w-0 xl:block" aria-label="Основное меню">
            <ul className="flex items-center gap-5 whitespace-nowrap text-[13px] font-bold leading-5 text-[#333333]">
              {baseMenuItems.map((item) => (
                <li key={item}>
                  <Link
                    href="/megafon"
                    className={item === "Интернет-магазин" ? "rounded-[16px] bg-[#456dae] px-3.5 py-1 text-white" : ""}
                  >
                    {item}
                  </Link>
                </li>
              ))}
              <li>
                <button className="inline-flex items-center gap-1 font-bold">
                  Еще <ChevronDown className="h-4 w-4" />
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="hidden shrink-0 items-center gap-6 text-[13px] font-bold leading-5 text-[#333333] lg:flex">
          <a href="tel:88005505858">8 (800) 550 5858</a>
          <button className="inline-flex items-center gap-1.5">
            <LocationIcon className="h-5 w-5 fill-black" />
            Москва и область
          </button>
        </div>
      </div>

      <div className="h-px bg-[#e5e5e5]" />

      <div className="mx-auto flex h-[58px] max-w-[1440px] items-center gap-4 px-4 md:px-10 2xl:px-0">
        <button data-testid="headerCatalog-catalogButton" className="inline-flex h-10 shrink-0 items-center gap-2.5 rounded-[20px] bg-[#55b95a] px-5 text-[15px] font-bold leading-5 text-white transition hover:bg-[#4dab52]">
          <BurgerIcon className="h-5 w-5 fill-white" />
          Каталог
        </button>

        <form className="relative hidden h-10 min-w-0 flex-1 md:block">
          <SearchIcon className="pointer-events-none absolute left-5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 fill-[#9a9a9a]" />
          <input
            aria-label="Поиск"
            placeholder="Найти смартфон"
            spellCheck={false}
            className="h-full w-full rounded-[20px] bg-[#f3f3f3] pl-12 pr-6 text-[15px] font-medium leading-5 text-[#333333] outline-none placeholder:text-[#9a9a9a]"
          />
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Link href="/megafon" className="hidden h-9 w-9 place-items-center rounded-full text-black lg:grid" aria-label="Сравнение">
            <CompareIcon className="h-6 w-6 fill-black" />
          </Link>
          <Link href="/megafon" data-testid="headerCatalog-cartButton" className="hidden h-9 w-9 place-items-center rounded-full text-black lg:grid" aria-label="Корзина">
            <CartIcon className="h-6 w-6 fill-black" />
          </Link>
          <button className="inline-flex h-10 items-center justify-center rounded-[20px] border border-[#c8efd1] bg-[#e5fae9] px-6 text-[15px] font-bold leading-5 text-[#55b95a]">
            Войти
          </button>
        </div>
      </div>

      <nav className="mx-auto hidden h-[42px] max-w-[1440px] items-center px-4 pb-2.5 md:flex md:px-10 2xl:px-0" aria-label="Каталог">
        <ul className="flex w-full items-center justify-between gap-5 overflow-hidden whitespace-nowrap text-[15px] font-bold leading-6 text-[#333333]">
          {catalogNavItems.map((item) => (
            <li key={item}>
              <Link
                href="/megafon"
                className={item === "Акции" ? "inline-flex h-7 items-center rounded-[7px] bg-gradient-to-r from-[#8a49f8] to-[#55c8ff] px-3 text-white" : ""}
              >
                {item}
              </Link>
            </li>
          ))}
          <li>
            <button className="inline-flex items-center gap-1">
              Еще <ChevronDown className="h-5 w-5" />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default function MegafonPartnerHomePage() {
  const [activeHit, setActiveHit] = useState(0);
  const [activeProductImages, setActiveProductImages] = useState<Record<number, number>>({});
  const hit = hitProducts[activeHit];
  const nextHit = hitProducts[(activeHit + 1) % hitProducts.length];

  return (
    <main className="min-h-screen bg-white text-[#333333]">
      <MegafonHeader />

      <section className="mx-auto max-w-[1440px] px-4 pb-8 pt-[60px] md:px-10 2xl:px-0">
        <div className="grid items-start gap-4 lg:grid-cols-[1fr_360px]">
          <div
            aria-label="Кешбэк до 20% от Альфа-Банка"
            className="group/banner relative block overflow-hidden rounded-[18px] bg-[#8617b6] shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(31,35,41,0.18)]"
          >
            <Image
              src="/megafon-alfa/banner-cashback-20-alfa.png"
              alt="Кешбэк до 20% от Альфа-Банка при оплате картой на сайте и в салонах МегаФон"
              width={1080}
              height={315}
              priority
              className="block h-auto w-full transition duration-500 group-hover:scale-[1.01]"
            />
            <Link
              href="/megafon/form"
              className="absolute bottom-0 left-[49px] rounded-full bg-[#EF3124] px-3 py-1.5 text-[8px] font-bold text-white shadow-lg transition-all duration-500 ease-out will-change-transform hover:scale-105 hover:bg-[#d92a1f] hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(239,49,36,0.5)] md:bottom-[14px] md:left-[67px] md:px-5 md:py-2.5 md:text-sm lg:bottom-[38px] lg:left-[91px] lg:px-8 lg:py-3.5 lg:text-lg"
            >
              Оформить карту
            </Link>
          </div>

          <aside className="h-[310px] overflow-hidden rounded-[18px] bg-gradient-to-br from-[#782081] to-[#cf56dd] p-6 text-white">
            <h2 className="text-[20px] font-bold leading-7">Хиты продаж</h2>
            <div className="relative mt-[13px]">
              <div className="relative h-[206px] overflow-visible">
                <article className="relative h-[206px] rounded-[14px] bg-white p-4 text-[#333333] shadow-[0_14px_28px_rgba(31,35,41,0.18)]">
                  <div className="flex gap-4">
                    <div className="flex w-20 shrink-0 flex-col justify-between">
                      <div className="relative h-20 w-20 overflow-hidden rounded-[14px] bg-[#f5f7f9]">
                        <Image src={hit.image} alt={hit.title} fill className="object-contain p-2" />
                      </div>
                      <div className="mt-4 scale-75 origin-left">
                        <ProductDots />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-normal leading-[1.35] text-[#333333]">{hit.title}</p>
                      <div className="mt-2 flex items-end gap-2">
                        <span className="text-[18px] font-bold leading-6 text-[#333333]">{hit.price}</span>
                        <OldPrice value={hit.oldPrice} className="mb-1 text-[12px] font-normal leading-none" />
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium leading-5 text-[#9a9a9a]">
                        {hit.monthly}
                        <Info className="h-3.5 w-3.5" />
                      </div>
                      <div className="mt-3 flex items-center gap-4">
                        <button className="flex h-[30px] items-center justify-center rounded-[15px] bg-[#05c15a] px-6 text-[14px] font-bold leading-none text-white transition hover:bg-[#04ad51]">
                          В корзину
                        </button>
                        <CompareIcon className="h-[18px] w-[18px] fill-[#333333]" />
                      </div>
                    </div>
                  </div>
                </article>

                <article className="pointer-events-none absolute left-[calc(100%+18px)] top-0 h-[206px] w-[240px] rounded-[14px] bg-white p-5 text-[#333333] opacity-95">
                  <div className="relative h-24 w-24 overflow-hidden rounded-[14px] bg-[#f5f7f9]">
                    <Image src={nextHit.image} alt={nextHit.title} fill className="object-contain p-2" />
                  </div>
                  <p className="mt-4 text-[17px] font-medium leading-6">{nextHit.title}</p>
                </article>
              </div>

              <div className="mt-[13px] flex justify-center gap-4">
                {hitProducts.map((product, index) => (
                  <button
                    key={product.title}
                    type="button"
                    onClick={() => setActiveHit(index)}
                    aria-label={`Показать товар ${index + 1}`}
                    className={`h-2 rounded-full transition ${index === activeHit ? "w-5 bg-white" : "w-2 bg-black/20 hover:bg-black/30"}`}
                  />
                ))}
                <span className="h-2 w-2 rounded-full bg-black/20" />
                <span className="h-2 w-2 rounded-full bg-black/20" />
                <span className="h-2 w-2 rounded-full bg-black/20" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto -mt-4 max-w-[1440px] px-4 pb-16 pt-2 md:px-10 2xl:px-0">
        <div className="mb-4 flex items-center gap-3">
          <h2
            data-testid="core-title"
            className="text-[22px] font-bold leading-[28px] tracking-[0.5px] text-[#333333] md:text-[26px] md:leading-[32px] lg:text-[28px] lg:leading-[36px] xl:text-[32px] xl:leading-[40px]"
          >
            Смартфоны
          </h2>
          <ChevronRight className="h-8 w-8 text-black" />
        </div>

        <div className="relative overflow-hidden pb-4">
          <div className="flex gap-4">
            {productCards.map((product, index) => {
              const images = product.images ?? [product.image];
              const activeImageIndex = activeProductImages[index] ?? 0;

              return (
                <article data-testid="cards-ProductCard" role="presentation" key={`${product.title}-${index}`} className="h-[326px] w-[calc((100%_-_96px)_/_6.5)] min-w-[182px] max-w-[206px] shrink-0 rounded-[12px] border border-transparent bg-white/70 transition duration-200 hover:border-[#d9d9d9] hover:bg-white hover:shadow-[0_18px_36px_rgba(31,35,41,0.14)]">
              <div className="relative mx-auto h-[132px] w-[166px] rounded-[14px] bg-white">
                <Image src={images[activeImageIndex]} alt={product.title} fill className="object-contain p-2" />
              </div>
              <div className="mx-auto mt-3 flex w-[182px] items-center justify-between">
                <ProductDots
                  count={images.length}
                  activeIndex={activeImageIndex}
                  onSelect={(imageIndex) =>
                    setActiveProductImages((current) => ({
                      ...current,
                      [index]: imageIndex,
                    }))
                  }
                />
                <CompareIcon className="h-[18px] w-[18px] fill-[#333333]" />
              </div>
              <h3 className="mt-3 line-clamp-2 min-h-[40px] px-3 text-[14px] font-normal leading-[1.35] text-[#333333]">
                {product.title}
              </h3>
              <div data-testid="cards-BeaconsContainer" className="mt-0.5 px-3">
                <div
                  className="inline-flex rounded-[5px] px-2 py-1 text-[10px] font-bold leading-3 text-white"
                  style={{ backgroundColor: product.benefit === "Рассрочка" ? "#55B95A" : "#AA67C1", color: "#FFFFFF" }}
                >
                  {product.benefit}
                </div>
              </div>
              <div className="mt-3 flex items-end gap-1.5 px-3">
                <span className="text-[18px] font-bold leading-6 text-[#333333]">{product.price}</span>
                <OldPrice value={product.oldPrice} className="mb-1 text-[12px] font-normal leading-none" />
              </div>
              <div data-testid="cards-BuyButtonContainer" className="ProductCard_buyButton__4Rjbn mt-[9px]">
                <div className="BuyButton_container__npY9S mx-auto h-[30px] w-[182px]">
                  <button className="Button_button__6BQGw Button_green__6vGxd Button_m__JRRuo BuyButton_button__Va2aq GssCard_button__kDD99 flex h-[30px] w-[182px] items-center justify-center rounded-[15px] bg-[#05c15a] text-center text-[12px] font-bold leading-none text-white transition hover:bg-[#04ad51]">
                    В корзину
                  </button>
                </div>
              </div>
              </article>
              );
            })}
          </div>
          <button
            type="button"
            aria-label="Следующие смартфоны"
            className="absolute right-2 top-[132px] hidden h-12 w-12 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/45 lg:grid"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      </section>
    </main>
  );
}
