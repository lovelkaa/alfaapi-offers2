"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Step2ProductsSection } from "./Step2ProductsSection";

interface MegafonDeliverySectionProps {
  onSuccess: () => void;
}

interface DateItem {
  id: string;
  day: string;
  month: string;
  label: string;
}

const timeSlots = [
  "09:00-11:00",
  "11:00-13:00",
  "13:00-15:00",
  "15:00-17:00",
  "17:00-19:00",
  "19:00-21:00",
];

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
      label,
    });
  }

  return dates;
};

export function MegafonDeliverySection({ onSuccess }: MegafonDeliverySectionProps) {
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const [comment, setComment] = useState("");
  const [selectedStep2Products, setSelectedStep2Products] = useState<Record<string, boolean>>({});

  const [dates, setDates] = useState<DateItem[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDates(generateDates(30));
  }, []);

  const validateAddress = (val: string) => {
    const trimmed = val.trim();

    if (!trimmed) return "Введите адрес доставки";
    if (trimmed.length < 5) return "Укажите более подробный адрес";

    const hasLetters = /[а-яА-ЯёЁa-zA-Z]{2,}/.test(trimmed);
    const hasNumbers = /\d/.test(trimmed);

    if (!hasLetters) return "Укажите название улицы или населенного пункта";
    if (!hasNumbers) return "Укажите номер дома";

    return "";
  };

  const handleAddressBlur = () => {
    setAddressError(validateAddress(address));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value);
    if (addressError) setAddressError("");
  };

  const handleClearAddress = () => {
    setAddress("");
    setAddressError("");
  };

  const toggleStep2Product = (productId: string) => {
    setSelectedStep2Products((current) => ({
      ...current,
      [productId]: !current[productId],
    }));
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
    if (isDragging) updateScrollFromPointer(e);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const showDetails = address.trim().length > 0;
  const isFormValid =
    address.trim().length > 0 && addressError === "" && selectedDate !== "" && selectedTime !== "";

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mx-auto flex w-full max-w-[1038px] flex-col gap-8 lg:min-h-[700px] lg:flex-row lg:gap-[62px]">
        <div className="w-full shrink-0 lg:w-[595px]">
          <div className="mx-auto max-w-[595px] rounded-[2rem] border border-neutral-100 bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-8 md:p-10">
            <h2 className="mb-8 text-center text-[22px] font-bold tracking-tight text-[#1a2233] md:text-[26px]">
              Осталось заказать доставку
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5 text-left">
                <label className="ml-1 text-[13px] text-[#8c93a1]">Где получить</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Адрес доставки"
                    value={address}
                    onChange={handleAddressChange}
                    onBlur={handleAddressBlur}
                    className={cn(
                      "h-12 w-full touch-manipulation rounded-[10px] bg-[#f4f5f7] pl-4 pr-10 text-[15px] text-[#1a2233] transition-all placeholder:text-[#8c93a1] focus:outline-none",
                      addressError
                        ? "border border-[#EF3124] bg-white ring-1 ring-[#EF3124]"
                        : "border-none focus:ring-1 focus:ring-neutral-300"
                    )}
                  />
                  {address && (
                    <button
                      type="button"
                      onClick={handleClearAddress}
                      className="absolute right-3 top-1/2 -translate-y-1/2 touch-manipulation text-[#b5b8c0] transition-colors hover:text-[#8c93a1]"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  )}
                </div>
                {addressError ? (
                  <p className="animate-in fade-in ml-1 text-[12px] font-medium text-[#EF3124]">{addressError}</p>
                ) : (
                  <p className="ml-1 text-[12px] text-[#8c93a1]">Например: г. Москва, ул. Ленина, д. 10</p>
                )}
              </div>

              {showDetails && (
                <div className="animate-in fade-in slide-in-from-top-4 space-y-8 duration-500">
                  <div>
                    <input
                      type="text"
                      placeholder="Комментарий для курьера (домофон, этаж)"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="h-12 w-full touch-manipulation rounded-[10px] border-none bg-[#f4f5f7] px-4 text-[15px] text-[#1a2233] transition-all placeholder:text-[#8c93a1] focus:outline-none focus:ring-1 focus:ring-neutral-300"
                    />
                  </div>

                  {dates.length > 0 && (
                    <div className="space-y-3 text-left">
                      <label className="ml-1 text-[14px] text-[#1a2233]">Выберите день</label>
                      <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="no-scrollbar flex touch-manipulation snap-x gap-2 overflow-x-auto pb-1"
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
                                "flex h-[72px] w-[54px] min-w-[54px] shrink-0 snap-start touch-manipulation flex-col items-center justify-center rounded-[8px] border transition-colors",
                                isSelected
                                  ? "border-[#0f1724] bg-[#0f1724]"
                                  : "border-[#e5e7eb] bg-white hover:border-[#c5c9d1]"
                              )}
                            >
                              <span className={cn("mb-1 text-[20px] font-medium leading-none", isSelected ? "text-white" : "text-[#1a2233]")}>
                                {date.day}
                              </span>
                              <span className={cn("mb-1 text-[11px] leading-none", isSelected ? "text-white" : "text-[#1a2233]")}>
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
                        <button type="button" onClick={() => scroll("left")} className="touch-manipulation p-1 text-[#a0a4ae] transition-colors hover:text-[#1a2233]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                        </button>
                        <div
                          ref={trackRef}
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerCancel={handlePointerUp}
                          className="relative h-1.5 flex-1 cursor-pointer touch-none select-none overflow-hidden rounded-full bg-[#f0f0f0]"
                        >
                          <div
                            className={cn(
                              "absolute top-0 h-full w-1/3 rounded-full bg-[#c5c9d1]",
                              !isDragging && "transition-all duration-100 ease-out"
                            )}
                            style={{ left: `${scrollProgress * 66.66}%` }}
                          />
                        </div>
                        <button type="button" onClick={() => scroll("right")} className="touch-manipulation p-1 text-[#a0a4ae] transition-colors hover:text-[#1a2233]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                        </button>
                      </div>
                    </div>
                  )}

                  {selectedDate !== "" && (
                    <div className="animate-in fade-in slide-in-from-top-4 space-y-3 text-left duration-500">
                      <label className="ml-1 text-[14px] text-[#1a2233]">Выберите время</label>
                      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
                        {timeSlots.map((time) => {
                          const isSelected = selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={cn(
                                "flex h-[42px] touch-manipulation items-center justify-center rounded-[8px] border text-[13px] transition-colors",
                                isSelected
                                  ? "border-[#0f1724] bg-[#0f1724] text-white"
                                  : "border-[#e5e7eb] bg-white text-[#1a2233] hover:border-[#c5c9d1]"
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

              <div className="pt-6 text-center">
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`h-[46px] w-[200px] touch-manipulation rounded-md text-[15px] font-medium text-white shadow-sm transition-colors duration-300 ${
                    isFormValid
                      ? "bg-[#EF3124] shadow-[#EF3124]/20 hover:bg-[#d82d20]"
                      : "cursor-not-allowed bg-[#bfc2c9]"
                  }`}
                >
                  Готово
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="w-full shrink-0 lg:w-[381px]">
          <Step2ProductsSection selected={selectedStep2Products} onToggle={toggleStep2Product} />
        </div>
      </div>
    </div>
  );
}
