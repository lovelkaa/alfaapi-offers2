"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, Gift, Heart, Star } from "lucide-react";

// 1. Обновленный массив слайдов с видео и постерами
const slides = [
  {
    id: 0,
    type: "alfa-bank",
    title: "Кешбэк по картам Альфа-Банка",
    subtitle: "до 20%",
    buttonText: "ОФОРМИТЬ КАРТУ",
  },
  {
    id: 1,
    type: "video",
    videoUrl: "https://vcdn.goldapple.ru/p/mpb/692fe6656868e0dbceb3a550/3639326665363635363836386530646263656233613535308de323d6cd3cc0c.mp4",
    imageUrl: "https://pcdn.goldapple.ru/p/mpb/363863373037643234613435336630613764646338336464/web/5f6d61696e5061676542616e6e65728de323d65f7e0dafullhd.webp",
  },
  {
    id: 2,
    type: "video",
    videoUrl: "https://vcdn.goldapple.ru/p/mpb/69c57dbd9f6ac5eaffda46bc/3639633537646264396636616335656166666461343662638de8b673a910d83.mp4",
    imageUrl: "https://pcdn.goldapple.ru/p/mpb/363963353764343439663661633565616666646134366166/web/5f6d61696e5061676542616e6e65728de8b672e753f3efullhd.webp",
  },
  {
    id: 3,
    type: "video",
    videoUrl: "https://vcdn.goldapple.ru/p/mpb/69037e1e1a07e70441ceb237/3639303337653165316130376537303434316365623233378de17c567a253b1.mp4",
    imageUrl: "https://pcdn.goldapple.ru/p/mpb/363930333765313031613037653730343431636562323330/web/5f6d61696e5061676542616e6e65728de17c55fb817f1fullhd.webp",
  },
];

// Alfa-Bank Logo Component
function AlfaBankLogo({ className = "", size = 60 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120" fill="none" className={className}>
      <g transform="translate(12, 14) scale(0.7)">
        <path
          d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4z M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </g>
    </svg>
  );
}

