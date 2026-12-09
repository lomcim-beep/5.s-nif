import { useEffect, useState } from 'react';
import CurriculumView from './components/CurriculumView';
import SmartboardView from './components/SmartboardView';
import GamesHubView from './components/GamesHubView';
import ClassroomToolsView from './components/ClassroomToolsView';
import { TURKCE_5_CURRICULUM } from './data/curriculum';

type WorkspaceSection = 'curriculum' | 'smartboard' | 'games' | 'tools';

export default function App() {
  const [section, setSection] = useState<WorkspaceSection>('curriculum');
  const [selectedThemeId, setSelectedThemeId] = useState<string>(TURKCE_5_CURRICULUM[0].id);
  const [boardMode, setBoardMode] = useState<boolean>(false);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('turkce5_sound');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [completedKazanimlar, setCompletedKazanimlar] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('turkce5_kazanimlar');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [teacherNotes, setTeacherNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('turkce5_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('turkce5_sound', String(soundEnabled));
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem('turkce5_kazanimlar', JSON.stringify(completedKazanimlar));
    } catch {
      // ignore
    }
  }, [completedKazanimlar]);

  useEffect(() => {
    try {
      localStorage.setItem('turkce5_notes', JSON.stringify(teacherNotes));
    } catch {
      // ignore
    }
  }, [teacherNotes]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && boardMode) {
        setBoardMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [boardMode]);

  const handleToggleKazanim = (code: string) => {
    setCompletedKazanimlar((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  const handleUpdateNote = (themeId: string, note: string) => {
    setTeacherNotes((prev) => ({
      ...prev,
      [themeId]: note,
    }));
  };

  const handleOpenSmartboard = (themeId: string) => {
    setSelectedThemeId(themeId);
    setSection('smartboard');
  };

  const navItems: { id: WorkspaceSection; label: string }[] = [
    { id: 'curriculum', label: 'Müfredat' },
    { id: 'smartboard', label: 'Tahta Sunumu' },
    { id: 'games', label: 'Sınıf Oyunları' },
    { id: 'tools', label: 'Sınıf Araçları' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Üst Gezinme Çubuğu (3 Bölge Sözleşmesi) */}
      {!boardMode && (
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-[1320px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
            {/* Bölge 1: Tek satırlık marka adı */}
            <button
              type="button"
              onClick={() => setSection('curriculum')}
              className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Türkçe Masası
            </button>

            {/* Bölge 2: 4 adet tek satırlık metin bağlantısı */}
            <nav aria-label="Ana Bölümler" className="hidden md:flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`py-1.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-slate-900 border-blue-800'
                        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Bölge 3: Tek birincil eylem düğmesi */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setBoardMode(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Tahta Modu
              </button>
            </div>
          </div>

          {/* Küçük ekranlar için gezinme çubuğu */}
          <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`py-1 text-xs font-medium border-b-2 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-slate-900 border-blue-800'
                      : 'text-slate-600 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>
      )}

      {/* Tahta Modu Aktifken Üst Çıkış Şeridi */}
      {boardMode && (
        <div className="bg-slate-900 text-white px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-slate-300">Akıllı Tahta Odak Modu</span>
            <div className="flex items-center gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`text-xs font-medium px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    section === item.id
                      ? 'bg-white text-slate-900'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBoardMode(false)}
            className="px-3 py-1.5 text-xs font-semibold bg-white text-slate-900 hover:bg-slate-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tahta Modundan Çık (ESC)
          </button>
        </div>
      )}

      {/* Ana İçerik Alanı */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-6 py-8">
        {section === 'curriculum' && (
          <CurriculumView
            selectedThemeId={selectedThemeId}
            onSelectTheme={setSelectedThemeId}
            completedKazanimlar={completedKazanimlar}
            onToggleKazanim={handleToggleKazanim}
            teacherNotes={teacherNotes}
            onUpdateNote={handleUpdateNote}
            onOpenSmartboard={handleOpenSmartboard}
          />
        )}

        {section === 'smartboard' && (
          <SmartboardView
            selectedThemeId={selectedThemeId}
            onSelectTheme={setSelectedThemeId}
            boardMode={boardMode}
            onToggleBoardMode={() => setBoardMode((b) => !b)}
          />
        )}

        {section === 'games' && (
          <GamesHubView
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
          />
        )}

        {section === 'tools' && <ClassroomToolsView soundEnabled={soundEnabled} />}
      </main>

      {!boardMode && (
        <footer className="border-t border-slate-200 bg-white mt-12">
          <div className="max-w-[1320px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>Türkçe Masası · 5. Sınıf Türkçe Öğretmen Çalışma Alanı</span>
            <span>İlerleme ve ders notları bu cihazda saklanır</span>
          </div>
        </footer>
      )}
    </div>
  );
}
