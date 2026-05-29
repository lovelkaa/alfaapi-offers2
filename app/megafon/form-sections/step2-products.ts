export interface Step2Product {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const step2Products: Step2Product[] = [
  {
    id: "INDIVIDUAL_SALARY_CLIENT",
    title: "ИЗК",
    description: "Для клиентов зарплатной карты",
    icon: "/megafon-alfa/step2/salary.svg",
  },
  {
    id: "SAVINGS_ACCOUNT",
    title: "Накопительный счёт",
    description: "Для накоплений и процентов",
    icon: "/megafon-alfa/step2/savings.svg",
  },
  {
    id: "ALPHA_SMART",
    title: "Подписка",
    description: "Больше выгоды и привилегий",
    icon: "/megafon-alfa/step2/subscription.svg",
  },
  {
    id: "ALPHA_CHECK",
    title: "Альфа-чек",
    description: "SMS-уведомления об операциях",
    icon: "/megafon-alfa/step2/alpha-check.svg",
  },
  {
    id: "COMBO_ACCOUNT",
    title: "Комбо счёт",
    description: "Кредитный лимит к дебетовой карте",
    icon: "/megafon-alfa/step2/combo.svg",
  },
  {
    id: "BROKERAGE_ACCOUNT",
    title: "Брокерский счёт",
    description: "Инвестиционный продукт",
    icon: "/megafon-alfa/step2/brokerage.svg",
  },
];