// Golden Apple Logo
function GoldenAppleLogo({ className = "", size = 200 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="23 26 60 54" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M79.6222 30.9628V27.265l-14.6435-4.9701-10.3037 5.3037a18.355 18.355 0 0 0-6.3599 5.6542c-1.8616-.6616-4.1305-.3958-6.4221.7576l-10.2585 5.1567v3.5225l13.0706 4.5856v.441c-.9846.1907-1.9372.52-2.8291.9782L31.6175 53.851v3.5396l2.8292.9951-2.8292 1.2383v3.8335l12.2954 4.3142a10.6055 10.6055 0 0 1-2.0143 1.3457l-10.298 5.1736v3.8788l14.3097 4.987.1811.0621.1358-.0678 10.315-5.1849a18.4236 18.4236 0 0 0 6.3599-5.6542c1.8616.6615 4.1248.3958 6.4221-.7577l10.2584-5.1566v-3.8335l-.2263-.0849-12.7028-4.5742v-.0622a10.7537 10.7537 0 0 0 2.7046-.9556l10.2359-5.1509v-3.9071l-.1132-.0679-2.3652-.8537 2.484-1.2496v-3.6752h-.0736l-12.3463-4.382a10.6252 10.6252 0 0 1 2.1502-1.4475l10.2923-5.1906Zm-37.3445 3.7996c2.2011-1.1308 4.3456-1.323 6.0374-.6106l.3112.13 10.7111 3.7035a10.3736 10.3736 0 0 0-3.1234 1.0291l-9.8227 4.9361L33.1 39.3819l9.1777-4.6195ZM61.9741 63.254v-.3845a12.4304 12.4304 0 0 1 .8714-4.3764 6.5655 6.5655 0 0 1 .6959 3.1664v.3845a12.3685 12.3685 0 0 1-.877 4.3763 6.6966 6.6966 0 0 1-.6959-3.1663m1.5956-15.877a12.4327 12.4327 0 0 1-.877 4.3707 6.6727 6.6727 0 0 1-.696-3.1607v-.3902a12.4308 12.4308 0 0 1 .894-4.3763 6.6574 6.6574 0 0 1 .696 3.1607l-.017.3958Zm-4.7416 5.0096-13.2856-4.6082v-.1866l.4187.1527.1188.0452 10.5527-5.2471a5.594 5.594 0 0 1 3.8589-.6276 18.2752 18.2752 0 0 0-1.8785 7.6671v.5145a11.9614 11.9614 0 0 0 .215 2.3069M32.4663 42.1242v-2.0694l13.4893 4.6364v2.1712l-13.4893-4.7382Zm9.7831 7.3505a9.5783 9.5783 0 0 1 2.8292-.9499l12.8555 4.4781a11.3204 11.3204 0 0 0-1.754.7124l-9.9359 4.9927-13.229-4.6025 9.2342-4.6308Zm-9.8001 7.3504V54.767l13.4893 4.6986v2.0808l-13.4893-4.7213Zm3.0894 1.962 10.6036 3.6753.1811-.0735 10.281-5.168a6.025 6.025 0 0 1 3.2762-.7294 11.9956 11.9956 0 0 1-3.6553 2.9629l-10.0151 5.0378-13.1838-4.5742 2.5123-1.1309Zm-3.1007 4.105V60.506l13.4723 4.7439v2.3521L32.438 62.8921ZM45.9103 82.269l-13.4836-4.6929v-2.4427l13.4893 4.693-.0057 2.4426Zm-12.8442-7.7858 9.1946-4.6251a11.7537 11.7537 0 0 0 2.5462-1.7698l1.1317.3958.1811.0622.1018-.0509 10.349-5.2019a15.4624 15.4624 0 0 0 2.2237-1.3852 14.3587 14.3587 0 0 0-.1924 2.3238v.5089c0 2.3691.6111 4.3538 1.7767 5.756a12.3835 12.3835 0 0 1-4.1589 3.5904l-9.9189 4.987-13.2346-4.5912Zm33.859-13.5022v-.5202a12.6646 12.6646 0 0 0-.1018-1.6284l11.5088 4.1445-9.4209 4.7382a5.6619 5.6619 0 0 1-3.7345.6559 18.1719 18.1719 0 0 0 1.7484-7.39Zm11.5428-12.7276-9.5341 4.7891a5.9795 5.9795 0 0 1-3.2761.7294 12.145 12.145 0 0 1 3.6495-2.9628l6.7899-3.3926 2.3708.8369Zm.0396-5.7956-9.5284 4.7948a14.41 14.41 0 0 0-2.2237 1.3853 15.0108 15.0108 0 0 0 .1867-2.3239v-.5202c0-2.4596-.6507-4.4895-1.9012-5.903a15.3723 15.3723 0 0 1 1.4428-1.6623l12.0238 4.2293Zm-15.8431-4.2124-13.5119-4.676a17.3554 17.3554 0 0 1 5.9242-5.2358l9.9981-5.1397 13.5063 4.5799-9.5624 4.8061a18.4417 18.4417 0 0 0-6.3543 5.6542"
        fill="currentColor"
      />
    </svg>
  );
}

// Red Alfa-Bank Card Component
function AlfaCard({ className = "" }: { className?: string }) {
  const maskSvg = `
    <svg width="100%" height="100%" viewBox="0 0 224 340" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <mask id="cutout-mask">
          <rect width="224" height="340" fill="white"/>
          <g transform="translate(85, 130) scale(0.6)">
            <path
              fill="black"
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4C29.9,54.4,29.9,54.4,29.9,54.4z M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8C57,12.8,57,12.8,57,12.8z"
            />
          </g>
        </mask>
      </defs>
      <rect width="224" height="340" fill="#EF4444" mask="url(#cutout-mask)"/>
    </svg>
  `;

  return (
    <div className={`relative w-44 h-64 md:w-52 md:h-80 lg:w-56 lg:h-[340px] rounded-2xl shadow-2xl overflow-hidden ${className}`}>
      <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: maskSvg }} />
    </div>
  );
}

