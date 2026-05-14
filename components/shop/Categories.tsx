"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "с заботой\nо волосах",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=200&h=200&fit=crop",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: 2,
    name: "Fariza x\nArive",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    gradient: "from-pink-300 to-pink-400",
  },
  {
    id: 3,
    name: "DARLING*\nдо -35%",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=200&h=200&fit=crop",
    gradient: "from-red-400 to-pink-500",
  },
  {
    id: 4,
    name: "уход\nс Пози",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop",
    gradient: "from-lime-300 to-green-400",
  },
  {
    id: 5,
    name: "берем\nна весну",
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=200&h=200&fit=crop",
    gradient: "from-green-300 to-emerald-400",
  },
  {
    id: 6,
    name: "мой день\nс okolo",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop",
    gradient: "from-amber-300 to-orange-400",
  },
  {
    id: 7,
    name: "наши\nсоцсети",
    image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=200&h=200&fit=crop",
    gradient: "from-orange-400 to-red-500",
  },
  {
    id: 8,
    name: "меньше\n700 ₽",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop",
    gradient: "from-pink-200 to-pink-300",
  },
  {
    id: 9,
    name: "видели их\nв TikTok",
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=200&h=200&fit=crop",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    id: 10,
    name: "карты\nв подарок",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=200&h=200&fit=crop",
    gradient: "from-lime-400 to-green-500",
  },
  {
    id: 11,
    name: "скидки",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop",
    gradient: "from-lime-300 to-yellow-400",
  },
  {
    id: 12,
    name: "журнал",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop",
    gradient: "from-pink-400 to-rose-500",
  },
];

export default function Categories() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Проверяем возможность скролла, чтобы скрывать/показывать стрелочки
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      // На телефонах листаем поменьше, на ПК побольше
      const scrollAmount = window.innerWidth > 768 ? 400 : 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-6 bg-white w-full">
      <div className="max-w-[1400px] mx-auto relative px-2 sm:px-4">
        {/* Left arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 sm:left-2 top-[30%] z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white/95 shadow-md rounded-full text-gray-600 hover:text-black transition-all border border-gray-100"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
        )}

        {/* Right arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 sm:right-2 top-[30%] z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white/95 shadow-md rounded-full text-gray-600 hover:text-black transition-all border border-gray-100"
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        )}

        {/* Categories scroll container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex items-start gap-3 sm:gap-6 overflow-x-auto hide-scrollbar px-2 sm:px-6 py-2 justify-start xl:justify-center scroll-smooth"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              className="category-item flex flex-col items-center gap-2 min-w-[68px] sm:min-w-[76px] group flex-shrink-0"
            >
              {/* Circle with image */}
              <div className="category-circle w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shadow-sm ring-2 ring-gray-100 hover:ring-gray-300 transition-all cursor-pointer">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              {/* Label */}
              <span className="text-[10px] sm:text-xs text-center text-gray-700 whitespace-pre-line leading-tight font-normal">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}