import { useState } from "react";
import { Mail, Send } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-pink-900/10 border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
              <Mail className="w-7 h-7 text-purple-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Подпишитесь на новости
            </h2>
            <p className="text-foreground/60 max-w-xl mx-auto">
              Получайте еженедельные обновления о новых функциях, советы по созданию промптов и эксклюзивные предложения
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Введите ваш email"
                required
                className="w-full px-6 py-4 pr-32 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500/50 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={isSubmitted}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 font-semibold hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitted ? (
                  <>✓ Готово</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Подписаться</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-foreground/50 mt-4 text-center">
              Мы уважаем вашу конфиденциальность. Отписаться можно в любое время.
            </p>
          </form>

          {isSubmitted && (
            <div className="mt-6 text-center text-green-400 font-semibold animate-pulse">
              Спасибо за подписку! Проверьте ваш email.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
