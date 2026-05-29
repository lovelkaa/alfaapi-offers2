"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useEffect, useState } from "react";

const productCards = [
  {
    title: "iPhone 16 Pro",
    subtitle: "от 10 999 ₽/мес",
    image: "https://images.unsplash.com/photo-1721332155637-8b339526cf4c?w=600&h=600&fit=crop",
    label: "Смартфоны",
  },
  {
    title: "Samsung Galaxy S25",
    subtitle: "скидка до 18%",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop",
    label: "Хит",
  },
  {
    title: "Apple Watch",
    subtitle: "выгодно с картой",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    label: "Гаджеты",
  },
  {
    title: "Наушники JBL",
    subtitle: "кешбэк за аксессуары",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    label: "Аксессуары",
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

const heroBanners = [
  "/megafon-alfa/banner-15-percent-2.png",
  "/megafon-alfa/banner-15-percent.png",
  "/megafon-alfa/banner-15-percent-2.png",
  "/megafon-alfa/banner-15-percent.png",
  "/megafon-alfa/banner-15-percent-2.png",
  "/megafon-alfa/banner-15-percent.png",
  "/megafon-alfa/banner-15-percent-2.png",
  "/megafon-alfa/banner-cashback-20-alfa.png",
  "/megafon-alfa/banner-15-percent.png",
].map((image, index) => ({
  id: index + 1,
  href: "/megafon/cashback",
  image,
  alt: index === 7 ? "Кешбэк до 20% от Альфа-Банка" : `Кешбэк 15% от Альфа-Банка, баннер ${index + 1}`,
}));

function MegaFonLogo() {
  return (
    <Image
      src="/megafon-alfa/logo-2.png"
      alt="МегаФон"
      width={400}
      height={71}
      priority
      className="h-6 w-auto"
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

function MegafonHeader() {
  return (
    <header data-testid="headerCatalog-headerBlock" className="sticky top-0 z-40 bg-white shadow-[0_4px_14px_rgba(31,35,41,0.10)]">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 md:px-10 2xl:px-0">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/megafon" aria-label="Интернет-магазин «МегаФон»" className="shrink-0">
            <MegaFonLogo />
          </Link>

          <nav className="hidden min-w-0 xl:block" aria-label="Основное меню">
            <ul className="flex items-center gap-5 whitespace-nowrap text-[15px] font-bold leading-5 text-[#333333]">
              {baseMenuItems.map((item) => (
                <li key={item}>
                  <Link
                    href="/megafon"
                    className={item === "Интернет-магазин" ? "rounded-[18px] bg-[#456dae] px-4 py-1.5 text-white" : ""}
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

        <div className="hidden shrink-0 items-center gap-6 text-[15px] font-bold leading-5 text-[#333333] lg:flex">
          <a href="tel:88005505858">8 (800) 550 5858</a>
          <button className="inline-flex items-center gap-1.5">
            <LocationIcon className="h-4 w-4 fill-black" />
            Москва и область
          </button>
        </div>
      </div>

      <div className="h-px bg-[#e5e5e5]" />

      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-5 px-4 md:px-10 2xl:px-0">
        <button data-testid="headerCatalog-catalogButton" className="inline-flex h-12 shrink-0 items-center gap-3 rounded-[24px] bg-[#55b95a] px-6 text-lg font-bold leading-6 text-white transition hover:bg-[#4dab52]">
          <BurgerIcon className="h-7 w-7 fill-white" />
          Каталог
        </button>

        <form className="relative hidden h-12 min-w-0 flex-1 md:block">
          <SearchIcon className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 fill-[#9a9a9a]" />
          <input
            aria-label="Поиск"
            placeholder="Найти смартфон"
            spellCheck={false}
            className="h-full w-full rounded-[24px] bg-[#f3f3f3] pl-14 pr-6 text-lg font-medium leading-6 text-[#333333] outline-none placeholder:text-[#9a9a9a]"
          />
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-4">
          <Link href="/megafon" className="hidden h-10 w-10 place-items-center rounded-full text-black lg:grid" aria-label="Сравнение">
            <CompareIcon className="h-7 w-7 fill-black" />
          </Link>
          <Link href="/megafon" data-testid="headerCatalog-cartButton" className="hidden h-10 w-10 place-items-center rounded-full text-black lg:grid" aria-label="Корзина">
            <CartIcon className="h-7 w-7 fill-black" />
          </Link>
          <button className="inline-flex h-12 items-center justify-center rounded-[24px] border border-[#c8efd1] bg-[#e5fae9] px-8 text-lg font-bold leading-6 text-[#55b95a]">
            Войти
          </button>
        </div>
      </div>

      <nav className="mx-auto hidden h-[52px] max-w-[1440px] items-center px-4 pb-3 md:flex md:px-10 2xl:px-0" aria-label="Каталог">
        <ul className="flex w-full items-center justify-between gap-5 overflow-hidden whitespace-nowrap text-lg font-bold leading-6 text-[#333333]">
          {catalogNavItems.map((item) => (
            <li key={item}>
              <Link
                href="/megafon"
                className={item === "Акции" ? "rounded-md bg-gradient-to-r from-[#8a49f8] to-[#55c8ff] px-3 py-1 text-white" : ""}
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

function BannerArrowIcon() {
  return (
    <svg
      className="Banner_icon__erJWU h-10 w-10 fill-current"
      data-testid="core-icon"
      role="img"
      viewBox="0 0 20 20"
      preserveAspectRatio="none"
      width="40"
      height="40"
      aria-hidden="true"
    >
      <g>
        <path d="M8 13l3-3-3-3 1-1 4 4-4 4z" />
      </g>
    </svg>
  );
}

function BannerCarousel() {
  const [activeSlide, setActiveSlide] = useState(7);
  const isFirstSlide = activeSlide === 0;
  const isLastSlide = activeSlide === heroBanners.length - 1;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroBanners.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  const handleControlKeyDown = (event: KeyboardEvent<HTMLElement>, action: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-[24px] bg-[#c7f4b5] shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(31,35,41,0.16)]">
      <div className="relative aspect-[1080/315] min-h-[170px] w-full">
        {heroBanners.map((banner, index) => (
          <Link
            key={banner.id}
            href={banner.href}
            aria-label="Открыть акцию с кешбэком от Альфа-Банка"
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === activeSlide ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <Image
              src={banner.image}
              alt={banner.alt}
              fill
              priority={index === 0}
              className="object-cover transition duration-500 group-hover:scale-[1.01]"
              sizes="(min-width: 1440px) 1440px, 100vw"
            />
            <span className="absolute bottom-[13%] left-[9.8%] hidden h-12 items-center rounded-[24px] bg-white/95 px-7 text-[15px] font-bold leading-5 text-[#333333] shadow-[0_8px_18px_rgba(31,35,41,0.18)] md:inline-flex">
              Подробнее об акции
            </span>
          </Link>
        ))}
      </div>

      <div
        tabIndex={isFirstSlide ? -1 : 0}
        role="button"
        aria-label="Previous slide"
        aria-disabled={isFirstSlide}
        onClick={() => {
          if (!isFirstSlide) setActiveSlide((current) => current - 1);
        }}
        onKeyDown={(event) => handleControlKeyDown(event, () => {
          if (!isFirstSlide) setActiveSlide((current) => current - 1);
        })}
        className={`Banner_carouselArrow__eEZbJ Banner_prev__fNZan BannerBestseller_nav__IFzHz absolute left-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-[#333333] shadow-[0_8px_24px_rgba(31,35,41,0.28)] ring-1 ring-black/10 transition hover:scale-105 hover:bg-white md:left-5 md:h-14 md:w-14 ${
          isFirstSlide ? "swiper-button-disabled pointer-events-none opacity-45" : "cursor-pointer opacity-100"
        }`}
      >
        <div className="rotate-180">
          <BannerArrowIcon />
        </div>
      </div>

      <div
        tabIndex={isLastSlide ? -1 : 0}
        role="button"
        aria-label="Next slide"
        aria-disabled={isLastSlide}
        onClick={() => {
          if (!isLastSlide) setActiveSlide((current) => current + 1);
        }}
        onKeyDown={(event) => handleControlKeyDown(event, () => {
          if (!isLastSlide) setActiveSlide((current) => current + 1);
        })}
        className={`Banner_carouselArrow__eEZbJ Banner_next__1h9yI BannerBestseller_nav__IFzHz absolute right-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-[#333333] shadow-[0_8px_24px_rgba(31,35,41,0.28)] ring-1 ring-black/10 transition hover:scale-105 hover:bg-white md:right-5 md:h-14 md:w-14 ${
          isLastSlide ? "swiper-button-disabled pointer-events-none opacity-45" : "cursor-pointer opacity-100"
        }`}
      >
        <BannerArrowIcon />
      </div>

      <div
        tabIndex={0}
        role="button"
        className="Banner_pagination__nj68V swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(31,35,41,0.24)] ring-1 ring-black/10 md:bottom-4"
        aria-label="Banner pagination"
      >
        {heroBanners.map((banner, index) => (
          <span
            key={banner.id}
            tabIndex={0}
            role="button"
            onClick={() => goToSlide(index)}
            onKeyDown={(event) => handleControlKeyDown(event, () => goToSlide(index))}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeSlide ? "true" : undefined}
            className={`swiper-pagination-bullet h-2.5 rounded-full transition-all ${
              index === activeSlide ? "Banner_flat__oLMc3 w-7 bg-[#333333]" : "w-2.5 bg-[#c6cbd1] hover:bg-[#7d8793]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function MegafonStorefrontPage() {
  return (
    <main className="min-h-screen bg-[#f3f5f7] text-[#333333]">
      <MegafonHeader />

      <section className="mx-auto max-w-[1440px] px-4 pb-6 pt-5 md:px-10 2xl:px-0">
        <div className="mb-5 flex items-center gap-2 text-xs font-medium leading-4 text-[#6c7480]">
          <Link href="/megafon">Главная</Link>
          <ChevronRight className="h-4 w-4" />
          <span>Интернет-магазин</span>
        </div>

        <BannerCarousel />
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-10 2xl:px-0">
        <div className="mb-5 flex items-center justify-between">
          <h1 className="text-[28px] font-bold leading-9 text-[#333333] md:text-[32px] md:leading-10">Популярные товары</h1>
          <button className="hidden h-10 rounded-[7px] bg-gradient-to-r from-[#8a49f8] to-[#55c8ff] px-5 text-[15px] font-bold leading-5 text-white shadow-[0_5px_8px_rgba(81,108,176,0.25)] md:inline-flex md:items-center">
            Смотреть всё
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {productCards.map((product) => (
            <article key={product.title} className="overflow-hidden rounded-[18px] bg-white shadow-sm">
              <div className="relative aspect-square bg-[#f5f7f9]">
                <Image src={product.image} alt={product.title} fill className="object-cover" />
                <span className="absolute left-3 top-3 rounded-[14px] bg-white px-3 py-1 text-xs font-bold text-[#00a84e] shadow-sm">
                  {product.label}
                </span>
              </div>
              <div className="p-4">
                <h2 className="text-base font-bold leading-6 text-[#333333]">{product.title}</h2>
                <p className="mt-1 text-sm text-[#6b7280]">{product.subtitle}</p>
                <button className="mt-4 h-10 w-full rounded-[20px] bg-[#f1f4f6] text-sm font-bold text-[#333333]">
                  В корзину
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-2 md:px-10 2xl:px-0">
        <div className="rounded-[24px] bg-white p-6 shadow-sm">
          <h2 className="text-[24px] font-bold leading-8">Новинки и акции</h2>
          <p className="mt-2 max-w-2xl text-[16px] leading-6 text-[#5f6872]">
            Собрали товары, тарифы и сервисы, которые можно подключить онлайн с доставкой или самовывозом из салона.
          </p>
        </div>
      </section>
    </main>
  );
}
