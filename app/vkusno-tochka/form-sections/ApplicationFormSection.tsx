"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { AlfaLogo } from "@/components/logos";
import { AlfaCard } from "@/components/alfa-card";
import { cn } from "@/lib/utils";
import { FemaleIcon, MaleIcon, CancelIcon, CheckmarkIcon } from "@/components/icons";

// Импортируем компоненты шагов
import { SmsVerificationSection } from "./SmsVerificationSection";
import { DeliveryAddressSection } from "./DeliveryAddressSection";
import { SuccessSection } from "./SuccessSection";

interface Product {
  id: string;
  name: string;
  description: string;
  visual: React.ReactNode;
  required?: boolean;
}

const products: Product[] = [
  {
    id: "debit",
    name: "Дебетовая карта",
    description: "Классическая карта с повышенным кэшбэком до 25%",
    visual: (
      <div className="relative w-full h-[55px] md:h-[65px] flex items-center justify-center shrink-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 origin-center scale-[0.22] md:scale-[0.28] pointer-events-none">
          <AlfaCard animate={false} className="shadow-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]" />
        </div>
      </div>
    ),
    required: true
  },
  {
    id: "kids",
    name: "Детская карта",
    description: "Для юных покупателей с контролем от родителей",
    visual: (
      <div className="relative w-[70px] h-[55px] sm:w-[75px] sm:h-[60px] md:w-[145px] md:h-[100px] flex items-center justify-center shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]">
        <Image src="/cards/kids-card.svg" alt="Детская карта" fill className="object-contain" />
      </div>
    )
  },
  {
    id: "sticker",
    name: "Платежный стикер",
    description: "Удобная оплата без карты — наклей и плати",
    visual: (
      <div className="relative w-[30px] h-[45px] sm:w-[32px] sm:h-[48px] md:w-[45px] md:h-[65px] flex items-center justify-center shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]">
        <Image src="/cards/sticker.svg" alt="Платежный стикер" fill className="object-contain" />
      </div>
    )
  }
];

interface SelectedProducts {
  debit: boolean;
  kids: boolean;
  sticker: boolean;
}

