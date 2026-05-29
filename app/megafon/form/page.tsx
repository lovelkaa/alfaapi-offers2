"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, ChevronRight, CreditCard, ShoppingBag, WalletCards } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { SmsVerificationSection } from "../form-sections/SmsVerificationSection";
import { MegafonDeliverySection } from "../form-sections/MegafonDeliverySection";
import { SuccessSection } from "../form-sections/SuccessSection";
import { PromoTermsBanner } from "../form-sections/PromoTermsBanner";

type FormStep = "form" | "sms" | "delivery" | "success";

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

const cashbackSteps = [
  {
    icon: CreditCard,
    title: "Оформите карту",
    text: "Заполните короткую анкету за 2 минуты и сразу получите карту.",
  },
  {
    icon: ShoppingBag,
    title: "Оплатите покупку",
    text: "Выберите товары на сайте или в салоне МегаФон<br />и оплатите их картой Альфа-Банка.",
  },
  {
    icon: WalletCards,
    title: "Получите кэшбэк",
    text: "Следите за начислением в приложении банка:<br />«Выгода» → «Кэшбэк».",
  },
];

const formProducts = [
  {
    id: "debit",
    title: "Дебетовая карта",
    description: "Классическая карта с повышенным кэшбэком до 25%",
    required: true,
  },
  {
    id: "kids",
    title: "Детская карта",
    description: "Для юных покупателей с контролем от родителей",
  },
  {
    id: "sticker",
    title: "Платёжный стикер",
    description: "Удобная оплата без карты — наклей и плати",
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

function MiniAlfaCard() {
  return (
    <div className="relative h-[55px] w-full shrink-0 md:h-[65px]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 origin-center -translate-x-1/2 -translate-y-1/2 scale-[0.22] md:scale-[0.28]">
        <div className="relative h-64 w-44 overflow-hidden rounded-3xl shadow-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)] md:h-80 md:w-52 lg:h-[340px] lg:w-56">
          <div className="absolute inset-0">
            <svg width="100%" height="100%" viewBox="0 0 224 340" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <mask id="megafon-alfa-card-cutout-mask">
                  <rect width="224" height="340" fill="white" />
                  <g transform="translate(85, 130) scale(0.6)">
                    <path
                      fill="black"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0,128.2v-17.5h83.7v17.5H0z M29.9,54.4h23.3L42.1,19.3h-0.4L29.9,54.4C29.9,54.4,29.9,54.4,29.9,54.4z M57,12.8l24.7,74.1H63.5l-5.5-17.6h-33l-6,17.6H1.7l25.9-74.1C30.1,5.6,33.1,0,42.5,0S54.7,5.7,57,12.8C57,12.8,57,12.8,57,12.8z"
                    />
                  </g>
                </mask>
              </defs>
              <rect width="224" height="340" fill="#EF3124" rx="24" ry="24" mask="url(#megafon-alfa-card-cutout-mask)" />
            </svg>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}

function ProductVisual({ id, title }: { id: string; title: string }) {
  if (id === "debit") {
    return <MiniAlfaCard />;
  }

  if (id === "kids") {
    return (
      <div className="relative h-[55px] w-[70px] shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)] sm:h-[60px] sm:w-[75px] md:h-[100px] md:w-[145px]">
        <Image src="/cards/kids-card.svg" alt={title} fill className="object-contain" />
      </div>
    );
  }

  return (
    <div className="relative h-[45px] w-[30px] shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)] sm:h-[48px] sm:w-[32px] md:h-[65px] md:w-[45px]">
      <Image src="/cards/sticker.svg" alt={title} fill className="object-contain" />
    </div>
  );
}

function PersonIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}

function OptionIcon({ type, className = "" }: { type: "person" | "check" | "x"; className?: string }) {
  if (type === "check") {
    return (
      <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }

  if (type === "x") {
    return (
      <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    );
  }

  return <PersonIcon className={className} />;
}

function SelectableFormOption({
  label,
  selected,
  onClick,
  icon = "person",
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: "person" | "check" | "x";
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`relative flex min-h-[4.5rem] w-full touch-manipulation items-center justify-between overflow-hidden rounded-2xl border-2 p-3 transition-all duration-300 sm:h-20 sm:p-5 ${
        selected
          ? "border-[#55b95a] bg-[#55b95a] text-white shadow-[0_8px_16px_rgba(85,185,90,0.22)]"
          : "border-neutral-200 bg-white text-[#1a1a1a] hover:border-[#55b95a]"
      }`}
    >
      <span className="relative z-10 flex items-center gap-3 sm:gap-4">
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center transition-colors sm:h-10 sm:w-10 ${selected ? "text-white" : "text-neutral-500"}`}>
          <OptionIcon type={icon} className="h-6 w-6" />
        </span>
        <span className="select-none text-xs font-bold uppercase tracking-tight sm:text-sm">{label}</span>
      </span>
      <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors sm:h-8 sm:w-8 ${selected ? "border-white bg-transparent" : "border-neutral-200"}`}>
        {selected && <Check className="h-4 w-4 text-white sm:h-5 sm:w-5" strokeWidth={3} />}
      </span>
    </button>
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

        <form className="relative hidden h-10 min-w-0 flex-1 md:block" onSubmit={(e) => e.preventDefault()}>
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

export default function MegafonAlfaApplyPage() {
  const [step, setStep] = useState<FormStep>("form");
  const [selectedOptionalProducts, setSelectedOptionalProducts] = useState<Record<string, boolean>>({});
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [selectedCitizenship, setSelectedCitizenship] = useState<string | null>(null);
  const [noPatronymic, setNoPatronymic] = useState(false);
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (step === "success") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    if (step !== "sms" && step !== "delivery") return;

    requestAnimationFrame(() => {
      document.getElementById("application-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, [step]);

  const toggleOptionalProduct = (productId: string) => {
    if (productId === "debit") return;

    setSelectedOptionalProducts((current) => ({
      ...current,
      [productId]: !current[productId],
    }));
  };

  const toggleGender = (gender: string) => {
    setSelectedGender((current) => (current === gender ? null : gender));
  };

  const toggleCitizenship = (citizenship: string) => {
    setSelectedCitizenship((current) => (current === citizenship ? null : citizenship));
  };

  const formatPhone = (value: string) => {
    let numbers = value.replace(/\D/g, "");
    if (!numbers) return "";

    if (numbers.startsWith("7") || numbers.startsWith("8")) {
      numbers = numbers.slice(1);
    }

    if (numbers.length === 0) return "";
    if (numbers.length <= 3) return `+7 (${numbers}`;
    if (numbers.length <= 6) return `+7 (${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    if (numbers.length <= 8) return `+7 (${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6)}`;
    return `+7 (${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 8)}-${numbers.slice(8, 10)}`;
  };

  const formatDate = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length === 0) return "";
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 4) return `${numbers.slice(0, 2)}.${numbers.slice(2)}`;
    return `${numbers.slice(0, 2)}.${numbers.slice(2, 4)}.${numbers.slice(4, 8)}`;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!selectedGender) newErrors.gender = "Выберите пол";
    if (!selectedCitizenship) newErrors.citizenship = "Укажите гражданство";

    const nameParts = fullName.trim().split(/\s+/);
    if (!fullName.trim()) {
      newErrors.fullName = "Введите ФИО";
    } else if (nameParts.length < 2) {
      newErrors.fullName = "Введите фамилию и имя";
    } else if (nameParts.length === 2 && !noPatronymic) {
      newErrors.fullName = "Укажите отчество или галочку «Без отчества»";
    }

    if (!birthDate) {
      newErrors.birthDate = "Введите дату рождения";
    } else if (birthDate.length !== 10) {
      newErrors.birthDate = "Введите полную дату (ДД.ММ.ГГГГ)";
    } else {
      const [day, month, year] = birthDate.split(".").map(Number);
      const dateObj = new Date(year, month - 1, day);
      const now = new Date();

      if (dateObj.getFullYear() !== year || dateObj.getMonth() !== month - 1 || dateObj.getDate() !== day) {
        newErrors.birthDate = "Некорректная дата";
      } else if (dateObj > now) {
        newErrors.birthDate = "Дата рождения не может быть в будущем";
      } else if (year < 1900) {
        newErrors.birthDate = "Проверьте год рождения";
      } else {
        let age = now.getFullYear() - dateObj.getFullYear();
        const m = now.getMonth() - dateObj.getMonth();
        if (m < 0 || (m === 0 && now.getDate() < dateObj.getDate())) {
          age--;
        }
        if (age < 18) {
          newErrors.birthDate = "Оформление доступно только с 18 лет";
        }
      }
    }

    if (!phone) {
      newErrors.phone = "Введите номер телефона";
    } else if (phone.length < 18) {
      newErrors.phone = "Введите полный номер";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCitizenship === "no") return;

    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStep("sms");
      }, 1500);
    }
  };

  if (step === "success") {
    return (
      <main className="min-h-screen bg-[#f3f5f7] text-[#333333]">
        <MegafonHeader />
        <SuccessSection />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f5f7] text-[#333333]">
      <MegafonHeader />

      <section className="mx-auto max-w-[1440px] px-4 pb-6 pt-5 md:px-10 2xl:px-0">
        <div className="mb-5 flex items-center gap-2 text-xs font-medium leading-4 text-[#6c7480]">
          <Link href="/megafon">Главная</Link>
          <ChevronRight className="h-4 w-4" />
          <span>Акции</span>
          <ChevronRight className="h-4 w-4" />
          <span className="text-[#1f2933]">Кэшбэк от Альфа-Банка</span>
        </div>

        <div className="relative overflow-hidden rounded-[24px] shadow-sm">
          <Image
            src="/megafon-alfa/banner-cashback-15-form-v3.png"
            alt="Кешбэк 15% от Альфа-Банка"
            width={4320}
            height={945}
            priority
            sizes="100vw"
            className="block h-auto w-full"
          />
          <Link
            href="#application-form"
            className="absolute bottom-2.5 left-[82px] rounded-full bg-[#EF3124] px-3 py-1.5 text-[8px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#d92a1f] hover:shadow-[0_10px_25px_rgba(239,49,36,0.45)] md:bottom-6 md:left-[100px] md:px-5 md:py-2.5 md:text-sm lg:bottom-12 lg:left-[124px] lg:px-8 lg:py-3.5 lg:text-lg"
          >
            Оформить карту
          </Link>
        </div>
      </section>

      <PromoTermsBanner />

      <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-3 md:px-10 2xl:px-0">
        <div className="mb-5">
          <h1 className="text-[28px] font-bold leading-9 text-[#333333] md:text-[32px] md:leading-10">Как получить кэшбэк:</h1>
          <p className="mt-3 max-w-3xl text-[18px] font-medium leading-7 text-[#333333]">
            Оформите карту за 2 минуты и сразу же оплачивайте товары и получайте кэшбэк!
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {cashbackSteps.map((cashbackStep, index) => {
            const Icon = cashbackStep.icon;

            return (
              <article key={cashbackStep.title} className="relative min-h-[204px] rounded-[18px] bg-white p-5 pt-6 shadow-[0_8px_18px_rgba(81,108,176,0.12)]">
                <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-[16px] bg-[#e7f8ea] text-[#4bb95f]">
                  <Icon className="h-6 w-6" />
                </div>

                <div className="mb-5 flex h-12 items-center">
                  <span className="text-[42px] font-bold leading-none text-[#b9e8aa]">{index + 1}</span>
                </div>
                <h2 className="text-[17px] font-bold leading-6 text-[#333333]">{cashbackStep.title}</h2>
                <p className="mt-2 text-[15px] font-normal leading-6 text-[#4f5965]" dangerouslySetInnerHTML={{ __html: cashbackStep.text }} />
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="application-form"
        className={cn(
          "relative scroll-mt-36 bg-[rgb(248,248,248)] px-4 py-14 md:scroll-mt-48 md:px-10 md:py-20 2xl:px-0",
          (step === "sms" || step === "delivery") &&
            "flex min-h-[calc(100svh-7rem)] flex-col justify-center py-10 md:min-h-[calc(100svh-11rem)] md:py-12",
        )}
      >
        <div className="mx-auto w-full max-w-[1600px]">
          {step !== "sms" && (
            <div className="mb-10 text-center">
              <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-tight text-[#1a1a1a] md:text-[42px]">
                {step === "delivery" ? (
                  <>Закажите доставку</>
                ) : (
                  <>
                    Оформите карту<br className="hidden md:block" /> за 2 минуты
                  </>
                )}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-[16px] font-medium leading-7 text-neutral-500 md:text-[18px]">
                {step === "delivery"
                  ? "Выберите адрес и время — карта будет доставлена бесплатно"
                  : "Заполните анкету и мы доставим карту бесплатно в любую точку города"}
              </p>
            </div>
          )}

          {step === "sms" && (
            <SmsVerificationSection phone={phone} onSuccess={() => setStep("delivery")} />
          )}

          {step === "delivery" && (
            <MegafonDeliverySection onSuccess={() => setStep("success")} />
          )}

          {step === "form" && (
            <div className="mx-auto flex w-full max-w-[1025px] flex-col gap-8 lg:min-h-[848px] lg:flex-row lg:gap-[49px]">
              <div className="w-full shrink-0 lg:w-[381px]">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Выберите продукты</h3>
                <div className="flex h-[370px] flex-col gap-4">
                  {formProducts.map((product, index) => {
                    const isSelected = product.id === "debit" || Boolean(selectedOptionalProducts[product.id]);
                    const isOptional = product.id !== "debit";

                    return (
                      <button
                        type="button"
                        key={product.title}
                        onClick={() => toggleOptionalProduct(product.id)}
                        aria-pressed={isSelected}
                        className={`relative flex items-center rounded-2xl bg-white p-4 transition-all duration-300 ${
                          index === 0 ? "min-h-[131px]" : index === 1 ? "min-h-[142px]" : "min-h-[112px]"
                        } ${
                          isSelected
                            ? "border-2 border-[#55b95a] shadow-[0_8px_24px_rgba(85,185,90,0.18)]"
                            : "border border-neutral-200 hover:border-[#55b95a]/60"
                        } ${isOptional ? "cursor-pointer text-left" : "cursor-default text-left"}`}
                      >
                        <div className="flex w-full items-center gap-4">
                          <div className="flex w-[70px] shrink-0 items-center justify-center sm:w-[85px] md:w-[100px]">
                            <ProductVisual id={product.id} title={product.title} />
                          </div>
                          <div className="min-w-0 flex-1 pr-8">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[14px] font-extrabold uppercase leading-tight tracking-tight text-[#1a1a1a]">
                                {product.title}
                              </span>
                              {product.required && <span className="text-lg leading-none text-[#EF3124]">*</span>}
                            </div>
                            <p className="mt-1 text-[12px] leading-snug text-neutral-500">{product.description}</p>
                          </div>
                        </div>
                        {isSelected && (
                          <div className="absolute right-4 top-4 grid h-6 w-6 place-items-center rounded-full bg-[#55b95a] text-white shadow-sm">
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="w-full shrink-0 lg:w-[595px]">
                <form
                  onSubmit={handleSubmit}
                  className="flex min-h-[848px] w-full max-w-[595px] flex-col gap-6 rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:gap-8 sm:p-8 md:p-10 lg:h-[848px] lg:w-[595px]"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <label className="flex select-none items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-900 sm:text-xs">
                      Ваш пол <span className="text-[#EF3124]">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <SelectableFormOption label="Женский" selected={selectedGender === "female"} onClick={() => toggleGender("female")} />
                      <SelectableFormOption label="Мужской" selected={selectedGender === "male"} onClick={() => toggleGender("male")} />
                    </div>
                    {errors.gender && <p className="text-xs font-medium text-[#EF3124]">{errors.gender}</p>}
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <label className="flex select-none items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-900 sm:text-xs">
                      Гражданство РФ <span className="text-[#EF3124]">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <SelectableFormOption label="Да" icon="check" selected={selectedCitizenship === "yes"} onClick={() => toggleCitizenship("yes")} />
                      <SelectableFormOption label="Нет" icon="x" selected={selectedCitizenship === "no"} onClick={() => toggleCitizenship("no")} />
                    </div>
                    {errors.citizenship && <p className="text-xs font-medium text-[#EF3124]">{errors.citizenship}</p>}
                  </div>

                  <div className="space-y-4">
                    <div className="w-full space-y-3">
                      <label htmlFor="fullName" className="flex select-none items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-900 sm:text-xs">
                        ФИО <span className="text-[#EF3124]">*</span>
                      </label>
                      <input
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-white px-4 py-1 text-base text-black shadow-xs outline-none transition-all placeholder:text-neutral-400 focus-visible:border-[#FF7A00] focus-visible:ring-2 focus-visible:ring-[#FF7A00]/20 sm:h-14 sm:text-sm"
                        placeholder="Иванов Иван Иванович"
                      />
                      {errors.fullName && <p className="text-xs font-medium text-[#EF3124]">{errors.fullName}</p>}
                      <div className="flex items-center gap-2 pt-1 sm:gap-3 sm:pt-2">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={noPatronymic}
                          data-state={noPatronymic ? "checked" : "unchecked"}
                          id="no-patronymic"
                          onClick={() => setNoPatronymic((current) => !current)}
                          className={`grid h-5 w-5 shrink-0 touch-manipulation place-items-center rounded-md border shadow-xs outline-none transition-colors focus-visible:ring-[3px] ${
                            noPatronymic ? "border-[#FF7A00] bg-[#FF7A00] text-white" : "border-neutral-300 bg-white text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </button>
                        <input aria-hidden="true" tabIndex={-1} type="checkbox" checked={noPatronymic} readOnly className="pointer-events-none absolute m-0 h-5 w-5 -translate-x-full opacity-0" />
                        <label
                          htmlFor="no-patronymic"
                          onClick={(event) => {
                            event.preventDefault();
                            setNoPatronymic((current) => !current);
                          }}
                          className="touch-manipulation select-none text-xs font-medium text-neutral-600 sm:text-sm"
                        >
                          По паспорту без отчества
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6 pt-[15px] sm:gap-8">
                    <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-8">
                      <label className="block space-y-3 sm:space-y-4" htmlFor="birthDate">
                        <span className="flex select-none items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-900 sm:text-xs">
                          Дата рождения <span className="text-[#EF3124]">*</span>
                        </span>
                        <input
                          id="birthDate"
                          value={birthDate}
                          onChange={(e) => setBirthDate(formatDate(e.target.value))}
                          maxLength={10}
                          className="h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-white px-4 py-1 text-base text-black shadow-xs outline-none transition-all placeholder:text-neutral-400 focus-visible:border-[#FF7A00] focus-visible:ring-2 focus-visible:ring-[#FF7A00]/20 sm:h-14 sm:text-sm"
                          placeholder="ДД.ММ.ГГГГ"
                        />
                        {errors.birthDate && <p className="text-xs font-medium text-[#EF3124]">{errors.birthDate}</p>}
                      </label>
                      <label className="block space-y-3 sm:space-y-4" htmlFor="phone">
                        <span className="flex select-none items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-900 sm:text-xs">
                          Номер телефона <span className="text-[#EF3124]">*</span>
                        </span>
                        <input
                          id="phone"
                          value={phone}
                          onChange={(e) => setPhone(formatPhone(e.target.value))}
                          maxLength={18}
                          className="h-12 w-full min-w-0 rounded-xl border border-neutral-200 bg-white px-4 py-1 text-base text-black shadow-xs outline-none transition-all placeholder:text-neutral-400 focus-visible:border-[#FF7A00] focus-visible:ring-2 focus-visible:ring-[#FF7A00]/20 sm:h-14 sm:text-sm"
                          placeholder="+7 (___) ___-__-__"
                        />
                        {errors.phone && <p className="text-xs font-medium text-[#EF3124]">{errors.phone}</p>}
                      </label>
                    </div>

                    <div className="flex h-[76px] w-full max-w-[513px] items-center gap-3 rounded-2xl border border-neutral-100 bg-[#f8f8f8] p-4 sm:gap-4 sm:p-5">
                      <svg className="h-5 w-5 flex-shrink-0 text-[#55b95a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      <p className="text-xs leading-relaxed text-neutral-500 sm:text-sm">
                        Мы гарантируем безопасность и сохранность ваших данных. Информация передаётся по защищённому каналу.
                      </p>
                    </div>

                    <div className="w-full pt-2 sm:pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex h-14 w-full max-w-[513px] touch-manipulation items-center justify-center gap-2 rounded-full bg-[#EF3124] px-4 py-2 text-sm font-bold text-white shadow-[0_10px_20px_rgba(239,49,36,0.2)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c42a1f] hover:shadow-[0_15px_30px_rgba(239,49,36,0.3)] focus-visible:ring-[3px] focus-visible:ring-[#EF3124]/30 disabled:opacity-50 sm:h-16 sm:text-base"
                      >
                        {isSubmitting ? "Отправка..." : "Продолжить"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
