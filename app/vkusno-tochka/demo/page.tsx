"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { Search, MapPin, Smartphone, Menu, Mail, ChevronLeft, ChevronRight } from "lucide-react";

export default function VkusnoTochkaDemo() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    "Меню", "Звёздное комбо", "Стикермания", "Кафе", "Кидз Комбо",
    "Качество", "Мой Бонус", "Мы на карте", "Новости", "О нас"
  ];

  const menuCategories = [
    "Новинки", "Только в Доставке", "Комбо", "Сеты и пары", "Бургеры и роллы", "Картофель"
  ];

  // Массив настоящих товаров Вкусно и точка
  const productsList = [
    { name: "Комбо Олеси Иванченко", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/c61/qqwcatdr1zqavh8cqkxsqcgz6g5errvg/large.png", price: "от 459 ₽" },
    { name: "Комбо Юрия Стоянова", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/9fb/amrc0i4uzp6k86gkqayie79vp8eiqvxv/large.png", price: "от 459 ₽" },
    { name: "Тройной Фреш", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/8ce/k0grk23holarvxq80y14vmcghep7n5h2/large.png", price: "от 285 ₽" },
    { name: "Картофель фри с сыром и беконом", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/c37/xtdno00jw2w7wsudbha6mga8otqu48qt/large.png", price: "от 229 ₽" },
    { name: "Эспрессо-тоник Гранат", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/50b/kmjuo99a35lycx1toxy9fz3432d0qm2a/large.png", price: "от 199 ₽" },
    { name: "Айс Матча Кокос", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/a89/rqr5s7mmp5phpd3ozl38hxrfz7m85dka/large.png", price: "от 229 ₽" },
    { name: "Бабл-ти Ананас-лемонграсс", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/a16/cbjdcpnz5xrs76t7yx51uvk78dm7a0mr/large.png", price: "от 279 ₽" },
    { name: "Лимонад Дольче манго", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/031/3nt8segq83xyfbb7slnyyufe23iaozm7/large.png", price: "от 145 ₽" },
    { name: "Санрайз Дольче манго", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/afb/vqtwgodhrtor2a4po4l4jyi99433nl56/large.png", price: "от 175 ₽" },
    { name: "Бамбл кофе", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/1e7/k5mwgqtru9voz7iqztyxrrt3qdhg23df/large.png", price: "от 183 ₽" },
    { name: "Молочный коктейль Черешня", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/af7/eg1o1frfbs261zz63oenjtx41qxtq922/large.png", price: "от 139 ₽" },
    { name: "Айс Де Люкс Ананас-питахайя", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/6a9/a344hntkn0ipx13xho78uii7e60xbovr/large.png", price: "от 159 ₽" },
    { name: "Мороженое Маракуйя с косточкой", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/544/smws190n1a9ghjlf4nptlspqg98qokj1/large.png", price: "от 119 ₽" },
    { name: "Пирожное «Ягодный космос»", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/9d1/y7esqh79jysjtcd99dj22twe7li6v6rd/large.png", price: "от 235 ₽" },
    { name: "Кидз Комбо обед с игрушкой", image: "https://vkusnoitochka.ru/resize/290x286/upload/iblock/b15/u6c4iz0vaaisldyh8swhpymeoo1rauvg/large.png", price: "от 329 ₽" }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] pb-20">

      {/* =========================================
          ШАПКА (ПК)
      ========================================= */}
      <header className="hidden md:block border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between py-4">

            <div className="flex items-center gap-8 lg:gap-12">
              <div className="flex shrink-0 items-center">
                <Image
                  src="/image_vkusno_tochka/vkusno-i-tochka-logo.svg"
                  alt="Вкусно — и точка"
                  width={385}
                  height={100}
                  className="w-[180px] lg:w-[220px] h-auto object-contain"
                  priority
                />
              </div>

              <div className="flex items-center gap-4 lg:gap-6 text-sm font-medium whitespace-nowrap">
                <button className="flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors">
                  <MapPin className="w-4 h-4 text-[#FF7A00]" />
                  <span>Москва</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors">
                  <Search className="w-4 h-4 text-[#FF7A00]" />
                  <span>Поиск</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-[#FF7A00] transition-colors">
                  <Smartphone className="w-4 h-4 text-[#FF7A00]" />
                  <span>Приложение</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button className="px-6 py-2.5 bg-[#f0f0f0] hover:bg-[#e4e4e4] rounded-full text-sm font-bold transition-colors">
                Войти
              </button>
            </div>

          </div>

          <nav className="flex items-center gap-6 py-3 text-[15px] font-medium overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] whitespace-nowrap border-t border-gray-50">
            {navLinks.map((link, i) => (
              <a key={i} href="#" className="hover:text-[#FF7A00] transition-colors">
                {link}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* =========================================
          ШАПКА (Мобильная)
      ========================================= */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4 w-1/3">
          <button aria-label="Меню"><Menu className="w-7 h-7 text-[#FF7A00]" /></button>
          <button aria-label="Поиск"><Search className="w-6 h-6 text-[#FF7A00]" /></button>
        </div>

        <div className="w-1/3 flex justify-center items-center shrink-0">
          <Image
            src="/image_vkusno_tochka/vkusno-i-tochka-logo.svg"
            alt="Вкусно — и точка"
            width={200}
            height={60}
            className="w-[130px] h-auto object-contain"
            priority
          />
        </div>

        <div className="w-1/3"></div>
      </header>

      <main className="container mx-auto px-4 max-w-6xl pt-3 md:pt-8 space-y-6 md:space-y-12">

        {/* =========================================
            ЕДИНАЯ КАРУСЕЛЬ БАННЕРОВ
        ========================================= */}
        <div className="relative group">
          <button onClick={() => scrollCarousel('left')} className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full hidden md:flex items-center justify-center hover:bg-gray-50 transition-colors z-20 shadow-md">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button onClick={() => scrollCarousel('right')} className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-gray-200 rounded-full hidden md:flex items-center justify-center hover:bg-gray-50 transition-colors z-20 shadow-md">
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          <div
            ref={carouselRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth"
          >

            {/* 1. БАННЕР АЛЬФА-БАНКА (Картинка с анимированной кнопкой поверх) */}
            <Link
              href="/vkusno-tochka/form"
              className="w-[92vw] md:w-full shrink-0 snap-center rounded-2xl md:rounded-3xl relative overflow-hidden bg-gray-100 aspect-[3/1] block hover:opacity-[0.98] transition-all cursor-pointer shadow-sm group/banner"
            >
              <img
                src="/image_vkusno_tochka/banner_vkusno_tochka.png"
                alt="Кэшбэк до 25% с Альфа-Банком"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />

              {/* Плавно анимированная красная кнопка (3 размера: мобилка, iPad, ПК) */}
              <div className="absolute bottom-2.5 left-[22px] md:bottom-6 md:left-10 lg:bottom-12 lg:left-16 bg-[#EF3124] text-white px-3 py-1.5 md:px-5 md:py-2.5 lg:px-8 lg:py-3.5 rounded-full font-bold text-[8px] md:text-sm lg:text-lg shadow-lg transition-all duration-500 ease-out group-hover/banner:bg-[#d92a1f] group-hover/banner:scale-105 group-hover/banner:-translate-y-1 group-hover/banner:shadow-[0_10px_25px_rgba(239,49,36,0.5)] will-change-transform">
                Оформить карту
              </div>
            </Link>

            {/* 2. БАННЕР ВКУСНО И ТОЧКА (Космос) */}
            <div className="w-[92vw] md:w-full shrink-0 snap-center rounded-2xl md:rounded-3xl relative overflow-hidden bg-gray-100 aspect-[3/1]">
              <img
                src="https://vkusnoitochka.ru/upload/iblock/9c3/t1myuikaetm6nds7n3tm94g3uc22xtk7/SITEn_CosmosCombo2026_2400x800.jpg.jpg"
                alt="Космос Комбо"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* 3. БАННЕР ВКУСНО И ТОЧКА (Звездное) */}
            <div className="w-[92vw] md:w-full shrink-0 snap-center rounded-2xl md:rounded-3xl relative overflow-hidden bg-gray-100 aspect-[3/1]">
              <img
                src="https://vkusnoitochka.ru/upload/iblock/a82/hlykwquyx3nsjbnt4pr1depwrtdamzf2/SITEn_Starcombo2026meal_2400x800.jpg.jpg"
                alt="Звездное Комбо"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* 4. БАННЕР ВКУСНО И ТОЧКА (Напитки) */}
            <div className="w-[92vw] md:w-full shrink-0 snap-center rounded-2xl md:rounded-3xl relative overflow-hidden bg-gray-100 aspect-[3/1]">
              <img
                src="https://vkusnoitochka.ru/upload/iblock/e86/a8qsa5n1thoo5b1h94i62exrjclbk9tw/SITEn_Summerdrinks2026_6product_-_2_.jpg"
                alt="Летние напитки"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

          </div>
        </div>

        {/* =========================================
            БЛОК ПОДПИСКИ
        ========================================= */}
        <div className="bg-[#FF7A00] rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center md:items-center justify-between gap-4 md:gap-6 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
              <Mail className="w-6 h-6 md:w-7 md:h-7 text-[#FF7A00]" />
            </div>
            <div className="pt-0.5">
              <h3 className="text-lg md:text-xl font-black text-white leading-tight mb-0.5">Промокоды для подписчиков!</h3>
              <p className="text-white/90 text-xs md:text-sm font-medium">Акции и скидки в email-рассылке</p>
            </div>
          </div>

          <div className="w-full md:w-[350px] flex flex-col gap-2">
            <div className="relative w-full">
              <input
                type="email"
                placeholder="Введите email"
                className="w-full h-10 md:h-12 pl-4 pr-[105px] bg-white rounded-full outline-none text-xs md:text-sm text-[#1a1a1a] shadow-inner placeholder:text-gray-400"
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 bg-[#f0f0f0] hover:bg-[#e4e4e4] text-[#1a1a1a] rounded-full text-[11px] md:text-xs font-bold transition-colors">
                Подписаться
              </button>
            </div>
            <p className="text-[9px] md:text-[10px] text-white/90 leading-tight px-1 text-center md:text-left">
              Нажимая «Подписаться», ты даешь <span className="underline cursor-pointer hover:text-white transition-colors">согласие</span> на обработку персональных данных
            </p>
          </div>
        </div>

        {/* =========================================
            СЕКЦИЯ: ПРИХОДИ К НАМ
        ========================================= */}
        <div className="pt-2">
          <div className="flex items-center gap-3 mb-5 md:mb-6">
            <div className="w-8 h-10 bg-[#00573D] rounded-t-full rounded-b-full flex items-center justify-center relative">
               <div className="w-3 h-3 bg-[#FF7A00] rounded-full absolute top-2"></div>
            </div>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight">Приходи к нам!</h2>
          </div>

          <div className="bg-[#f8f8f8] rounded-2xl md:rounded-3xl p-4 md:p-6 flex items-center justify-between mb-8">
             <div>
                <p className="text-[11px] md:text-xs text-gray-500 mb-0.5">Меню твоего города</p>
                <p className="text-base md:text-lg font-medium">Москва</p>
             </div>
             <button className="px-5 md:px-6 py-2.5 bg-white border border-gray-200 rounded-full text-[13px] md:text-sm font-medium hover:bg-gray-50 transition-colors">
               Выбрать
             </button>
          </div>
        </div>

        {/* =========================================
            СЕКЦИЯ: НАШЕ МЕНЮ
        ========================================= */}
        <div>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-5 md:mb-6">Наше меню</h2>

          <div className="flex items-center gap-2 md:gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-4 mb-2 md:mb-4">
            {menuCategories.map((cat, i) => (
              <button
                key={i}
                className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[13px] md:text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-[#f0f0f0] text-black' : 'bg-transparent text-gray-600 hover:bg-gray-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Вывод списка товаров через .map() */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
            {productsList.map((item, index) => (
              <div
                key={index}
                className="bg-[#fcfcfc] rounded-2xl md:rounded-3xl p-3 md:p-4 flex flex-col hover:shadow-lg transition-shadow cursor-pointer border border-gray-50 group"
              >
                <div className="relative w-full aspect-square mb-3 md:mb-4 bg-white rounded-xl md:rounded-2xl flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-[85%] h-[85%] object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300 will-change-transform"
                  />
                </div>
                <h3 className="text-[13px] md:text-[15px] font-medium text-center mb-4 md:mb-6 leading-tight line-clamp-2">
                  {item.name}
                </h3>
                <div className="mt-auto text-center md:text-left">
                  <p className="text-base md:text-lg font-black">{item.price}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </main>
    </div>
  );
}