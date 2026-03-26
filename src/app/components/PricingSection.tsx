import { Check } from "lucide-react";

interface PricingPlan {
  id: number;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: "Базовый",
    price: "Бесплатно",
    period: "",
    description: "Для начинающих и любителей",
    features: [
      "50 генераций в месяц",
      "Стандартное качество",
      "Базовые стили",
      "Размер до 512x512"
    ],
    highlighted: false
  },
  {
    id: 2,
    name: "Профессиональный",
    price: "990₽",
    period: "/месяц",
    description: "Для профессионалов и команд",
    features: [
      "Безлимитные генерации",
      "Высокое качество (HD)",
      "Все стили и фильтры",
      "Размер до 2048x2048",
      "Приоритетная генерация",
      "API доступ"
    ],
    highlighted: true
  },
  {
    id: 3,
    name: "Корпоративный",
    price: "По запросу",
    period: "",
    description: "Для крупного бизнеса",
    features: [
      "Безлимитные генерации",
      "Максимальное качество (4K)",
      "Кастомные модели",
      "Приватный сервер",
      "Персональная поддержка",
      "SLA гарантии"
    ],
    highlighted: false
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Выберите ваш тариф
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Начните создавать бесплатно или выберите план для расширенных возможностей
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative backdrop-blur-xl rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-white/10 border-2 border-yellow-500/50 shadow-[0_0_40px_rgba(234,179,8,0.2)] scale-105"
                  : "bg-white/5 border border-white/10 hover:border-purple-500/50"
              }`}
            >
              {/* Highlighted badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full text-xs font-bold text-black">
                  Популярный
                </div>
              )}

              {/* Plan header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-foreground/60 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-foreground/60">{plan.period}</span>
                  )}
                </div>
              </div>

              {/* Features list */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.highlighted
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-purple-500/20 text-purple-400"
                    }`}>
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]"
                    : "bg-white/10 border border-white/20 text-foreground hover:bg-white/20"
                }`}
              >
                {plan.id === 3 ? "Связаться с нами" : "Начать"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
