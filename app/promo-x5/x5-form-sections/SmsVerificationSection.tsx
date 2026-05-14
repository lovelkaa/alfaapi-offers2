// src/components/sections/SmsVerificationSection.tsx
"use client";

import { useState, useEffect, useRef } from "react";

interface SmsVerificationProps {
  phone: string;
  onSuccess: () => void;
}

export function SmsVerificationSection({ phone, onSuccess }: SmsVerificationProps) {
  const [code, setCode] = useState("");
  const [timeLeft, setTimeLeft] = useState(52);
  const inputRef = useRef<HTMLInputElement>(null);

  // Автофокус при загрузке компонента и таймер обратного отсчета
  useEffect(() => {
    inputRef.current?.focus();
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Оставляем только цифры, максимум 5
    const val = e.target.value.replace(/\D/g, "").slice(0, 5);
    setCode(val);

    // Если введено 5 цифр — считаем, что код верный (т.к. это макет)
    if (val.length === 5) {
      // Небольшая задержка, чтобы пользователь увидел 5-ю цифру
      setTimeout(onSuccess, 300);
    }
  };

  // Форматирование времени для таймера
  const mins = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const secs = (timeLeft % 60).toString().padStart(2, "0");

  return (
    <div className="max-w-md mx-auto text-center font-sans py-10 md:py-20 animate-in fade-in duration-500">

      {/* Подсказка о том, что это макет */}
      <div className="mb-8">
        <span className="bg-neutral-100 text-neutral-500 text-xs px-3 py-1.5 font-medium tracking-wide">
          ЭТО МАКЕТ. ВВЕДИТЕ ЛЮБЫЕ 5 ЦИФР
        </span>
      </div>

      <p className="text-[#555555] text-[15px] font-medium mb-8">
        Код отправлен на {phone || "+7 977 105 50 35"}
      </p>

      {/* Поле ввода (визуальные блоки + скрытый реальный инпут) */}
      <div className="relative flex justify-center gap-2.5 mb-8">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-[42px] h-[52px] bg-[#f4f4f4] rounded-md flex items-center justify-center text-2xl font-medium text-[#333] transition-all"
          >
            {code[i] || ""}
          </div>
        ))}
        {/* Невидимый инпут поверх блоков для нативного поведения клавиатуры */}
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          value={code}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
        />
      </div>

      <p className="text-[#999999] text-[13.5px] mb-5">
        Запросить повторно можно через {mins}:{secs}
      </p>

      <button className="text-[#999999] text-[13.5px] border-b border-dashed border-[#999999] pb-[1px] hover:text-[#555] hover:border-[#555] transition-colors">
        Не приходит сообщение?
      </button>
    </div>
  );
}