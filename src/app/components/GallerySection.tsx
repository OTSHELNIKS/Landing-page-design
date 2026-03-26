import { useState } from "react";
import { Filter } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface GalleryImage {
  id: number;
  url: string;
  category: string;
  prompt: string;
}

const categories = [
  { id: 'all', name: 'Все', icon: '🎨' },
  { id: 'landscape', name: 'Пейзажи', icon: '🏞️' },
  { id: 'character', name: 'Персонажи', icon: '👤' },
  { id: 'cyberpunk', name: 'Киберпанк', icon: '🤖' },
  { id: 'fantasy', name: 'Фэнтези', icon: '✨' },
  { id: 'space', name: 'Космос', icon: '🚀' }
];

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1728995025396-b5141e209455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbGFuZHNjYXBlJTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NzIwOTU4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "landscape",
    prompt: "Футуристический пейзаж"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1771896902068-55a3dfece2bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY2hhcmFjdGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyMDk1ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "character",
    prompt: "Фантастический персонаж"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1641650265007-b2db704cd9f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwY2l0eXxlbnwxfHx8fDE3NzIwODU5MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "cyberpunk",
    prompt: "Киберпанк город"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1681673819379-a183d9acf860?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMG5lYnVsYSUyMGNvc21pY3xlbnwxfHx8fDE3NzIwNjEzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "space",
    prompt: "Космическая туманность"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1662118535698-40b06d9d2481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0aWNhbCUyMGZvcmVzdCUyMGZhbnRhc3l8ZW58MXx8fHwxNzcyMDYzMjMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "fantasy",
    prompt: "Мистический лес"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1752350434950-50e8df9c268e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwcmVuZGVyJTIwcHVycGxlJTIwYmx1ZXxlbnwxfHx8fDE3NzIwOTU4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "landscape",
    prompt: "Абстрактная композиция"
  }
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Галерея работ
          </h2>
          <p className="text-lg text-foreground/60">
            Исследуйте тысячи изображений, созданных нашим сообществом
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex items-center gap-2 text-foreground/60 flex-shrink-0">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Фильтр:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-purple-500/50'
                  : 'bg-white/5 border-white/10 hover:border-purple-500/30'
              }`}
            >
              <span>{category.icon}</span>
              <span className="text-sm font-semibold">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/50"
            >
              <div className="aspect-square overflow-hidden">
                <ImageWithFallback
                  src={image.url}
                  alt={image.prompt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm text-white/90 mb-2">{image.prompt}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300">
                      {categories.find(c => c.id === image.category)?.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            Загрузить еще
          </button>
        </div>
      </div>
    </section>
  );
}
