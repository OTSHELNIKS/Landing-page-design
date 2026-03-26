import { useState, useRef, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ComparisonImage {
  before: string;
  after: string;
  title: string;
}

const comparisonData: ComparisonImage = {
  before: "https://images.unsplash.com/photo-1730206562928-0efd62560435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFydGlzdCUyMHdvcmtzcGFjZSUyMHRvb2xzfGVufDF8fHx8MTc3MjA5OTA2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  after: "https://images.unsplash.com/photo-1728995025396-b5141e209455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbGFuZHNjYXBlJTIwZGlnaXRhbCUyMGFydHxlbnwxfHx8fDE3NzIwOTU4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  title: "Футуристический пейзаж на закате"
};

export function BeforeAfterSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging && e.touches[0]) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            От идеи к шедевру
          </h2>
          <p className="text-lg text-foreground/60">
            Посмотрите, как простое описание превращается в потрясающее изображение
          </p>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-4 md:p-8">
          {/* Comparison container */}
          <div
            ref={containerRef}
            className="relative aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none"
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            {/* After image (full) */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src={comparisonData.after}
                alt="After"
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/50 backdrop-blur-sm">
                <span className="text-sm font-semibold text-green-400">После AI</span>
              </div>
            </div>

            {/* Before image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <ImageWithFallback
                src={comparisonData.before}
                alt="Before"
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-500/50 backdrop-blur-sm">
                <span className="text-sm font-semibold text-blue-400">Промпт</span>
              </div>
            </div>

            {/* Slider line and handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center">
                <div className="flex gap-1">
                  <div className="w-0.5 h-4 bg-gray-400"></div>
                  <div className="w-0.5 h-4 bg-gray-400"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="mt-6 text-center">
            <h3 className="text-xl font-semibold mb-2">{comparisonData.title}</h3>
            <p className="text-sm text-foreground/60">
              Перетащите ползунок, чтобы увидеть трансформацию
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
