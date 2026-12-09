import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { SPELLING_CHALLENGES, SpellingChallenge } from '../../data/gamesData';
import { playTone } from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function SpellingMasterGame({
  soundEnabled,
  onBack,
}: {
  soundEnabled: boolean;
  onBack: () => void;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [challenges, setChallenges] = useState<SpellingChallenge[]>([]);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState<{ isCorrect: boolean; chosenDisplay: string } | null>(
    null
  );
  const [score, setScore] = useState(0);

  const startGame = () => {
    setChallenges(shuffle(SPELLING_CHALLENGES).slice(0, 8));
    setIndex(0);
    setAnswered(null);
    setScore(0);
    setGameState('PLAYING');
    playTone('click', soundEnabled);
  };

  const current = challenges[index];

  const handleTokenClick = (tokenIdx: number) => {
    if (answered || !current || current.mode !== 'yazim') return;
    const isCorrect = tokenIdx === current.wrongIndex;
    setAnswered({
      isCorrect,
      chosenDisplay: current.tokens?.[tokenIdx] ?? '',
    });
    if (isCorrect) {
      setScore((s) => s + 1);
      playTone('correct', soundEnabled);
    } else {
      playTone('wrong', soundEnabled);
    }
  };

  const handlePunctuationClick = (mark: string) => {
    if (answered || !current || current.mode !== 'noktalama') return;
    const isCorrect = mark === current.correctPunctuation;
    setAnswered({ isCorrect, chosenDisplay: mark });
    if (isCorrect) {
      setScore((s) => s + 1);
      playTone('correct', soundEnabled);
    } else {
      playTone('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    if (index + 1 >= challenges.length) {
      playTone('win', soundEnabled);
      setGameState('ROUND_SUMMARY');
    } else {
      setIndex((i) => i + 1);
      setAnswered(null);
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
        <div className="text-sm font-semibold text-slate-900">Yazım ve Noktalama Ustası</div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="max-w-xl mx-auto py-8 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Yazım ve Noktalama Ustası
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cümlelerdeki yazım yanlışlarını sözcüklere tıklayarak yakalayın ve boş bırakılan yerlere uygun noktalama işaretini yerleştirin.
            </p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="px-6 py-3 text-base font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg cursor-pointer"
          >
            Oyunu Başlat
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && current && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5">
            <span>
              Görev <strong className="font-mono tabular-nums text-slate-900">{index + 1}/{challenges.length}</strong>
            </span>
            <span>
              Doğru: <strong className="font-mono tabular-nums text-slate-900">{score}</strong>
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 space-y-6 text-center">
            <div className="text-sm font-semibold text-slate-700">{current.prompt}</div>

            {current.mode === 'yazim' && current.tokens && (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {current.tokens.map((tok, tIdx) => {
                  const isWrongTarget = tIdx === current.wrongIndex;
                  let style =
                    'bg-white border-slate-300 text-slate-900 hover:border-blue-700 hover:bg-blue-50';
                  if (answered) {
                    if (isWrongTarget) {
                      style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                    } else if (answered.chosenDisplay === tok && !answered.isCorrect) {
                      style = 'bg-red-50 border-red-400 text-red-800';
                    } else {
                      style = 'bg-white border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${tok}-${tIdx}`}
                      type="button"
                      disabled={Boolean(answered)}
                      onClick={() => handleTokenClick(tIdx)}
                      className={`min-h-[48px] px-4 py-2.5 rounded-lg border text-lg lg:text-xl font-medium transition-colors cursor-pointer ${style}`}
                    >
                      {answered && isWrongTarget ? (
                        <span>
                          <span className="line-through opacity-60 mr-1.5">{tok}</span>
                          <span className="text-emerald-800 font-bold">{current.correctedWord}</span>
                        </span>
                      ) : (
                        tok
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {current.mode === 'noktalama' && current.sentenceWithBlank && (
              <div className="space-y-6">
                <p className="font-display text-2xl font-semibold text-slate-900 leading-relaxed">
                  {current.sentenceWithBlank.replace(
                    '___',
                    answered ? ` [ ${current.correctPunctuation} ] ` : ' [ ? ] '
                  )}
                </p>

                <div className="flex items-center justify-center gap-3 flex-wrap">
                  {current.punctuationOptions?.map((mark) => {
                    const isCorrect = mark === current.correctPunctuation;
                    const isChosen = answered?.chosenDisplay === mark;
                    let style =
                      'bg-white border-slate-300 text-slate-900 hover:border-blue-700 hover:bg-blue-50';
                    if (answered) {
                      if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                      else if (isChosen) style = 'bg-red-50 border-red-400 text-red-800';
                      else style = 'bg-slate-100 border-slate-200 text-slate-400';
                    }

                    return (
                      <button
                        key={mark}
                        type="button"
                        disabled={Boolean(answered)}
                        onClick={() => handlePunctuationClick(mark)}
                        className={`w-16 h-16 rounded-xl border text-2xl font-mono font-bold transition-colors cursor-pointer ${style}`}
                      >
                        {mark}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {answered && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    answered.isCorrect ? 'text-emerald-800' : 'text-red-800'
                  }`}
                >
                  {answered.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  <span>{answered.isCorrect ? 'Harika, Doğru!' : 'Tekrar İnceleyelim'}</span>
                </div>
                <p className="text-sm text-slate-700">{current.explanation}</p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{index + 1 >= challenges.length ? 'Sonucu Gör' : 'Sonraki Görev'}</span>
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
            <h3 className="font-display text-2xl font-bold text-slate-900">Görevler Tamamlandı</h3>
            <p className="text-sm text-slate-600">
              <strong className="font-mono tabular-nums">{challenges.length}</strong> görevden{' '}
              <strong className="font-mono tabular-nums">{score}</strong> tanesini doğru tamamladınız.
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
