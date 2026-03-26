import { useState } from "react";
import { Palette, Coins, X, Mail, Lock, Moon, Sun, Globe, Menu } from "lucide-react";
import { useApp } from "../context/AppContext";

interface HeaderProps {
  tokens?: number;
}

export function Header({ tokens = 150 }: HeaderProps) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme, language, setLanguage } = useApp();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ArtGen
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" onClick={(e) => handleSmoothScroll(e, '#features')} className="text-sm text-foreground/80 hover:text-foreground transition-colors">
                {language === 'ru' ? 'Возможности' : 'Features'}
              </a>
              <a href="#pricing" onClick={(e) => handleSmoothScroll(e, '#pricing')} className="text-sm text-foreground/80 hover:text-foreground transition-colors">
                {language === 'ru' ? 'Цены' : 'Pricing'}
              </a>
              <a href="#examples" onClick={(e) => handleSmoothScroll(e, '#examples')} className="text-sm text-foreground/80 hover:text-foreground transition-colors">
                {language === 'ru' ? 'Примеры' : 'Examples'}
              </a>
            </nav>

            {/* Right side controls */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Language switcher */}
              <button
                onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                aria-label="Change language"
              >
                <Globe className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase">{language}</span>
              </button>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="hidden sm:flex w-10 h-10 rounded-lg bg-white/5 border border-white/10 items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Token counter */}
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20">
                <Coins className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-semibold text-yellow-500">{tokens}</span>
                <span className="text-xs text-foreground/60">{language === 'ru' ? 'токенов' : 'tokens'}</span>
              </div>

              {/* Login Button */}
              <button 
                onClick={() => setIsLoginOpen(true)}
                className="hidden sm:block px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all duration-300"
              >
                {language === 'ru' ? 'Войти' : 'Sign In'}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/10 space-y-4">
              <a href="#features" onClick={(e) => handleSmoothScroll(e, '#features')} className="block text-sm text-foreground/80 hover:text-foreground transition-colors">
                {language === 'ru' ? 'Возможности' : 'Features'}
              </a>
              <a href="#pricing" onClick={(e) => handleSmoothScroll(e, '#pricing')} className="block text-sm text-foreground/80 hover:text-foreground transition-colors">
                {language === 'ru' ? 'Цены' : 'Pricing'}
              </a>
              <a href="#examples" onClick={(e) => handleSmoothScroll(e, '#examples')} className="block text-sm text-foreground/80 hover:text-foreground transition-colors">
                {language === 'ru' ? 'Примеры' : 'Examples'}
              </a>
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={toggleTheme}
                  className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span className="text-sm">{theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>
                <button
                  onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
                  className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-sm uppercase">{language === 'ru' ? 'EN' : 'RU'}</span>
                </button>
              </div>
              <button 
                onClick={() => {
                  setIsLoginOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all duration-300"
              >
                {language === 'ru' ? 'Войти' : 'Sign In'}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsLoginOpen(false)}
          ></div>

          {/* Modal */}
          <div className="relative w-full max-w-md">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-xl opacity-30"></div>
            
            {/* Modal content */}
            <div className="relative backdrop-blur-xl bg-background/95 border border-white/20 rounded-3xl p-8">
              {/* Close button */}
              <button
                onClick={() => setIsLoginOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <Palette className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    ArtGen
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-2">Добро пожаловать!</h2>
                <p className="text-sm text-foreground/60">Войдите, чтобы начать создавать</p>
              </div>

              {/* Form */}
              <form className="space-y-4">
                {/* Email input */}
                <div>
                  <label className="text-sm text-foreground/80 mb-2 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500/50 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Password input */}
                <div>
                  <label className="text-sm text-foreground/80 mb-2 block">Пароль</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500/50 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Remember me & Forgot password */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/5" />
                    <span className="text-foreground/60">Запомнить меня</span>
                  </label>
                  <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">
                    Забыли пароль?
                  </a>
                </div>

                {/* Login button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:shadow-[0_0_30px_rgba(124,58,237,0.8)] transition-all duration-300"
                >
                  Войти
                </button>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-background/95 text-foreground/60">или</span>
                  </div>
                </div>

                {/* Social login */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    className="py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
                  >
                    Google
                  </button>
                  <button
                    type="button"
                    className="py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm"
                  >
                    GitHub
                  </button>
                </div>

                {/* Sign up link */}
                <p className="text-center text-sm text-foreground/60">
                  Нет аккаунта?{" "}
                  <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors font-semibold">
                    Зарегистрироваться
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}