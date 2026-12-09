import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import {
  SENTENCE_DETECTIVE_ITEMS,
  SentenceCategory,
  SentenceDetectiveItem,
} from '../../data/gamesData';
import { playTone } from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type FilterMode = SentenceCategory | 'all';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function SentenceDetectiveGame({
  soundEnabled,
  onBack,
}: {
  soundEnabled: boolean;
  onBack: () => void;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [items, setItems] = useState<SentenceDetectiveItem[]>([]);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const startGame = (mode: FilterMode = filterMode) => {
    const pool =
      mode === 'all'
        ? SENTENCE_DETECTIVE_ITEMS
        : SENTENCE_DETECTIVE_ITEMS.filter((i) => i.category === mode);
    setItems(shuffle(pool).slice(0, 6));
    setIndex(0);
    setChosen(null);
    setScore(0);
    setGameState('PLAYING');
    playTone('click', soundEnabled);
  };

  const current = items[index];

  const handleAnswer = (opt: string) => {
    if (chosen || !current) return;
    setChosen(opt);
    if (opt === current.answer) {
      setScore((s) => s + 1);
      playTone('correct', soundEnabled);
    } else {
      playTone('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      playTone('win', soundEnabled);
      setGameState('ROUND_SUMMARY');
    } else {
      setIndex((i) => i + 1);
      setChosen(null);
    }
  };

  const renderSentenceWithHighlight = (sentence: string, highlight?: string) => {
    if (!highlight) return sentence;
    const parts = sentence.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <mark key={i} className="bg-amber-100 text-slate-900 px-1.5 py-0.5 rounded">
          {part}
        </mark>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tüm Oyunlara Dön</span>
        </button>
        <div className="text-sm font-semibold text-slate-900">Cümle Dedektifi</div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="max-w-2xl mx-auto py-6 space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900">Cümle Dedektifi</h2>
            <p className="text-sm text-slate-600">
              Cümleleri inceleyin; gerçek-mecaz anlam, öznel-nesnel yargı ve neden-amaç ilişkilerini hızlıca tespit edin.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">Soru Başlığı</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'all' as const, label: 'Tüm Konular' },
                { id: 'gercek_mecaz' as const, label: 'Gerçek / Mecaz' },
                { id: 'oznel_nesnel' as const, label: 'Öznel / Nesnel' },
                { id: 'neden_amac' as const, label: 'Neden / Amaç' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilterMode(opt.id)}
                  className={`py-2.5 px-3 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    filterMode === opt.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => startGame(filterMode)}
              className="px-6 py-3 text-base font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
            >
              Soruşturmayı Başlat
            </button>
          </div>
        </div>
      )}

      {gameState === 'PLAYING' && current && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5">
            <span>
              Cümle <strong className="font-mono tabular-nums text-slate-900">{index + 1}/{items.length}</strong>
            </span>
            <span>
              Doğru: <strong className="font-mono tabular-nums text-slate-900">{score}</strong>
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center space-y-3">
            <div className="text-xs font-medium text-slate-500">
              {current.category === 'gercek_mecaz'
                ? 'Vurgulanan sözcük hangi anlamda kullanılmıştır?'
                : current.category === 'oznel_nesnel'
                ? 'Bu cümle öznel mi yoksa nesnel yargı mı bildirir?'
                : 'Bu cümledeki anlam ilişkisi hangisidir?'}
            </div>
            <p className="font-display text-2xl lg:text-3xl font-semibold text-slate-900 leading-snug">
              “{renderSentenceWithHighlight(current.sentence, current.highlightWord)}”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {current.options.map((opt) => {
              const isChosen = chosen === opt;
              const isCorrect = current.answer === opt;
              let btnClass = 'bg-white border-slate-200 text-slate-900 hover:border-blue-700 hover:bg-blue-50';
              if (chosen) {
                if (isCorrect) btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                else if (isChosen) btnClass = 'bg-red-50 border-red-400 text-red-900';
                else btnClass = 'bg-slate-50 border-slate-200 text-slate-400';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(chosen)}
                  onClick={() => handleAnswer(opt)}
                  className={`min-h-[60px] px-5 py-4 rounded-xl border text-base font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${btnClass}`}
                >
                  {chosen && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-700" />}
                  {chosen && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-red-700" />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {chosen && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div
                  className={`text-sm font-semibold ${
                    chosen === current.answer ? 'text-emerald-800' : 'text-red-800'
                  }`}
                >
                  {chosen === current.answer ? 'Doğru Tespit!' : `Yanlış — Doğrusu: ${current.answer}`}
                </div>
                <p className="text-sm text-slate-700">{current.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{index + 1 >= items.length ? 'Sonucu Gör' : 'Sonraki Cümle'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {gameState === 'ROUND_SUMMARY' && (
        <div className="max-w-md mx-auto py-8 text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Trophy className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold text-slate-900">Tur Tamamlandı</h3>
            <p className="text-sm text-slate-600">
              <strong className="font-mono tabular-nums">{items.length}</strong> cümleden{' '}
              <strong className="font-mono tabular-nums">{score}</strong> tanesini doğru çözümlediniz.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startGame(filterMode)}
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
              Konu Değiştir
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
