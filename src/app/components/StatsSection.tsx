import { useEffect, useState, useRef } from "react";
import { Users, Image as ImageIcon, Zap, Award } from "lucide-react";

interface Stat {
  id: number;
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  {
    id: 1,
    icon: <Users className="w-8 h-8" />,
    value: 50000,
    suffix: "+",
    label: "Активных пользователей"
  },
  {
    id: 2,
    icon: <ImageIcon className="w-8 h-8" />,
    value: 2000000,
    suffix: "+",
    label: "Изображений создано"
  },
  {
    id: 3,
    icon: <Zap className="w-8 h-8" />,
    value: 98,
    suffix: "%",
    label: "Довольных клиентов"
  },
  {
    id: 4,
    icon: <Award className="w-8 h-8" />,
    value: 15,
    suffix: "+",
    label: "Наград получено"
  }
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={elementRef} className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="text-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-foreground/60 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
