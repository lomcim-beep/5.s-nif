import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Maximize2, Minimize2 } from 'lucide-react';
import { TURKCE_5_CURRICULUM } from '../data/curriculum';

interface SmartboardViewProps {
  selectedThemeId: string;
  onSelectTheme: (id: string) => void;
  boardMode: boolean;
  onToggleBoardMode: () => void;
}

export default function SmartboardView({
  selectedThemeId,
  onSelectTheme,
  boardMode,
  onToggleBoardMode,
}: SmartboardViewProps) {
  const theme = TURKCE_5_CURRICULUM.find((t) => t.id === selectedThemeId) ?? TURKCE_5_CURRICULUM[0];
  const [slideIndex, setSlideIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large'>('normal');

  useEffect(() => {
    setSlideIndex(0);
    setShowAnswer(false);
  }, [selectedThemeId]);

  const slides = theme.slides;
  const activeSlide = slides[Math.min(slideIndex, slides.length - 1)] ?? slides[0];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => Math.min(prev + 1, slides.length - 1));
        setShowAnswer(false);
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => Math.max(prev - 1, 0));
        setShowAnswer(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [slides.length]);

  return (
    <div className="space-y-6">
      {/* Üst Tema Seçici ve Tahta Araç Çubuğu */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <label htmlFor="board-theme-select" className="text-xs font-semibold text-slate-600">
            Tema:
          </label>
          <select
            id="board-theme-select"
            value={theme.id}
            onChange={(e) => onSelectTheme(e.target.value)}
            className="text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:border-blue-700 focus:outline-none"
          >
            {TURKCE_5_CURRICULUM.map((t) => (
              <option key={t.id} value={t.id}>
                {t.order}. {t.title}
              </option>
            ))}
          </select>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            Slayt {slideIndex + 1} / {slides.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFontScale((s) => (s === 'normal' ? 'large' : 'normal'))}
            className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {fontScale === 'large' ? 'Yazıyı Küçült (A-)' : 'Sınıf Boyutu (A+)'}
          </button>

          <button
            type="button"
            onClick={onToggleBoardMode}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {boardMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{boardMode ? 'Normal Görünüm' : 'Tam Ekran Tahta'}</span>
          </button>
        </div>
      </div>

      {/* Ana Sunum Sahnesi */}
      <section className="bg-white border border-slate-200 rounded-xl p-8 lg:p-12 space-y-8">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="text-xs font-medium text-slate-500">
            5. Sınıf Türkçe · {theme.order}. Tema: {theme.title}
          </div>
          <h1
            className={`font-display font-bold text-slate-900 tracking-tight ${
              fontScale === 'large' ? 'text-3xl lg:text-4xl' : 'text-2xl lg:text-3xl'
            }`}
          >
            {activeSlide.title}
          </h1>
          <p className={fontScale === 'large' ? 'text-lg text-slate-600' : 'text-base text-slate-600'}>
            {activeSlide.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sol Açıklama ve Altın Kural */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="font-sans text-xs font-semibold text-slate-500">Tanım</h2>
              <p
                className={`text-slate-800 leading-relaxed ${
                  fontScale === 'large' ? 'text-lg' : 'text-base'
                }`}
              >
                {activeSlide.definition}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-xs font-semibold text-blue-800">Öğretmen İpucu ve Kural</div>
              <p className={fontScale === 'large' ? 'text-base text-slate-800' : 'text-sm text-slate-800'}>
                {activeSlide.rule}
              </p>
            </div>
          </div>

          {/* Sağ Tahta Örnekleri */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-sans text-xs font-semibold text-slate-500">Tahta Örnekleri</h2>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
              {activeSlide.examples.map((ex, idx) => (
                <div key={idx} className="p-5 space-y-1.5">
                  <p
                    className={`font-medium text-slate-900 ${
                      fontScale === 'large' ? 'text-xl leading-snug' : 'text-base leading-relaxed'
                    }`}
                  >
                    {ex.sentence}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold text-blue-800">{ex.highlight}</span>
                    <span aria-hidden="true" className="text-slate-400">·</span>
                    <span className="text-slate-600">{ex.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sınıf İçi Tartışma Sorusu */}
        <div className="bg-slate-900 text-white rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-300">Sınıf Sorusu</div>
            <p className={fontScale === 'large' ? 'text-xl font-medium' : 'text-base font-medium'}>
              {activeSlide.classQuestion}
            </p>
            {showAnswer && (
              <p className="text-emerald-300 font-medium pt-1 text-base">
                Cevap: {activeSlide.classAnswer}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowAnswer((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white hover:bg-slate-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showAnswer ? 'Cevabı Gizle' : 'Cevabı Göster'}</span>
          </button>
        </div>

        {/* Alt Slayt Geçiş Kontrolleri */}
        <div className="pt-2 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={slideIndex === 0}
            onClick={() => {
              setSlideIndex((i) => Math.max(0, i - 1));
              setShowAnswer(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Önceki Slayt</span>
          </button>

          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSlideIndex(idx);
                  setShowAnswer(false);
                }}
                aria-label={`Slayt ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex ? 'w-8 bg-blue-800' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={slideIndex >= slides.length - 1}
            onClick={() => {
              setSlideIndex((i) => Math.min(slides.length - 1, i + 1));
              setShowAnswer(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Sonraki Slayt</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
