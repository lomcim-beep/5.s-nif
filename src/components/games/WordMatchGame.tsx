import { useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Trophy } from 'lucide-react';
import { WORD_PAIRS, WordPair } from '../../data/gamesData';
import { playTone } from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type DeckMode = 'es' | 'zit' | 'karisik';

interface WordMatchGameProps {
  soundEnabled: boolean;
  onBack: () => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function WordMatchGame({ soundEnabled, onBack }: WordMatchGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [deckMode, setDeckMode] = useState<DeckMode>('karisik');
  const [teamMode, setTeamMode] = useState<boolean>(false);

  const [roundPairs, setRoundPairs] = useState<WordPair[]>([]);
  const [rightWords, setRightWords] = useState<{ id: string; text: string }[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<{ left: string; right: string } | null>(null);

  const [attempts, setAttempts] = useState(0);
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [teamScores, setTeamScores] = useState({ A: 0, B: 0 });
  const [feedbackMsg, setFeedbackMsg] = useState<string>('Soldan bir sözcük, sağdan eşleşen sözcüğü seçin.');

  const startGame = (mode: DeckMode = deckMode) => {
    const pool =
      mode === 'karisik' ? WORD_PAIRS : WORD_PAIRS.filter((item) => item.category === mode);
    const chosen = shuffleArray(pool).slice(0, 6);
    setRoundPairs(chosen);
    setRightWords(shuffleArray(chosen.map((p) => ({ id: p.id, text: p.right }))));
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongFlash(null);
    setAttempts(0);
    setActiveTeam('A');
    setTeamScores({ A: 0, B: 0 });
    setFeedbackMsg('Soldan bir sözcük seçin, ardından sağdan karşılığını tıklayın.');
    setGameState('PLAYING');
    playTone('click', soundEnabled);
  };

  const handleRightClick = (rightId: string) => {
    if (!selectedLeftId || matchedIds.includes(rightId) || wrongFlash) return;

    setAttempts((a) => a + 1);

    if (selectedLeftId === rightId) {
      const pair = roundPairs.find((p) => p.id === rightId);
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      playTone('correct', soundEnabled);

      if (teamMode) {
        setTeamScores((prev) => ({
          ...prev,
          [activeTeam]: prev[activeTeam] + 10,
        }));
      }

      setFeedbackMsg(
        `Doğru eşleşme: ${pair?.left} ↔ ${pair?.right} (${
          pair?.category === 'es' ? 'Eş Anlam' : 'Zıt Anlam'
        })`
      );

      if (nextMatched.length === roundPairs.length) {
        playTone('win', soundEnabled);
        setTimeout(() => setGameState('ROUND_SUMMARY'), 500);
      } else if (teamMode) {
        setActiveTeam((t) => (t === 'A' ? 'B' : 'A'));
      }
    } else {
      playTone('wrong', soundEnabled);
      setWrongFlash({ left: selectedLeftId, right: rightId });
      setFeedbackMsg('Eşleşmedi! İpucu: Anlam ilişkisini tekrar düşünelim.');
      setTimeout(() => {
        setWrongFlash(null);
        setSelectedLeftId(null);
        if (teamMode) {
          setActiveTeam((t) => (t === 'A' ? 'B' : 'A'));
        }
      }, 650);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
      {/* Üst Başlık ve Geri Dönüş */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tüm Oyunlara Dön</span>
        </button>

        <div className="text-sm font-semibold text-slate-900">Sözcük Avı · Eş ve Zıt Anlam</div>
      </div>

      {/* 1. Başlangıç Menüsü */}
      {gameState === 'TITLE_MENU' && (
        <div className="max-w-2xl mx-auto py-6 space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900">Sözcük Avı</h2>
            <p className="text-sm text-slate-600">
              Tahtadaki 6 sözcüğü doğru eş anlamlısı veya zıt anlamlısı ile eşleştirin. Tek başınıza ya da iki sınıf takımı hâlinde oynayabilirsiniz.
            </p>
          </div>

          <div className="space-y-4 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">Konu Seçimi</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'es' as const, label: 'Eş Anlamlılar' },
                  { id: 'zit' as const, label: 'Zıt Anlamlılar' },
                  { id: 'karisik' as const, label: 'Karışık' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDeckMode(opt.id)}
                    className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                      deckMode === opt.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">Oyun Modu</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTeamMode(false)}
                  className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    !teamMode
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Bireysel / Sınıfça
                </button>
                <button
                  type="button"
                  onClick={() => setTeamMode(true)}
                  className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    teamMode
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  A Takımı vs B Takımı
                </button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => startGame(deckMode)}
              className="px-6 py-3 text-base font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
            >
              Oyunu Başlat
            </button>
          </div>
        </div>
      )}

      {/* 2. Aktif Oyun Tahtası */}
      {gameState === 'PLAYING' && (
        <div className="space-y-6">
          {/* HUD */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
            <div className="flex items-center gap-4 text-sm text-slate-700">
              <span>
                Eşleşme:{' '}
                <strong className="font-mono tabular-nums text-slate-900">
                  {matchedIds.length}/{roundPairs.length}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Deneme:{' '}
                <strong className="font-mono tabular-nums text-slate-900">{attempts}</strong>
              </span>
            </div>

            {teamMode && (
              <div className="flex items-center gap-4 text-sm">
                <span
                  className={`px-3 py-1 rounded-md font-semibold tabular-nums ${
                    activeTeam === 'A' ? 'bg-blue-800 text-white' : 'text-slate-600'
                  }`}
                >
                  A Takımı: {teamScores.A}
                </span>
                <span
                  className={`px-3 py-1 rounded-md font-semibold tabular-nums ${
                    activeTeam === 'B' ? 'bg-blue-800 text-white' : 'text-slate-600'
                  }`}
                >
                  B Takımı: {teamScores.B}
                </span>
              </div>
            )}
          </div>

          <div className="text-sm font-medium text-slate-700 text-center bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-4">
            {feedbackMsg}
          </div>

          {/* İki Sütunlu Eşleştirme Kartları */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500 text-center">1. Sözcük</div>
              {roundPairs.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                const isSelected = selectedLeftId === pair.id;
                const isWrong = wrongFlash?.left === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => {
                      setSelectedLeftId(pair.id);
                      playTone('click', soundEnabled);
                    }}
                    className={`w-full min-h-[54px] px-5 py-3 rounded-xl border text-base font-semibold transition-all flex items-center justify-between cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : isWrong
                        ? 'bg-red-50 border-red-400 text-red-800'
                        : isSelected
                        ? 'bg-blue-800 border-blue-800 text-white'
                        : 'bg-white border-slate-200 text-slate-900 hover:border-slate-400'
                    }`}
                  >
                    <span>{pair.left}</span>
                    <span className="text-xs font-normal opacity-80">
                      {isMatched
                        ? 'Eşleşti'
                        : pair.category === 'es'
                        ? 'Eş anlamını bul'
                        : 'Zıt anlamını bul'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500 text-center">Karşılığı</div>
              {rightWords.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isWrong = wrongFlash?.right === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched || !selectedLeftId}
                    onClick={() => handleRightClick(item.id)}
                    className={`w-full min-h-[54px] px-5 py-3 rounded-xl border text-base font-semibold transition-all flex items-center justify-between cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : isWrong
                        ? 'bg-red-50 border-red-400 text-red-800'
                        : selectedLeftId
                        ? 'bg-white border-slate-300 text-slate-900 hover:border-blue-700 hover:bg-blue-50'
                        : 'bg-slate-50 border-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>{item.text}</span>
                    {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-700" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. Tur Özeti */}
      {gameState === 'ROUND_SUMMARY' && (
        <div className="max-w-lg mx-auto py-8 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Trophy className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold text-slate-900">Tebrikler, Tur Tamamlandı!</h3>
            <p className="text-sm text-slate-600">
              6 sözcük çiftinin tamamı <strong className="font-mono tabular-nums">{attempts}</strong> denemede eşleştirildi.
            </p>
            {teamMode && (
              <div className="pt-2 text-base font-semibold text-slate-900">
                A Takımı: <span className="font-mono tabular-nums">{teamScores.A}</span> · B Takımı:{' '}
                <span className="font-mono tabular-nums">{teamScores.B}</span>
                <div className="text-sm text-blue-800 mt-1">
                  {teamScores.A === teamScores.B
                    ? 'Berabere!'
                    : teamScores.A > teamScores.B
                    ? 'Kazanan: A Takımı'
                    : 'Kazanan: B Takımı'}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startGame(deckMode)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tekrar Oyna</span>
            </button>
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Ayarları Değiştir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
