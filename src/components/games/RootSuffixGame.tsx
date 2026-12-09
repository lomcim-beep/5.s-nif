import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { ROOT_SUFFIX_QUESTIONS, RootSuffixQuestion } from '../../data/gamesData';
import { playTone } from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

function shuffleQuestions(arr: RootSuffixQuestion[]): RootSuffixQuestion[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function RootSuffixGame({
  soundEnabled,
  onBack,
}: {
  soundEnabled: boolean;
  onBack: () => void;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [questions, setQuestions] = useState<RootSuffixQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const startGame = () => {
    setQuestions(shuffleQuestions(ROOT_SUFFIX_QUESTIONS).slice(0, 8));
    setIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setGameState('PLAYING');
    playTone('click', soundEnabled);
  };

  const current = questions[index];

  const handleSelect = (choice: 'Yapım Eki' | 'Çekim Eki') => {
    if (selectedAnswer || !current) return;
    setSelectedAnswer(choice);
    if (choice === current.type) {
      setScore((s) => s + 1);
      playTone('correct', soundEnabled);
    } else {
      playTone('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      playTone('win', soundEnabled);
      setGameState('ROUND_SUMMARY');
    } else {
      setIndex((i) => i + 1);
      setSelectedAnswer(null);
    }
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
        <div className="text-sm font-semibold text-slate-900">Kök ve Ek Atölyesi</div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="max-w-xl mx-auto py-8 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-slate-900">Kök ve Ek Atölyesi</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Her turda 8 sözcüğün kök ve ek ayrımını inceleyin. Sözcüğe gelen ekin yeni anlam türeten bir <strong>Yapım Eki</strong> mi yoksa sadece görev bildiren bir <strong>Çekim Eki</strong> mi olduğunu belirleyin.
            </p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="px-6 py-3 text-base font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            Atölyeyi Başlat
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && current && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5">
            <span>
              Soru <strong className="font-mono tabular-nums text-slate-900">{index + 1}/{questions.length}</strong>
            </span>
            <span>
              Doğru Sayısı: <strong className="font-mono tabular-nums text-slate-900">{score}</strong>
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center space-y-5">
            <div className="text-xs font-medium text-slate-500">Bu sözcükteki ek hangi türdedir?</div>
            <div className="font-display text-4xl font-bold text-slate-900">{current.word}</div>

            <div className="inline-flex items-center gap-2 text-lg font-medium">
              <span className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-900">
                Kök: <strong>{current.root}</strong>
              </span>
              <span className="text-slate-400">+</span>
              <span className="px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg text-blue-900 font-semibold">
                Ek: {current.suffix}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(['Yapım Eki', 'Çekim Eki'] as const).map((option) => {
              const isChosen = selectedAnswer === option;
              const isCorrect = current.type === option;
              let btnStyle = 'bg-white border-slate-200 text-slate-900 hover:border-blue-700 hover:bg-blue-50';
              if (selectedAnswer) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                } else if (isChosen) {
                  btnStyle = 'bg-red-50 border-red-400 text-red-900';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={Boolean(selectedAnswer)}
                  onClick={() => handleSelect(option)}
                  className={`min-h-[60px] px-5 py-4 rounded-xl border text-base font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${btnStyle}`}
                >
                  {selectedAnswer && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-700" />}
                  {selectedAnswer && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-red-700" />}
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {selectedAnswer && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div
                  className={`text-sm font-semibold ${
                    selectedAnswer === current.type ? 'text-emerald-800' : 'text-red-800'
                  }`}
                >
                  {selectedAnswer === current.type ? 'Doğru Yanıt' : `Yanlış — Doğrusu: ${current.type}`}
                </div>
                <p className="text-sm text-slate-700">{current.explanation}</p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{index + 1 >= questions.length ? 'Sonucu Gör' : 'Sonraki Sözcük'}</span>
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
            <h3 className="font-display text-2xl font-bold text-slate-900">Atölye Tamamlandı</h3>
            <p className="text-sm text-slate-600">
              Toplam <strong className="font-mono tabular-nums">{questions.length}</strong> sözcükten{' '}
              <strong className="font-mono tabular-nums">{score}</strong> tanesini doğru ayırdınız.
            </p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tekrar Oyna</span>
          </button>
        </div>
      )}
    </div>
  );
}
