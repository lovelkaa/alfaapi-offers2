"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  CreditCard,
  Smartphone,
  WalletCards,
} from "lucide-react";

const productCards = [
  {
    title: "iPhone 16 Pro",
    subtitle: "от 10 999 ₽/мес",
    image: "https://images.unsplash.com/photo-1721332155637-8b339526cf4c?w=600&h=600&fit=crop",
    label: "Смартфоны",
  },
  {
    title: "Samsung Galaxy",
    subtitle: "скидка до 18%",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=600&fit=crop",
    label: "Хит",
  },
  {
    title: "Наушники",
    subtitle: "кешбэк за аксессуары",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    label: "Аксессуары",
  },
  {
    title: "Умные часы",
    subtitle: "выгодно с картой",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    label: "Гаджеты",
  },
];

const steps = [
  {
    icon: CreditCard,
    title: "Оформите карту Альфа-Банка",
    text: "Перейдите по ссылке с баннера и заполните короткую анкету.",
  },
  {
    icon: Smartphone,
    title: "Оплатите покупку в интернет-магазине",
    text: "Выберите смартфон, аксессуар или другой товар на shop.megafon.ru.",
  },
  {
    icon: WalletCards,
    title: "Получите кешбэк",
    text: "Начисление придет по условиям банка после оплаты картой.",
  },
];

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

const baseMenuItems = [
  "Частным лицам",
  "Интернет-магазин",
  "Бизнесу",
  "Предпринимателям",
  "Госзаказчикам",
  "Операторам связи",
  "О компании",
  "Работа в МегаФоне",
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
  "Цифровой контент и софт",
  "Страховые продукты",
];

export default function MegafonAlfaPage() {
  return (
    <main className="min-h-screen bg-[#f3f5f7] text-[#333333]">
      <header data-testid="headerCatalog-headerBlock" className="sticky top-0 z-40 bg-white shadow-[0_4px_14px_rgba(31,35,41,0.10)]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 md:px-10 2xl:px-0">
          <div className="flex min-w-0 items-center gap-6">
            <Link href="/megafon" aria-label="Интернет-магазин «МегаФон»" className="shrink-0">
              <MegaFonLogo />
            </Link>

            <nav className="hidden min-w-0 xl:block" aria-label="Основное меню">
              <ul className="flex items-center gap-5 whitespace-nowrap text-[15px] font-bold leading-5 text-[#333333]">
                {baseMenuItems.slice(0, 4).map((item) => (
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
            {catalogNavItems.slice(0, 8).map((item) => (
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

      <section className="mx-auto max-w-[1440px] px-4 pb-6 pt-5 md:px-10 2xl:px-0">
        <div className="mb-5 flex items-center gap-2 text-xs font-medium leading-4 text-[#6c7480]">
          <Link href="/megafon">Главная</Link>
          <ChevronRight className="h-4 w-4" />
          <span>Акции</span>
          <ChevronRight className="h-4 w-4" />
          <span className="text-[#1f2933]">Кешбэк от Альфа-Банка</span>
        </div>

        <div className="relative overflow-hidden rounded-[24px] bg-[#c7f4b5] shadow-sm">
          <Image
            src="/megafon-alfa/banner-15-percent-2.png"
            alt="Кешбэк 15% от Альфа-Банка"
            width={4320}
            height={945}
            priority
            className="block h-auto w-full"
          />
          <div className="absolute bottom-[15%] left-[9.8%] flex flex-col gap-3">
            <Link
              href="/megafon/form"
              className="inline-flex h-12 w-max items-center justify-center rounded-[24px] bg-[#ef3124] px-7 text-[15px] font-bold leading-5 text-white shadow-[0_8px_18px_rgba(239,49,36,0.24)] transition hover:bg-[#d9291f]"
            >
              Оформить карту
            </Link>
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-[1440px] px-4 pb-6 pt-3 md:px-10 2xl:px-0">
        <div className="mb-5">
          <h1 className="text-[28px] font-bold leading-9 text-[#333333] md:text-[32px] md:leading-10">Как получить кешбэк:</h1>
          <p className="mt-3 max-w-3xl text-[18px] font-medium leading-7 text-[#333333]">
            Оформите карту за 2 минуты и сразу же оплачивайте товары и получайте кэшбэк!
          </p>
        </div>

        <div className="grid gap-4 rounded-[24px] bg-[#dff5d7] p-4 md:grid-cols-3 md:p-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article key={step.title} className="rounded-[18px] bg-white p-5 shadow-[0_8px_18px_rgba(81,108,176,0.12)]">
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#e7f8ea] text-[#4bb95f]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[32px] font-bold leading-none text-[#d9e4d2]">{index + 1}</span>
                </div>
                <h2 className="text-[17px] font-bold leading-6 text-[#333333]">{step.title}</h2>
                <p className="mt-2 text-[15px] font-normal leading-6 text-[#4f5965]">{step.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-[1440px] px-4 py-6 md:px-10 2xl:px-0">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[28px] font-bold leading-9 text-[#333333] md:text-[32px] md:leading-10">Акционные товары</h2>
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
                <h3 className="text-base font-bold leading-6 text-[#333333]">{product.title}</h3>
                <p className="mt-1 text-sm text-[#6b7280]">{product.subtitle}</p>
                <button className="mt-4 h-10 w-full rounded-[20px] bg-[#f1f4f6] text-sm font-bold text-[#333333]">
                  В корзину
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="terms" className="mx-auto max-w-[1440px] px-4 pb-12 pt-2 md:px-10 2xl:px-0">
        <div className="text-[13px] leading-5 text-[#6b7280]">
          <h2 className="sr-only">Условия акции</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <p>
              Предложение действует для покупателей, которые оформили карту Альфа-Банка по ссылке со страницы акции и оплатили покупку картой.
            </p>
            <p>
              Финальные условия начисления кешбэка, сроки и ограничения указываются банком при оформлении продукта. Эта страница является демонстрацией интеграции оффера в интерфейс магазина.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
