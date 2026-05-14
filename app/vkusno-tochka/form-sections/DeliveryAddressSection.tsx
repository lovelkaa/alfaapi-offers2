// src/components/sections/DeliveryAddressSection.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface DeliveryAddressProps {
  onSuccess: () => void;
}

interface DateItem {
  id: string;
  day: string;
  month: string;
  label: string;
}

// Генерация слотов времени
const timeSlots = [
  "09:00-11:00",
  "11:00-13:00",
  "13:00-15:00",
  "15:00-17:00",
  "17:00-19:00",
  "19:00-21:00",
];

// Функция генерации динамических дат (30 дней вперед)
const generateDates = (daysCount: number): DateItem[] => {
  const dates: DateItem[] = [];
  const months = ["янв.", "фев.", "мар.", "апр.", "мая", "июн.", "июл.", "авг.", "сен.", "окт.", "ноя.", "дек."];
  const weekdays = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

  const today = new Date();

  for (let i = 0; i < daysCount; i++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);

    let label = weekdays[currentDate.getDay()];
    if (i === 0) label = "Сегодня";
    else if (i === 1) label = "Завтра";

    dates.push({
      id: currentDate.toISOString(),
      day: currentDate.getDate().toString(),
      month: months[currentDate.getMonth()],
      label: label,
    });
  }
  return dates;
};

