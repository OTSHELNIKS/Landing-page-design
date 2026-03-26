import { ImageWithFallback } from "./figma/ImageWithFallback";

const partners = [
  { id: 1, name: "Adobe", logo: "🎨" },
  { id: 2, name: "Microsoft", logo: "🪟" },
  { id: 3, name: "Google", logo: "🔍" },
  { id: 4, name: "Meta", logo: "📘" },
  { id: 5, name: "Amazon", logo: "📦" },
  { id: 6, name: "Apple", logo: "🍎" }
];

export function PartnersSection() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm text-foreground/60 uppercase tracking-wider mb-4">
            Нам доверяют
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Ведущие компании мира
          </h2>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="flex items-center justify-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 aspect-square group hover:scale-105"
            >
              <div className="text-center">
                <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">
                  {partner.logo}
                </div>
                <p className="text-xs text-foreground/60 font-semibold">{partner.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-foreground/60">
            Более 500+ компаний используют ArtGen для создания контента
          </p>
        </div>
      </div>
    </section>
  );
}
