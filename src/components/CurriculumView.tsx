import { useState } from 'react';
import { BookOpen, Check, ChevronRight, Presentation, Eye, EyeOff } from 'lucide-react';
import { CurriculumTheme, TURKCE_5_CURRICULUM } from '../data/curriculum';
import heroDeskImg from '../assets/images/hero_turkce_desk_1796797700759.jpg';

interface CurriculumViewProps {
  selectedThemeId: string;
  onSelectTheme: (id: string) => void;
  completedKazanimlar: Record<string, boolean>;
  onToggleKazanim: (code: string) => void;
  teacherNotes: Record<string, string>;
  onUpdateNote: (themeId: string, note: string) => void;
  onOpenSmartboard: (themeId: string) => void;
}

type ThemeTab = 'kazanimlar' | 'konular' | 'metin';

export default function CurriculumView({
  selectedThemeId,
  onSelectTheme,
  completedKazanimlar,
  onToggleKazanim,
  teacherNotes,
  onUpdateNote,
  onOpenSmartboard,
}: CurriculumViewProps) {
  const [activeTab, setActiveTab] = useState<ThemeTab>('kazanimlar');
  const [largeReadingText, setLargeReadingText] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const selectedTheme: CurriculumTheme =
    TURKCE_5_CURRICULUM.find((t) => t.id === selectedThemeId) ?? TURKCE_5_CURRICULUM[0];

  const totalKazanim = TURKCE_5_CURRICULUM.reduce((sum, t) => sum + t.kazanimlar.length, 0);
  const totalCompleted = TURKCE_5_CURRICULUM.reduce(
    (sum, t) => sum + t.kazanimlar.filter((k) => completedKazanimlar[k.code]).length,
    0
  );
  const overallPercent = totalKazanim > 0 ? Math.round((totalCompleted / totalKazanim) * 100) : 0;

  const themeDoneCount = selectedTheme.kazanimlar.filter((k) => completedKazanimlar[k.code]).length;

  const toggleAnswer = (key: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* Üst Müfredat Özeti — 2 Sütunlu Dengeli Görünüm */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>5. Sınıf Türkçe Dersi Öğretim Programı</span>
              <span aria-hidden="true">·</span>
              <span>8 Tema</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalCompleted}/{totalKazanim} Kazanım (%{overallPercent})</span>
            </div>
            <h1 className="font-display text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              Müfredat ve Haftalık Ders Masası
            </h1>
            <p className="text-sm lg:text-base text-slate-600 leading-relaxed max-w-2xl">
              Tüm yılın temalarını, MEB kazanım kodlarını, akıllı tahta konu anlatımlarını ve örnek okuma metinlerini tek çalışma alanından yönetin.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm text-slate-700">
              <div>
                <div className="text-xs text-slate-500">Seçili Tema</div>
                <div className="font-semibold text-slate-900">
                  {selectedTheme.order}. {selectedTheme.title}
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-500">Tema Süresi</div>
                <div className="font-mono tabular-nums font-medium text-slate-900">
                  {selectedTheme.hours} Ders Saati
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenSmartboard(selectedTheme.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              <span>Tahtaya Yansıt</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
          {!heroImgFailed ? (
            <img
              src={heroDeskImg}
              alt="5. Sınıf Türkçe öğretmen masası, klasik kitaplar ve defterler"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
              <BookOpen className="w-8 h-8 mb-2 text-slate-500" />
              <span className="text-sm font-medium text-slate-700">5. Sınıf Türkçe Arşivi</span>
            </div>
          )}
        </div>
      </section>

      {/* Ana Çalışma Alanı: Sol Tema Dizini + Sağ Tema Detayı */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sol Sütun: 8 Temalık Müfredat Listesi */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="px-2 pb-2 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-sans text-sm font-semibold text-slate-900">Öğretim Temaları</h2>
            <span className="text-xs font-mono tabular-nums text-slate-500">1 – 8</span>
          </div>

          <nav aria-label="Türkçe Müfredat Temaları" className="space-y-1">
            {TURKCE_5_CURRICULUM.map((theme) => {
              const isSelected = theme.id === selectedTheme.id;
              const done = theme.kazanimlar.filter((k) => completedKazanimlar[k.code]).length;
              const total = theme.kazanimlar.length;

              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    onSelectTheme(theme.id);
                    setRevealedAnswers({});
                  }}
                  className={`w-full text-left px-3 py-3 rounded-lg transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {theme.order}.
                      </span>
                      <span className="text-sm font-semibold truncate">{theme.title}</span>
                    </div>
                    <div
                      className={`text-xs mt-0.5 truncate ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {theme.period} · <span className="font-mono tabular-nums">{done}/{total}</span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}
                  />
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Sağ Sütun: Seçili Tema Çalışma Alanı */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
          {/* Tema Başlığı ve Alt Sekmeler */}
          <div className="space-y-4 border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono tabular-nums">Tema {selectedTheme.order}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedTheme.period}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {themeDoneCount}/{selectedTheme.kazanimlar.length} tamamlandı
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold text-slate-900">
              {selectedTheme.order}. {selectedTheme.title}
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">{selectedTheme.summary}</p>

            {/* Anahtar Kavramlar — Kutu/Hap olmadan sade metin ayrımı */}
            <div className="text-xs text-slate-600 pt-1">
              <span className="font-semibold text-slate-800">Odak Konular: </span>
              {selectedTheme.keyConcepts.join(' · ')}
            </div>

            {/* Etkileşimli Alt Sekmeler */}
            <div className="pt-2 flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('kazanimlar')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'kazanimlar'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kazanımlar ve Takip
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('konular')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'konular'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Konu Anlatımı ({selectedTheme.slides.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('metin')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'metin'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Okuma Metni ve Sorular
              </button>
            </div>
          </div>

          {/* Sekme 1: Kazanımlar ve Öğretmen Notu */}
          {activeTab === 'kazanimlar' && (
            <div className="space-y-8">
              <div className="divide-y divide-slate-100">
                {selectedTheme.kazanimlar.map((kazanim) => {
                  const isDone = Boolean(completedKazanimlar[kazanim.code]);
                  return (
                    <div key={kazanim.code} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                      <button
                        type="button"
                        onClick={() => onToggleKazanim(kazanim.code)}
                        aria-label={`${kazanim.code} kazanımını işaretle`}
                        className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-emerald-700 border-emerald-700 text-white'
                            : 'bg-white border-slate-300 text-transparent hover:border-slate-500'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>

                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-slate-800 tabular-nums">
                            {kazanim.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{kazanim.domain}</span>
                          {isDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-700 font-medium">İşlendi</span>
                            </>
                          )}
                        </div>
                        <p
                          className={`text-sm leading-relaxed ${
                            isDone ? 'text-slate-500 line-through' : 'text-slate-900 font-medium'
                          }`}
                        >
                          {kazanim.text}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          <span className="font-semibold text-slate-700">Öğretmen İpucu:</span>{' '}
                          {kazanim.teacherTip}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Öğretmen Ders Notu */}
              <div className="pt-6 border-t border-slate-200 space-y-2">
                <label
                  htmlFor={`note-${selectedTheme.id}`}
                  className="block text-sm font-semibold text-slate-900"
                >
                  Bu Tema İçin Öğretmen Ders Notu
                </label>
                <p className="text-xs text-slate-500">
                  Sınıfta verilecek ödevler, ek alıştırmalar veya zümre kararları tarayıcınızda otomatik saklanır.
                </p>
                <textarea
                  id={`note-${selectedTheme.id}`}
                  rows={3}
                  value={teacherNotes[selectedTheme.id] ?? ''}
                  onChange={(e) => onUpdateNote(selectedTheme.id, e.target.value)}
                  placeholder="Örn: 5-A şubesinde eş anlamlı sözcükler oyunu oynandı. Cuma gününe 10 cümlelik ödev verildi..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Sekme 2: Konu Anlatımı Kartları */}
          {activeTab === 'konular' && (
            <div className="space-y-8">
              {selectedTheme.slides.map((slide, idx) => (
                <article key={slide.id} className="space-y-4 pb-8 border-b border-slate-200 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-slate-500 tabular-nums">
                        Konu {idx + 1} / {selectedTheme.slides.length}
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900">{slide.title}</h3>
                      <p className="text-sm text-slate-500">{slide.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenSmartboard(selectedTheme.id)}
                      className="px-3 py-1.5 text-xs font-medium text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Sunumda Aç
                    </button>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">{slide.definition}</p>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-800">
                    <span className="font-semibold text-slate-900">Altın Kural: </span>
                    {slide.rule}
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {slide.examples.map((ex, eIdx) => (
                      <div key={eIdx} className="p-3.5 space-y-1">
                        <p className="text-sm font-medium text-slate-900">{ex.sentence}</p>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                          <span className="font-semibold text-blue-800">{ex.highlight}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ex.note}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-slate-700">Sınıf Tartışma Sorusu</div>
                      <p className="text-sm text-slate-900">{slide.classQuestion}</p>
                      {revealedAnswers[slide.id] && (
                        <p className="text-sm font-medium text-emerald-800 pt-1">
                          Yanıt: {slide.classAnswer}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAnswer(slide.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {revealedAnswers[slide.id] ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Yanıtı Gizle</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Yanıtı Göster</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Sekme 3: Örnek Okuma Metni ve Anlama Soruları */}
          {activeTab === 'metin' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{selectedTheme.sampleText.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedTheme.sampleText.readingTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
                    {selectedTheme.sampleText.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLargeReadingText((v) => !v)}
                  className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {largeReadingText ? 'Standart Yazı Boyutu' : 'Tahta İçin Büyüt'}
                </button>
              </div>

              <div
                className={`bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4 text-slate-800 ${
                  largeReadingText ? 'text-lg lg:text-xl leading-relaxed' : 'text-base leading-relaxed'
                }`}
              >
                {selectedTheme.sampleText.paragraphs.map((p, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-semibold text-slate-900">Metin Anlama Soruları</h4>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                  {selectedTheme.sampleText.questions.map((q, qIdx) => {
                    const key = `${selectedTheme.id}-q-${qIdx}`;
                    const shown = Boolean(revealedAnswers[key]);
                    return (
                      <div key={key} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-slate-900">
                            <span className="font-mono text-slate-500 mr-2 tabular-nums">{qIdx + 1}.</span>
                            {q.question}
                          </p>
                          {shown && (
                            <p className="text-sm text-emerald-800 font-medium pl-5">
                              Cevap: {q.answer}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAnswer(key)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                        >
                          {shown ? 'Gizle' : 'Cevabı Gör'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
