import { MessageSquareText, Palette, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Step {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    id: 1,
    icon: <MessageSquareText className="w-8 h-8" />,
    title: "Опишите текст",
    description: "Введите описание того, что вы хотите увидеть. Будьте конкретны и креативны."
  },
  {
    id: 2,
    icon: <Palette className="w-8 h-8" />,
    title: "Выберите стиль",
    description: "Выберите художественный стиль: реализм, аниме, арт, 3D и многое другое."
  },
  {
    id: 3,
    icon: <Sparkles className="w-8 h-8" />,
    title: "Получите результат",
    description: "Наш ИИ создаст уникальное изображение за считанные секунды."
  }
];

export function HowItWorksSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background decorative images */}
      <div className="absolute top-10 left-0 w-64 h-64 opacity-5 blur-2xl">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1730206562928-0efd62560435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFydGlzdCUyMHdvcmtzcGFjZSUyMHRvb2xzfGVufDF8fHx8MTc3MjA5OTA2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Background decoration"
          width={256}
          height={256}
          className="rounded-3xl"
        />
      </div>
      <div className="absolute bottom-10 right-0 w-72 h-72 opacity-5 blur-2xl">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1765539160785-e7953620488f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwY3JlYXRpb24lMjBwcm9jZXNzfGVufDF8fHx8MTc3MjA5OTA2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Background decoration"
          width={288}
          height={288}
          className="rounded-3xl"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Как это работает
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Простой процесс создания уникальных изображений за три шага
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent"></div>
              )}
              
              {/* Card with glassmorphism */}
              <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 group">
                {/* Hover glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/0 to-purple-600/0 rounded-2xl blur opacity-0 group-hover:opacity-30 group-hover:from-blue-600/50 group-hover:to-purple-600/50 transition duration-300"></div>
                
                <div className="relative">
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-xl font-bold shadow-lg">
                    {step.id}
                  </div>
                  
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center text-purple-400 mb-6 mt-4">
                    {step.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-foreground/60">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}