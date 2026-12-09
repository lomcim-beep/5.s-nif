import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Shuffle, Plus, Minus } from 'lucide-react';
import { playTone } from '../utils/sound';

interface TeamScore {
  id: string;
  name: string;
  score: number;
}

const DEFAULT_STUDENTS = [
  'Ahmet Yılmaz',
  'Zeynep Kaya',
  'Elif Demir',
  'Kerem Şahin',
  'Defne Aydın',
  'Mert Çelik',
  'Ece Arslan',
  'Emir Koç',
  'Azra Yıldız',
  'Yusuf Öztürk',
  'Nehir Aksoy',
  'Burak Polat',
];

export default function ClassroomToolsView({ soundEnabled }: { soundEnabled: boolean }) {
  // 1. Ders Sayacı
  const [secondsLeft, setSecondsLeft] = useState(300); // 5 dk varsayılan
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          playTone('bell', soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, soundEnabled]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // 2. Takım Puan Tahtası
  const [teams, setTeams] = useState<TeamScore[]>(() => {
    try {
      const saved = localStorage.getItem('turkce5_teams');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      { id: 't1', name: 'A Takımı', score: 0 },
      { id: 't2', name: 'B Takımı', score: 0 },
      { id: 't3', name: 'C Takımı', score: 0 },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('turkce5_teams', JSON.stringify(teams));
    } catch {
      // ignore
    }
  }, [teams]);

  const updateTeamScore = (id: string, delta: number) => {
    playTone(delta > 0 ? 'correct' : 'click', soundEnabled);
    setTeams((prev) =>
      prev.map((t) => (t.id === id ? { ...t, score: Math.max(0, t.score + delta) } : t))
    );
  };

  const resetAllScores = () => {
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
  };

  // 3. Rastgele Öğrenci Seçici (Söz Hakkı)
  const [studentText, setStudentText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('turkce5_students');
      if (saved) return saved;
    } catch {
      // ignore
    }
    return DEFAULT_STUDENTS.join('\n');
  });
  const [pickedStudent, setPickedStudent] = useState<string | null>(null);
  const [usedStudents, setUsedStudents] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('turkce5_students', studentText);
    } catch {
      // ignore
    }
  }, [studentText]);

  const studentList = studentText
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

  const pickRandomStudent = () => {
    if (studentList.length === 0) return;
    let pool = studentList.filter((name) => !usedStudents.includes(name));
    if (pool.length === 0) {
      pool = studentList;
      setUsedStudents([]);
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setPickedStudent(chosen);
    setUsedStudents((prev) => (pool.length === studentList.length ? [chosen] : [...prev, chosen]));
    playTone('correct', soundEnabled);
  };

  // 4. Hızlı Ders Notları
  const [scratchpad, setScratchpad] = useState<string>(() => {
    try {
      return localStorage.getItem('turkce5_scratchpad') ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('turkce5_scratchpad', scratchpad);
    } catch {
      // ignore
    }
  }, [scratchpad]);

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="font-display text-2xl lg:text-3xl font-bold text-slate-900">
          Sınıf Yönetimi ve Ders Araçları
        </h1>
        <p className="text-sm text-slate-600">
          Etkinlik süresi takibi, grup puanlaması ve adil söz hakkı seçimi için günlük öğretmen araçları.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Etkinlik Sayacı */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900">Etkinlik Sayacı</h2>
            <p className="text-xs text-slate-500">Süre dolduğunda sesli uyarı verir.</p>
          </div>

          <div className="py-4 text-center bg-slate-50 border border-slate-200 rounded-xl">
            <div
              className={`font-mono text-5xl font-semibold tabular-nums tracking-tight ${
                secondsLeft === 0 ? 'text-red-700' : 'text-slate-900'
              }`}
            >
              {formatTime(secondsLeft)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {secondsLeft === 0 ? 'Süre Doldu' : isRunning ? 'Sayaç Çalışıyor' : 'Hazır'}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {[
                { label: '1 dk', sec: 60 },
                { label: '3 dk', sec: 180 },
                { label: '5 dk', sec: 300 },
                { label: '10 dk', sec: 600 },
                { label: '40 dk Ders', sec: 2400 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setSecondsLeft(preset.sec);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                disabled={secondsLeft === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 disabled:opacity-40 rounded-lg cursor-pointer"
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isRunning ? 'Duraklat' : 'Başlat'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(300);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Sıfırla</span>
              </button>
            </div>
          </div>
        </section>

        {/* Grup Puan Tahtası */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">Grup Puan Tahtası</h2>
              <p className="text-xs text-slate-500">Sınıf içi etkinlik ve yarışmalarda grup puanlarını izleyin.</p>
            </div>
            <button
              type="button"
              onClick={resetAllScores}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Puanları Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {teams.map((team) => (
              <div
                key={team.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-between gap-4"
              >
                <input
                  type="text"
                  value={team.name}
                  aria-label={`${team.name} adı`}
                  onChange={(e) =>
                    setTeams((prev) =>
                      prev.map((t) => (t.id === team.id ? { ...t, name: e.target.value } : t))
                    )
                  }
                  className="w-full text-center text-sm font-semibold text-slate-900 bg-transparent border-b border-transparent focus:border-blue-700 focus:outline-none pb-1"
                />

                <div className="font-mono text-4xl font-bold tabular-nums text-slate-900">
                  {team.score}
                </div>

                <div className="flex items-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => updateTeamScore(team.id, -1)}
                    aria-label={`${team.name} 1 puan azalt`}
                    className="flex-1 py-2 flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-700 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateTeamScore(team.id, 1)}
                    aria-label={`${team.name} 1 puan artır`}
                    className="flex-1 py-2 flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-900 font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateTeamScore(team.id, 5)}
                    className="px-3 py-2 text-xs font-mono font-semibold bg-blue-800 hover:bg-blue-900 text-white rounded-lg cursor-pointer"
                  >
                    +5
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rastgele Öğrenci Seçici */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">Söz Hakkı Seçici</h2>
              <p className="text-xs text-slate-500">
                Her öğrenci söz alana kadar aynı kişiyi tekrar seçmez ({studentList.length} öğrenci).
              </p>
            </div>
            <button
              type="button"
              onClick={pickRandomStudent}
              disabled={studentList.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 disabled:opacity-40 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>Öğrenci Seç</span>
            </button>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center">
            <div className="text-xs text-slate-500">Sıradaki Öğrenci</div>
            <div className="font-display text-2xl font-bold text-slate-900 mt-1">
              {pickedStudent ?? 'Henüz seçim yapılmadı'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="student-roster" className="text-xs font-semibold text-slate-700">
              Sınıf Listesi (Her satıra bir isim)
            </label>
            <textarea
              id="student-roster"
              rows={5}
              value={studentText}
              onChange={(e) => setStudentText(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none"
            />
          </div>
        </section>

        {/* Hızlı Ödev ve Tahta Notu */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Hızlı Sınıf Notları ve Ödevler</h2>
            <p className="text-xs text-slate-500">
              Ders sonunda tahtaya yansıtılacak ödev ve hatırlatmaları buraya yazabilirsiniz.
            </p>
          </div>
          <textarea
            rows={9}
            value={scratchpad}
            onChange={(e) => setScratchpad(e.target.value)}
            placeholder="Örn: Haftaya Pazartesi'ye kadar çalışma kitabından 42-45. sayfalar yapılacak. Herkes sevdiği bir şiiri defterine yazıp getirecek."
            className="w-full flex-1 rounded-xl border border-slate-200 bg-slate-50 p-4 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none leading-relaxed"
          />
        </section>
      </div>
    </div>
  );
}