// Alfa-Bank Slide Component (обновленный с фирменным цветом #DCFF00)
function AlfaBankSlide({ isAnimating }: { isAnimating: boolean }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background - Dark with #DCFF00 accents */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black">
        {/* Neon shimmer effects */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-20 w-64 h-64 bg-[#DCFF00]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#DCFF00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-[#DCFF00]/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>

        {/* Neon diagonal stripes */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full"
               style={{
                 backgroundImage: 'repeating-linear-gradient(45deg, #DCFF00 0, #DCFF00 1px, transparent 0, transparent 50%)',
                 backgroundSize: '30px 30px'
               }} />
        </div>
      </div>

      {/* Floating Golden Apple elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 left-10 animate-bounce opacity-60" style={{ animationDuration: '3s' }}>
          <GoldenAppleLogo size={30} />
        </div>
        <div className="absolute bottom-20 left-20 animate-bounce opacity-40" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
          <GoldenAppleLogo size={24} />
        </div>
        <div className="absolute top-1/3 right-16 animate-bounce opacity-50" style={{ animationDuration: '2.8s', animationDelay: '1s' }}>
          <GoldenAppleLogo size={28} />
        </div>

        {/* Sparkles */}
        <Sparkles className="absolute top-20 right-32 text-[#DCFF00]/60 w-6 h-6 animate-pulse" />
        <Star className="absolute bottom-32 right-40 text-[#DCFF00]/40 w-5 h-5 animate-pulse" style={{ animationDelay: '0.7s' }} />
        <Sparkles className="absolute top-1/2 left-32 text-[#DCFF00]/40 w-4 h-4 animate-pulse" style={{ animationDelay: '1.2s' }} />
      </div>

      {/* Content container */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between max-w-7xl gap-8">

          {/* Left side - Logo and text */}
          <div className={`flex-1 text-white transform transition-all duration-700 text-center lg:text-left ${isAnimating ? 'opacity-0 -translate-x-10' : 'opacity-100 translate-x-0'}`}>
            {/* Combined logos - Alfa-Bank + Golden Apple */}
            <div className="mb-4 md:mb-6 flex items-center justify-center lg:justify-start gap-3 md:gap-4">
              <AlfaBankLogo className="text-red-500" size={50} />
              <span className="text-2xl md:text-3xl text-[#DCFF00]/60 font-light">×</span>
              <GoldenAppleLogo size={45} />
            </div>

            {/* Main heading */}
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 leading-tight text-white">
              Кешбэк по картам
            </h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 leading-tight text-[#DCFF00]">
              Альфа-Банка
            </h2>

            {/* Subtitle about collaboration */}
            <p className="text-sm md:text-base text-[#DCFF00]/70 mb-4 md:mb-6">
              в Золотом Яблоке
            </p>

            {/* Cashback percentage */}
            <div className="flex items-baseline gap-2 mb-4 md:mb-6 justify-center lg:justify-start">
              <span className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-[#DCFF00]/40 to-white bg-clip-text text-transparent">
                до 20%
              </span>
            </div>

            {/* CTA Button -> ВЕДЕТ НА НОВУЮ СТРАНИЦУ */}
            <Link href="/apply">
              <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 md:px-8 py-3 md:py-4 text-sm font-bold tracking-wider hover:from-red-600 hover:to-red-700 transition-all inline-flex items-center gap-2 rounded-lg shadow-lg shadow-red-500/30">
                ОФОРМИТЬ КАРТУ
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </Link>

          </div>

          {/* Right side - Red Alfa-Bank Card with floating widgets */}
          <div className={`flex-1 relative flex items-center justify-center transform transition-all duration-700 ${isAnimating ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'}`}>
            {/* Main Card */}
            <div className="relative">
              {/* Card shadow */}
              <div className="absolute inset-0 bg-red-900/40 blur-3xl transform translate-y-6 scale-95" />

              {/* Red Alfa-Bank Card */}
              <div className="animate-float">
                <AlfaCard />
              </div>

              {/* Floating widgets around the VERTICAL card */}
              <div className="absolute top-4 -left-4 md:-left-20 bg-zinc-900/90 backdrop-blur-sm rounded-2xl p-2 md:p-3 shadow-xl animate-bounce border border-[#DCFF00]/30"
                   style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-[#DCFF00]/10 rounded-xl flex items-center justify-center">
                    <Sparkles size={18} className="text-[#DCFF00]" />
                  </div>
                  <div className="hidden md:block">
                    <div className="text-[10px] text-zinc-400">Косметика</div>
                    <div className="text-sm font-bold text-[#DCFF00]">20%</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/3 -right-4 md:-right-24 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-2 md:p-3 shadow-xl animate-bounce border border-rose-200/50"
                   style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl flex items-center justify-center">
                    <Heart size={18} className="text-rose-500" />
                  </div>
                  <div className="hidden md:block">
                    <div className="text-[10px] text-rose-600">Парфюмерия</div>
                    <div className="text-sm font-bold text-rose-500">15%</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-8 -left-4 md:-left-16 bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-2 md:p-3 shadow-xl animate-bounce border border-purple-200/50"
                   style={{ animationDuration: '2.8s', animationDelay: '1s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl flex items-center justify-center">
                    <Gift size={18} className="text-purple-600" />
                  </div>
                  <div className="hidden md:block">
                    <div className="text-[10px] text-purple-600">Подарки</div>
                    <div className="text-sm font-bold text-purple-500">10%</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 md:-right-8 bg-[#DCFF00] text-black rounded-full w-12 h-12 md:w-14 md:h-14 flex items-center justify-center shadow-xl shadow-[#DCFF00]/40 animate-bounce"
                   style={{ animationDuration: '2s' }}>
                <span className="text-base md:text-lg font-black">20%</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom neon line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#DCFF00]/50 to-transparent" />
    </div>
  );
}

// 2. Видео заполняет весь экран
function VideoSlide({ videoUrl, imageUrl }: { videoUrl: string; imageUrl: string }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-black flex items-center justify-center">
      <video
        className="absolute inset-0 w-full h-full object-cover object-[15%_center] md:object-center"
        src={videoUrl}
        poster={imageUrl}
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  );
}

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setIsAnimating(false);
      }, 300);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsAnimating(false);
    }, 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setIsAnimating(false);
    }, 300);
  };

  const renderSlide = (slide: typeof slides[0], index: number) => {
    const isActive = index === currentSlide;

    if (slide.type === "alfa-bank") {
      return <AlfaBankSlide isAnimating={isAnimating && isActive} />;
    }

    if (slide.type === "video" && slide.videoUrl && slide.imageUrl) {
      return <VideoSlide videoUrl={slide.videoUrl} imageUrl={slide.imageUrl} />;
    }

    return null;
  };

  const getDotsColor = () => {
    const currentType = slides[currentSlide].type;
    if (currentType === "alfa-bank" || currentType === "video") {
      return { active: "bg-white", inactive: "bg-white/40" };
    }
    return { active: "bg-black", inactive: "bg-gray-400" };
  };

  const dotsColor = getDotsColor();

  return (
    <section className="relative w-full h-[480px] md:h-[520px] overflow-hidden">
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {renderSlide(slide, index)}
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} strokeWidth={1.5} className="md:w-6 md:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight size={20} strokeWidth={1.5} className="md:w-6 md:h-6" />
      </button>

      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentSlide(index);
                  setIsAnimating(false);
                }, 300);
              }
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? `${dotsColor.active} w-6`
                : `${dotsColor.inactive} w-2 hover:w-3`
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}