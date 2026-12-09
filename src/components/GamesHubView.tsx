import { useState } from 'react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import WordMatchGame from './games/WordMatchGame';
import RootSuffixGame from './games/RootSuffixGame';
import SentenceDetectiveGame from './games/SentenceDetectiveGame';
import SpellingMasterGame from './games/SpellingMasterGame';

type ActiveGameId = 'word_match' | 'root_suffix' | 'sentence_detective' | 'spelling_master' | null;

interface GamesHubViewProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const GAME_CARDS: {
  id: Exclude<ActiveGameId, null>;
  index: string;
  title: string;
  topic: string;
  description: string;
  duration: string;
}[] = [
  {
    id: 'word_match',
    index: '01',
    title: 'Sözcük Avı',
    topic: 'Tema 1 ve 7 · Eş ve Zıt Anlamlı Sözcükler',
    description:
      'Eş anlamlı ve zıt anlamlı sözcük çiftlerini tahtada eşleştirin. İsterseniz A Takımı ve B Takımı modunda sınıfça yarışın.',
    duration: '6 Çift · Takım Modlu',
  },
  {
    id: 'root_suffix',
    index: '02',
    title: 'Kök ve Ek Atölyesi',
    topic: 'Tema 2 · Yapım ve Çekim Ekleri',
    description:
      'Sözcüklere gelen eklerin yeni bir anlam türetip türetmediğini inceleyerek yapım ve çekim eklerini ayırt edin.',
    duration: '8 Sözcük · Anlık Açıklamalı',
  },
  {
    id: 'sentence_detective',
    index: '03',
    title: 'Cümle Dedektifi',
    topic: 'Tema 1 ve 3 · Gerçek-Mecaz, Öznel-Nesnel, Neden-Amaç',
    description:
      'Örnek cümleleri akıllı tahtada büyüterek sınıfça analiz edin ve anlam ilişkilerini hızlıca sınıflandırın.',
    duration: '6 Cümle · Konu Filtreli',
  },
  {
    id: 'spelling_master',
    index: '04',
    title: 'Yazım ve Noktalama Ustası',
    topic: 'Tema 4, 5 ve 8 · Yazım Kuralları ve Noktalama',
    description:
      'Cümle içindeki yazım hatasını sözcüğe tıklayarak yakalayın veya boş bırakılan yere doğru noktalama işaretini yerleştirin.',
    duration: '8 Görev · Karma Tur',
  },
];

export default function GamesHubView({ soundEnabled, onToggleSound }: GamesHubViewProps) {
  const [activeGame, setActiveGame] = useState<ActiveGameId>(null);

  if (activeGame === 'word_match') {
    return <WordMatchGame soundEnabled={soundEnabled} onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'root_suffix') {
    return <RootSuffixGame soundEnabled={soundEnabled} onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'sentence_detective') {
    return <SentenceDetectiveGame soundEnabled={soundEnabled} onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'spelling_master') {
    return <SpellingMasterGame soundEnabled={soundEnabled} onBack={() => setActiveGame(null)} />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-500">
            5. Sınıf Türkçe · Etkileşimli Ders İçi Etkinlikler
          </div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold text-slate-900">
            Sınıf Oyunları
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Ders sonlarında konuyu pekiştirmek veya akıllı tahtada kısa sınıf yarışmaları düzenlemek için hazırlanmış dört sade Türkçe oyunu.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{soundEnabled ? 'Oyun Sesleri Açık' : 'Oyun Sesleri Kapalı'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GAME_CARDS.map((card) => (
          <article
            key={card.id}
            className="bg-white border border-slate-200 rounded-xl p-6 lg:p-7 flex flex-col justify-between gap-6 hover:border-slate-300 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono tabular-nums font-medium text-slate-700">
                  {card.index}. Oyun
                </span>
                <span>{card.duration}</span>
              </div>

              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-slate-900">{card.title}</h2>
                <div className="text-xs font-medium text-blue-800">{card.topic}</div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setActiveGame(card.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Oyunu Aç</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
