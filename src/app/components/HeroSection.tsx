import { Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with noise texture effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background"></div>
      <div className="absolute inset-0 opacity-[0.015] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]"></div>
      
      {/* Floating decorative images */}
      <div className="absolute top-20 right-10 w-32 h-32 opacity-20 blur-sm animate-pulse">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1639817754460-9af351966008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMHNoYXBlcyUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MjAyMTgyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Decorative"
          width={128}
          height={128}
          className="rounded-2xl"
        />
      </div>
      <div className="absolute bottom-40 left-10 w-40 h-40 opacity-10 blur-sm animate-pulse" style={{ animationDelay: '1s' }}>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1630432198429-e5bebf02a377?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xvZ3JhcGhpYyUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzIwOTkwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Decorative"
          width={160}
          height={160}
          className="rounded-2xl"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Powered by AI</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Преврати текст в{" "}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                шедевр
              </span>{" "}
              за секунду
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/60 mb-8 max-w-2xl mx-auto lg:mx-0">
              Создавайте уникальные изображения с помощью искусственного интеллекта. 
              Просто опишите, что вы хотите увидеть, и наш ИИ воплотит это в реальность.
            </p>

            {/* Input Section */}
            <div className="relative max-w-2xl mx-auto lg:mx-0">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                <div className="h-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl border-2 border-dashed border-white/20 flex items-center justify-center">
                  <span className="text-foreground/40 text-lg">Генерация изображений по тексту</span>
                </div>
              </div>
              
              <div className="flex items-center gap-6 mt-6 text-sm text-foreground/60">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span>Быстрая генерация</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Высокое качество</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Abstract 3D renders */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1752350434950-50e8df9c268e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwcmVuZGVyJTIwcHVycGxlJTIwYmx1ZXxlbnwxfHx8fDE3NzIwOTU4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="AI Generated Art"
                width={600}
                height={600}
                className="relative rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}