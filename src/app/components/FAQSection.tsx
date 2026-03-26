import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "Как работает генерация изображений?",
    answer: "Наш сервис использует передовые нейронные сети для преобразования текстовых описаний в изображения. Вы просто вводите описание того, что хотите увидеть, выбираете стиль, и ИИ создаёт уникальное изображение за несколько секунд."
  },
  {
    id: 2,
    question: "Могу ли я использовать сгенерированные изображения коммерчески?",
    answer: "Да! Все изображения, созданные на платных тарифах (Профессиональный и Корпоративный), могут использоваться в коммерческих целях без дополнительных лицензионных отчислений. Бесплатный тариф предполагает только личное использование."
  },
  {
    id: 3,
    question: "Сколько времени занимает генерация одного изображения?",
    answer: "Обычно генерация занимает от 5 до 15 секунд в зависимости от сложности запроса и выбранного качества. Пользователи премиум-тарифов получают приоритетную обработку и более быстрые результаты."
  },
  {
    id: 4,
    question: "Какие стили изображений доступны?",
    answer: "Мы поддерживаем широкий спектр стилей: реализм, аниме, 3D-рендеры, цифровое искусство, киберпанк, фэнтези, масляная живопись, акварель и многие другие. Новые стили добавляются регулярно на основе запросов пользователей."
  },
  {
    id: 5,
    question: "Можно ли редактировать уже созданные изображения?",
    answer: "Да, на тарифе Профессиональный и выше доступна функция редактирования изображений. Вы можете изменять отдельные элементы, применять фильтры, изменять разрешение и многое другое."
  },
  {
    id: 6,
    question: "Что делать, если результат не соответствует ожиданиям?",
    answer: "Попробуйте уточнить ваш промпт, добавив больше деталей или изменив формулировку. Также вы можете регенерировать изображение несколько раз - каждый результат будет уникальным. Мы также предоставляем гайд по написанию эффективных промптов."
  }
];

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Частые вопросы
          </h2>
          <p className="text-lg text-foreground/60">
            Ответы на самые популярные вопросы о нашем сервисе
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/30"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-white/5"
              >
                <span className="font-semibold text-lg pr-4">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                    openId === item.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openId === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 text-foreground/70 leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-foreground/60 mb-4">Не нашли ответ на свой вопрос?</p>
          <button className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            Связаться с поддержкой
          </button>
        </div>
      </div>
    </section>
  );
}
