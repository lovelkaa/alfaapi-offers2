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

  useEffect(() => {
    inputRef.current?.focus();
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 5);
    setCode(val);

    if (val.length === 5) {
      setTimeout(onSuccess, 300);
    }
  };

  const mins = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const secs = (timeLeft % 60).toString().padStart(2, "0");

  return (
    <div className="mx-auto max-w-md animate-in fade-in py-6 text-center font-sans duration-500 md:py-8">
      <div className="mb-8">
        <span className="bg-neutral-100 px-3 py-1.5 text-xs font-medium tracking-wide text-neutral-500">
          ЭТО МАКЕТ. ВВЕДИТЕ ЛЮБЫЕ 5 ЦИФР
        </span>
      </div>

      <p className="mb-8 text-[15px] font-medium text-[#555555]">
        Код отправлен на {phone || "+7 977 105 50 35"}
      </p>

      <div className="relative mb-8 flex justify-center gap-2.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex h-[52px] w-[42px] items-center justify-center rounded-md bg-[#f4f4f4] text-2xl font-medium text-[#333] transition-all"
          >
            {code[i] || ""}
          </div>
        ))}
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          value={code}
          onChange={handleChange}
          className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
        />
      </div>

      <p className="mb-5 text-[13.5px] text-[#999999]">
        Запросить повторно можно через {mins}:{secs}
      </p>

      <button
        type="button"
        className="border-b border-dashed border-[#999999] pb-[1px] text-[13.5px] text-[#999999] transition-colors hover:border-[#555] hover:text-[#555]"
      >
        Не приходит сообщение?
      </button>
    </div>
  );
}
