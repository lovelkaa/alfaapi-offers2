"use client";

import { AlfaLogo, GoldenAppleLogo } from "@/components/logos";

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Logos */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <AlfaLogo size={32} className="fill-[#EF3124]" />
              <span className="text-white/20">×</span>
              <GoldenAppleLogo size={32} className="text-[#D4FF00]" />
            </div>
            <p className="text-white/40 text-sm">
              Партнёрская программа Альфа-Банка и Золотого Яблока
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Контакты</h4>
            <div className="space-y-3">
              <a
                href="tel:+78007755575"
                className="flex items-center gap-3 text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm">8 800 775-55-75</span>
              </a>
              <p className="text-white/30 text-xs">Бесплатно по России</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2026 Альфа-Банк. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-white/50 transition-colors text-sm">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-white/30 hover:text-white/50 transition-colors text-sm">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
