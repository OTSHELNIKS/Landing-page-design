import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Example {
  id: number;
  imageUrl: string;
  prompt: string;
}

const examples: Example[] = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1728995025396-b5141e209455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbGFuZHNjYXBlJTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NzIwOTU4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prompt: "Футуристический пейзаж с неоновым городом на закате"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1771896902068-55a3dfece2bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY2hhcmFjdGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyMDk1ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prompt: "Фантастический персонаж в стиле киберпанк"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1641650265007-b2db704cd9f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwY2l0eXxlbnwxfHx8fDE3NzIwODU5MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prompt: "Киберпанк город с неоновыми огнями ночью"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1681673819379-a183d9acf860?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMG5lYnVsYSUyMGNvc21pY3xlbnwxfHx8fDE3NzIwNjEzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prompt: "Космическая туманность с яркими звездами"
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1662118535698-40b06d9d2481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0aWNhbCUyMGZvcmVzdCUyMGZhbnRhc3l8ZW58MXx8fHwxNzcyMDYzMjMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prompt: "Мистический лес с волшебным свечением"
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1752350434950-50e8df9c268e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwcmVuZGVyJTIwcHVycGxlJTIwYmx1ZXxlbnwxfHx8fDE3NzIwOTU4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    prompt: "Абстрактная 3D композиция в фиолетовых тонах"
  }
];

export function ExamplesSection() {
  return (
    <section id="examples" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Примеры работ
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Взгляните на то, что можно создать с помощью нашей технологии ИИ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example) => (
            <div
              key={example.id}
              className="group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/50"
            >
              {/* Glassmorphism card */}
              <div className="aspect-square overflow-hidden">
                <ImageWithFallback
                  src={example.imageUrl}
                  alt={example.prompt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm text-white/90">
                    {example.prompt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
