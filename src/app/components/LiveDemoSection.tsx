import { useState } from "react";
import { Wand2, Loader2, MessageSquare } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { sendMessage } from "../services/gigachat";

const styles = [
  { id: 'realistic', name: 'Реализм', icon: '🎨' },
  { id: 'anime', name: 'Аниме', icon: '🎌' },
  { id: '3d', name: '3D Рендер', icon: '🎲' },
  { id: 'art', name: 'Арт', icon: '🖼️' },
  { id: 'cyberpunk', name: 'Киберпанк', icon: '🤖' },
  { id: 'fantasy', name: 'Фэнтези', icon: '✨' }
];




export function LiveDemoSection() {
  const [selectedStyle, setSelectedStyle] = useState('realistic');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [history, setHistory] = useState([{role: 'system', content: 'Ты генерируешь изображения по промпту. Отвечай описанием сгенерированного изображения.'}]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      const styleName = styles.find(s => s.id === selectedStyle)?.name || 'Реализм';
      const fullPrompt = `${prompt}. Стиль: ${styleName}.`;
      
      const response = await sendMessage(fullPrompt, history);
      setAiResponse(response);
      setHistory(prev => [...prev.slice(-5), {role: 'user', content: fullPrompt}, {role: 'assistant', content: response}]);
    } catch (error) {
      setAiResponse('Ошибка генерации. Попробуйте другой промпт.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-blue-900/10"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Попробуйте прямо сейчас
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Введите описание и выберите стиль для создания уникального изображения
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Controls */}
          <div className="space-y-6">
            {/* Prompt input */}
            <div>
              <label className="text-sm text-foreground/80 mb-2 block">Описание изображения</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Например: Космический корабль над футуристическим городом на закате..."
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-purple-500/50 focus:outline-none transition-colors resize-none h-32"
              />
            </div>

            {/* Style selector */}
            <div>
              <label className="text-sm text-foreground/80 mb-3 block">Выберите стиль</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      selectedStyle === style.id
                        ? 'bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-purple-500/50 shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                        : 'bg-white/5 border-white/10 hover:border-purple-500/30'
                    }`}
                  >
                    <div className="text-3xl mb-2">{style.icon}</div>
                    <div className="text-sm font-semibold">{style.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:shadow-[0_0_30px_rgba(124,58,237,0.8)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Генерация...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Сгенерировать изображение
                </>
              )}
            </button>
          </div>

          {/* Right - Preview */}
          <div className="relative">
            <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 overflow-hidden">
              {isGenerating && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center">
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-purple-500 mx-auto mb-4" />
                    <p className="text-sm text-foreground/60">Создаем изображение...</p>
                  </div>
                </div>
              )}
              
              {isGenerating ? (
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20 flex items-center justify-center">
                  <Loader2 className="w-16 h-16 animate-spin text-purple-400" />
                </div>
              ) : aiResponse ? (
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-green-900/20 to-emerald-900/20 flex flex-col items-center justify-center p-6 text-center">
                  <MessageSquare className="w-16 h-16 text-green-400 mb-4" />
                  <p className="text-sm bg-white/10 p-3 rounded-xl backdrop-blur-sm max-w-full max-h-48 overflow-y-auto">{aiResponse}</p>
                </div>
              ) : (
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20 flex items-center justify-center">
                  <Wand2 className="w-20 h-20 text-purple-500/50" />
                </div>
              )}

              {aiResponse && (
                <div className="mt-4 text-center text-sm text-green-400 font-semibold">
                  Сгенерировано с использованием GigaChat AI! Стиль: {styles.find(s => s.id === selectedStyle)?.name}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