export function DeliveryAddressSection({ onSuccess }: DeliveryAddressProps) {
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const [comment, setComment] = useState("");

  // Состояния для дат и времени
  const [dates, setDates] = useState<DateItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  // Состояния для скролла и перетаскивания
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const generated = generateDates(30);
    setDates(generated);
  }, []);

  // УМНАЯ ПРОВЕРКА АДРЕСА
  const validateAddress = (val: string) => {
    const trimmed = val.trim();

    if (!trimmed) return "Введите адрес доставки";

    // Минимальная длина (например, "Ош, 1" — это 5 символов)
    if (trimmed.length < 5) return "Укажите более подробный адрес";

    // Ищем хотя бы одно слово из 2+ букв (для названия улицы, города, деревни)
    const hasLetters = /[а-яА-ЯёЁa-zA-Z]{2,}/.test(trimmed);
    // Ищем хотя бы одну цифру (для номера дома)
    const hasNumbers = /\d/.test(trimmed);

    if (!hasLetters) return "Укажите название улицы или населенного пункта";
    if (!hasNumbers) return "Укажите номер дома";

    return ""; // Ошибок нет, адрес похож на правду
  };

  const handleAddressBlur = () => {
    setAddressError(validateAddress(address));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value);
    // Если ошибка уже горела, убираем её при новом вводе, чтобы не раздражать
    if (addressError) {
      setAddressError("");
    }
  };

  const handleClearAddress = () => {
    setAddress("");
    setAddressError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateAddress(address);
    if (error) {
      setAddressError(error);
      return;
    }
    if (isFormValid) {
      onSuccess();
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const progress = scrollLeft / (scrollWidth - clientWidth);
      setScrollProgress(progress || 0);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 150;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const updateScrollFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current || !scrollRef.current) return;

    const trackRect = trackRef.current.getBoundingClientRect();
    const thumbWidth = trackRect.width / 3;
    const maxTravel = trackRect.width - thumbWidth;

    let newX = e.clientX - trackRect.left - thumbWidth / 2;
    newX = Math.max(0, Math.min(newX, maxTravel));

    const progress = newX / maxTravel;
    const { scrollWidth, clientWidth } = scrollRef.current;

    scrollRef.current.scrollLeft = progress * (scrollWidth - clientWidth);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateScrollFromPointer(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      updateScrollFromPointer(e);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  // Показываем детали только если адрес хоть немного заполнен
  const showDetails = address.trim().length > 0;

  // Форма валидна только если: нет ошибки валидации, есть адрес, выбран день и выбрано время
  const isFormValid = address.trim().length > 0 && addressError === "" && selectedDate !== "" && selectedTime !== "";

  return (
    <div className="max-w-[420px] mx-auto py-10 md:py-20 animate-in fade-in duration-500 font-sans">
      <h2 className="text-[22px] md:text-[26px] font-bold text-[#1a2233] text-center mb-8 md:mb-10 tracking-tight">
        Осталось заказать доставку
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Поле: Адрес доставки */}
        <div className="space-y-1.5 text-left">
          <label className="text-[13px] text-[#8c93a1] ml-1">
            Где получить
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Адрес доставки"
              value={address}
              onChange={handleAddressChange}
              onBlur={handleAddressBlur}
              className={cn(
                "w-full h-12 pl-4 pr-10 rounded-[10px] bg-[#f4f5f7] text-[#1a2233] placeholder:text-[#8c93a1] focus:outline-none transition-all text-[15px] touch-manipulation",
                addressError
                  ? "ring-1 ring-[#EF3124] bg-white border border-[#EF3124]"
                  : "border-none focus:ring-1 focus:ring-neutral-300"
              )}
            />
            {address && (
              <button
                type="button"
                onClick={handleClearAddress}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b5b8c0] hover:text-[#8c93a1] transition-colors touch-manipulation"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
          {/* Сообщение об ошибке или подсказка */}
          {addressError ? (
            <p className="text-[12px] text-[#EF3124] ml-1 font-medium animate-in fade-in">
              {addressError}
            </p>
          ) : (
            <p className="text-[12px] text-[#8c93a1] ml-1">
              Например: г. Москва, ул. Ленина, д. 10
            </p>
          )}
        </div>

        {/* Дополнительные поля */}
        {showDetails && (
          <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">

            {/* Поле: Комментарий */}
            <div>
              <input
                type="text"
                placeholder="Комментарий для курьера (домофон, этаж)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full h-12 px-4 rounded-[10px] bg-[#f4f5f7] border-none text-[#1a2233] placeholder:text-[#8c93a1] focus:outline-none focus:ring-1 focus:ring-neutral-300 transition-all text-[15px] touch-manipulation"
              />
            </div>

            {/* Выбор дня доставки */}
            {dates.length > 0 && (
              <div className="space-y-3 text-left">
                <label className="text-[14px] text-[#1a2233] ml-1">
                  Выберите день
                </label>

                <div
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="flex gap-2 overflow-x-auto no-scrollbar pb-1 snap-x touch-manipulation"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  {dates.map((date) => {
                    const isSelected = selectedDate === date.id;
                    return (
                      <button
                        key={date.id}
                        type="button"
                        onClick={() => setSelectedDate(date.id)}
                        className={cn(
                          "snap-start shrink-0 min-w-[54px] w-[54px] h-[72px] rounded-[8px] border flex flex-col items-center justify-center transition-colors touch-manipulation",
                          isSelected
                            ? "bg-[#0f1724] border-[#0f1724]"
                            : "bg-white border-[#e5e7eb] hover:border-[#c5c9d1]"
                        )}
                      >
                        <span className={cn("text-[20px] font-medium leading-none mb-1", isSelected ? "text-white" : "text-[#1a2233]")}>
                          {date.day}
                        </span>
                        <span className={cn("text-[11px] leading-none mb-1", isSelected ? "text-white" : "text-[#1a2233]")}>
                          {date.month}
                        </span>
                        <span className={cn("text-[10px] leading-none", isSelected ? "text-white/70" : "text-[#8c93a1]")}>
                          {date.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 px-1 pb-4">
                  <button type="button" onClick={() => scroll("left")} className="text-[#a0a4ae] hover:text-[#1a2233] transition-colors p-1 touch-manipulation">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                  </button>

                  <div
                    ref={trackRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="h-1.5 bg-[#f0f0f0] rounded-full flex-1 relative overflow-hidden cursor-pointer touch-none select-none"
                  >
                    <div
                      className={cn(
                        "absolute top-0 h-full w-1/3 bg-[#c5c9d1] rounded-full",
                        !isDragging && "transition-all duration-100 ease-out"
                      )}
                      style={{ left: `${scrollProgress * 66.66}%` }}
                    />
                  </div>

                  <button type="button" onClick={() => scroll("right")} className="text-[#a0a4ae] hover:text-[#1a2233] transition-colors p-1 touch-manipulation">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                  </button>
                </div>
              </div>
            )}

            {/* Выбор времени */}
            {selectedDate !== "" && (
              <div className="space-y-3 text-left animate-in fade-in slide-in-from-top-4 duration-500">
                <label className="text-[14px] text-[#1a2233] ml-1">
                  Выберите время
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={cn(
                          "h-[42px] rounded-[8px] border flex items-center justify-center text-[13px] transition-colors touch-manipulation",
                          isSelected
                            ? "bg-[#0f1724] border-[#0f1724] text-white"
                            : "bg-white border-[#e5e7eb] text-[#1a2233] hover:border-[#c5c9d1]"
                        )}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        )}

        {/* Кнопка "Готово" */}
        <div className="text-center pt-6">
          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-[200px] h-[46px] rounded-md text-white font-medium text-[15px] transition-colors duration-300 shadow-sm touch-manipulation ${
              isFormValid
                ? "bg-[#EF3124] hover:bg-[#d82d20] shadow-[#EF3124]/20"
                : "bg-[#bfc2c9] text-white cursor-not-allowed"
            }`}
          >
            Готово
          </button>
        </div>
      </form>
    </div>
  );
}