export function ApplicationFormSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Form state
  const [gender, setGender] = useState<string>("");
  const [citizenship, setCitizenship] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [noPatronymic, setNoPatronymic] = useState(false);
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");

  // Product selection state
  const [selectedProducts, setSelectedProducts] = useState<SelectedProducts>({
    debit: true,
    kids: false,
    sticker: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Шаги: form -> sms -> delivery -> success
  const [step, setStep] = useState<'form' | 'sms' | 'delivery' | 'success'>('form');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // ИСПРАВЛЕННЫЙ ПАРСЕР ТЕЛЕФОНА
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

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => setPhone(formatPhone(e.target.value));
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => setBirthDate(formatDate(e.target.value));

  // УМНАЯ ВАЛИДАЦИЯ ФОРМЫ
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!gender) newErrors.gender = "Выберите пол";
    if (!citizenship) newErrors.citizenship = "Укажите гражданство";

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
      const [day, month, year] = birthDate.split('.').map(Number);
      const dateObj = new Date(year, month - 1, day);
      const now = new Date();

      if (
        dateObj.getFullYear() !== year ||
        dateObj.getMonth() !== month - 1 ||
        dateObj.getDate() !== day
      ) {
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
    if (citizenship === "no") return;

    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStep('sms');
      }, 1500);
    }
  };

  const toggleProduct = (productId: Product["id"]) => {
    if (productId === "debit") return;

    setSelectedProducts(prev => ({
      ...prev,
      [productId]: !prev[productId as keyof Pick<SelectedProducts, "kids" | "sticker">]
    }));
  };

  const SelectableCard = ({ label, value, selectedValue, onValueChange, icon, iconSelected }: any) => {
    const isSelected = value === selectedValue;
    const rippleRef = useRef<HTMLDivElement>(null);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      onValueChange(value);
      const card = e.currentTarget;
      const ripple = rippleRef.current;
      if (!ripple) return;

      const rect = card.getBoundingClientRect();
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      ripple.classList.remove("animate-ripple");
      void ripple.offsetWidth;
      ripple.classList.add("animate-ripple");
    };

    return (
      <div
        className={cn(
          "relative flex items-center justify-between p-3 sm:p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 group overflow-hidden min-h-[4.5rem] sm:h-20 w-full touch-manipulation",
          isSelected ? "bg-[#FF7A00] border-[#FF7A00] shadow-[0_8px_16px_rgba(59,179,74,0.2)]" : "bg-white border-neutral-200 hover:border-[#FF7A00]"
        )}
        onClick={handleClick}
      >
        <div ref={rippleRef} className="absolute rounded-full bg-white/20 w-0 h-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="flex items-center gap-3 sm:gap-4 z-10 relative">
          <div className={cn("w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shrink-0 transition-colors", isSelected ? "text-white fill-white" : "text-neutral-500 fill-neutral-500")}>
            {isSelected ? iconSelected : icon}
          </div>
          <Label className={cn("font-bold uppercase tracking-tight cursor-pointer text-xs sm:text-sm transition-colors", isSelected ? "text-white" : "text-[#1a1a1a]")}>{label}</Label>
        </div>
        <div className={cn("relative w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 shrink-0 z-10 flex items-center justify-center transition-colors", isSelected ? "bg-transparent border-white" : "border-neutral-200")}>
          {isSelected && (
            <div className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white flex items-center justify-center">
              <CheckmarkIcon />
            </div>
          )}
        </div>
      </div>
    );
  };

  // ЭКРАН 4: Итоговый успех
  if (step === 'success') {
    return <SuccessSection />;
  }

  // ЭКРАН 3: Адрес доставки
  if (step === 'delivery') {
    return (
      <section id="application-form" className="relative py-16 md:py-32 bg-[#f8f8f8] overflow-hidden border-t border-neutral-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-screen-xl">
          <DeliveryAddressSection onSuccess={() => setStep('success')} />
        </div>
      </section>
    );
  }

  // ЭКРАН 2: Ввод СМС-кода
  if (step === 'sms') {
    return (
      <section id="application-form" className="relative py-16 md:py-32 bg-[#f8f8f8] overflow-hidden border-t border-neutral-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-screen-xl">
          <SmsVerificationSection phone={phone} onSuccess={() => setStep('delivery')} />
        </div>
      </section>
    );
  }

  // ЭКРАН 1: Основная форма
  return (
    <section ref={sectionRef} id="application-form" className="relative py-16 md:py-32 bg-[#f8f8f8] overflow-hidden border-t border-neutral-100">
      <style>
        {`
          @keyframes ripple-effect { to { width: 250px; height: 250px; opacity: 0; } }
          .animate-ripple { animation: ripple-effect 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
        `}
      </style>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-screen-xl relative z-10">
        <div className={`text-center space-y-4 mb-12 md:mb-24 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] tracking-tight leading-[1.1]">
            Оформите карту<br className="hidden md:block" /> за 2 минуты
          </h2>
          <p className="text-neutral-500 max-w-2xl mx-auto text-base md:text-xl font-medium leading-relaxed px-2">
            Заполните анкету и мы доставим карту бесплатно в любую точку города
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className={`grid lg:grid-cols-5 gap-8 md:gap-12 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

            {/* Выбор продуктов */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-4 md:mb-6">Выберите продукты</h3>
              <div className="space-y-3 md:space-y-4">
                {products.map((product) => {
                  const isSelected = product.id === "debit" || (product.id === "kids" && selectedProducts.kids) || (product.id === "sticker" && selectedProducts.sticker);
                  return (
                    <div
                      key={product.id}
                      onClick={() => toggleProduct(product.id)}
                      className={cn(
                        "relative p-4 md:p-5 transition-all duration-300 rounded-2xl bg-white",
                        product.id !== "debit" && "cursor-pointer touch-manipulation",
                        isSelected ? "border-2 border-[#FF7A00] shadow-[0_8px_24px_rgba(255,122,0,0.15)]" : "border border-neutral-200 hover:border-[#FF7A00]/50"
                      )}
                    >
                      <div className="flex items-center gap-3 sm:gap-5">
                        <div className="w-[70px] sm:w-[85px] md:w-[100px] shrink-0 flex items-center justify-center relative">
                          {product.visual}
                        </div>
                        <div className="flex-1 py-1">
                          <div className="flex items-center gap-2 mb-1 pr-4">
                            <span className="font-extrabold text-[#1a1a1a] uppercase tracking-tight text-[13px] sm:text-[15px] leading-tight">{product.name}</span>
                            {product.required && <span className="text-[#EF3124] text-lg leading-none">*</span>}
                          </div>
                          <p className="text-neutral-500 text-[11px] sm:text-xs md:text-sm leading-snug">{product.description}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#FF7A00] flex items-center justify-center shadow-sm">
                          <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {!selectedProducts.debit && (
                <p className="text-neutral-500 text-[10px] sm:text-xs uppercase tracking-widest p-3 sm:p-4 rounded-xl border border-neutral-200 bg-white leading-relaxed">
                  Дебетовая карта обязательна для дополнительных продуктов
                </p>
              )}
            </div>

            {/* Форма */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 p-5 sm:p-8 md:p-10 rounded-[2rem] bg-white border border-neutral-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] w-full">

                {/* БЛОК "НЕТ ГРАЖДАНСТВА" (Адаптивный) */}
                {citizenship === "no" && (
                  <div className="p-4 sm:p-6 rounded-2xl bg-[#EF3124]/5 border border-[#EF3124]/20 text-center shadow-sm w-full">
                    <p className="text-[#1a1a1a] font-bold uppercase tracking-tight mb-1 sm:mb-2 text-sm sm:text-base leading-tight">Приходите с паспортом в любое отделение,</p>
                    <p className="text-neutral-600 text-xs sm:text-base font-medium">и мы всё сделаем.</p>
                    <a
                      href='https://alfabank.ru/map/t/atm/?filters=%7B"alfa.eq"%3A%5B"true"%5D%7D&g=%5B37.61338761014367%2C55.74864716061614%5D&z=12'
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-[#EF3124] border border-[#EF3124]/30 rounded-xl py-3 px-3 sm:px-4 w-full sm:w-max mx-auto hover:bg-[#EF3124]/10 cursor-pointer transition-colors touch-manipulation text-center"
                    >
                      <AlfaLogo size={20} className="fill-[#EF3124] shrink-0" />
                      <span className="text-[11px] sm:text-sm font-bold uppercase tracking-wider leading-tight">Найти отделение на карте</span>
                    </a>
                  </div>
                )}

                <div className="space-y-3 sm:space-y-4">
                  <Label className="text-neutral-900 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Ваш пол <span className="text-[#EF3124]">*</span></Label>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <SelectableCard label="Женский" value="female" selectedValue={gender} onValueChange={setGender} icon={<FemaleIcon size={24} className="sm:w-8 sm:h-8" />} iconSelected={<FemaleIcon size={24} className="sm:w-8 sm:h-8" />} />
                    <SelectableCard label="Мужской" value="male" selectedValue={gender} onValueChange={setGender} icon={<MaleIcon size={24} className="sm:w-8 sm:h-8" />} iconSelected={<MaleIcon size={24} className="sm:w-8 sm:h-8" />} />
                  </div>
                  {errors.gender && <p className="text-[#EF3124] text-[10px] sm:text-xs font-bold uppercase tracking-wider">{errors.gender}</p>}
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <Label className="text-neutral-900 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Гражданство РФ <span className="text-[#EF3124]">*</span></Label>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <SelectableCard label="Да" value="yes" selectedValue={citizenship} onValueChange={setCitizenship} icon={<CheckmarkIcon size={24} className="sm:w-8 sm:h-8" />} iconSelected={<CheckmarkIcon size={24} className="sm:w-8 sm:h-8" />} />
                    <SelectableCard label="Нет" value="no" selectedValue={citizenship} onValueChange={setCitizenship} icon={<CancelIcon size={24} className="sm:w-8 sm:h-8" />} iconSelected={<CancelIcon size={24} className="sm:w-8 sm:h-8" />} />
                  </div>
                  {errors.citizenship && <p className="text-[#EF3124] text-[10px] sm:text-xs font-bold uppercase tracking-wider">{errors.citizenship}</p>}
                </div>

                {citizenship !== "no" && (
                  <>
                    <div className="space-y-3 sm:space-y-4 w-full">
                      <Label htmlFor="fullName" className="text-neutral-900 font-bold uppercase tracking-widest text-[10px] sm:text-xs">ФИО <span className="text-[#EF3124]">*</span></Label>
                      <Input
                        id="fullName"
                        placeholder="Иванов Иван Иванович"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={cn(
                          "bg-white text-black placeholder:text-neutral-400 rounded-xl h-12 sm:h-14 px-4 focus-visible:ring-2 text-base sm:text-sm touch-manipulation w-full transition-all",
                          errors.fullName ? "border-[#EF3124] focus-visible:ring-[#EF3124]/20 focus-visible:border-[#EF3124]" : "border-neutral-200 focus-visible:ring-[#FF7A00]/20 focus-visible:border-[#FF7A00]"
                        )}
                      />
                      {errors.fullName && <p className="text-[#EF3124] text-[10px] sm:text-xs font-bold uppercase tracking-wider">{errors.fullName}</p>}
                      <div className="flex items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
                        <Checkbox
                          id="no-patronymic"
                          checked={noPatronymic}
                          onCheckedChange={(checked) => {
                            setNoPatronymic(checked as boolean);
                            if (checked) {
                               setErrors(prev => ({ ...prev, fullName: "" }));
                            }
                          }}
                          className="border-neutral-300 rounded-md data-[state=checked]:bg-[#FF7A00] data-[state=checked]:border-[#FF7A00] data-[state=checked]:text-white touch-manipulation w-5 h-5 transition-colors"
                        />
                        <Label htmlFor="no-patronymic" className="text-neutral-600 text-xs sm:text-sm cursor-pointer font-medium touch-manipulation">По паспорту без отчества</Label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 w-full">
                      <div className="space-y-3 sm:space-y-4 w-full">
                        <Label htmlFor="birthDate" className="text-neutral-900 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Дата рождения <span className="text-[#EF3124]">*</span></Label>
                        <Input
                          id="birthDate"
                          placeholder="ДД.ММ.ГГГГ"
                          value={birthDate}
                          onChange={handleDateChange}
                          maxLength={10}
                          className={cn(
                            "bg-white text-black placeholder:text-neutral-400 rounded-xl h-12 sm:h-14 px-4 focus-visible:ring-2 text-base sm:text-sm touch-manipulation w-full transition-all",
                            errors.birthDate ? "border-[#EF3124] focus-visible:ring-[#EF3124]/20 focus-visible:border-[#EF3124]" : "border-neutral-200 focus-visible:ring-[#FF7A00]/20 focus-visible:border-[#FF7A00]"
                          )}
                        />
                        {errors.birthDate && <p className="text-[#EF3124] text-[10px] sm:text-xs font-bold uppercase tracking-wider">{errors.birthDate}</p>}
                      </div>

                      <div className="space-y-3 sm:space-y-4 w-full">
                        <Label htmlFor="phone" className="text-neutral-900 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Номер телефона <span className="text-[#EF3124]">*</span></Label>
                        <Input
                          id="phone"
                          placeholder="+7 (___) ___-__-__"
                          value={phone}
                          onChange={handlePhoneChange}
                          maxLength={18}
                          className={cn(
                            "bg-white text-black placeholder:text-neutral-400 rounded-xl h-12 sm:h-14 px-4 focus-visible:ring-2 text-base sm:text-sm touch-manipulation w-full transition-all",
                            errors.phone ? "border-[#EF3124] focus-visible:ring-[#EF3124]/20 focus-visible:border-[#EF3124]" : "border-neutral-200 focus-visible:ring-[#FF7A00]/20 focus-visible:border-[#FF7A00]"
                          )}
                        />
                        {errors.phone && <p className="text-[#EF3124] text-[10px] sm:text-xs font-bold uppercase tracking-wider">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-[#f8f8f8] rounded-2xl border border-neutral-100 w-full">
                      <svg className="w-5 h-5 text-[#FF7A00] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">Мы гарантируем безопасность и сохранность ваших данных. Информация передаётся по защищённому каналу.</p>
                    </div>

                    <div className="pt-2 sm:pt-4 w-full">
                      <Button type="submit" disabled={isSubmitting} className="w-full h-14 sm:h-16 rounded-full bg-[#EF3124] hover:bg-[#c42a1f] text-white font-bold text-sm sm:text-base transition-all duration-300 disabled:opacity-50 shadow-[0_10px_20px_rgba(239,49,36,0.2)] hover:shadow-[0_15px_30px_rgba(239,49,36,0.3)] hover:-translate-y-0.5 touch-manipulation">
                        {isSubmitting ? (
                          <div className="flex items-center gap-2 sm:gap-3">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <span>Отправка...</span>
                          </div>
                        ) : "Продолжить"}
                      </Button>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
