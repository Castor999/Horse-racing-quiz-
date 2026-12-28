import React, { useState, useEffect, useMemo } from 'react';
import { Trophy, Flame, Calendar, Share2, Check, RefreshCw, Clock, Award, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';

const QUESTIONS_POOL = [
  {
    q: "Which legendary horse won the Grand National an unprecedented three times (1973, 1974, and 1977)?",
    options: ["Red Rum", "Tiger Roll", "Arkle", "Desert Orchid"],
    answer: 0,
    fact: "Red Rum, trained by Ginger McCain, also finished second in 1975 and 1976."
  },
  {
    q: "Which racecourse hosts the Epsom Derby every June?",
    options: ["Ascot", "Newmarket", "Epsom Downs", "Goodwood"],
    answer: 2,
    fact: "The Derby is run over 1 mile, 4 furlongs and 6 yards on the undulating Epsom Downs track."
  },
  {
    q: "Who is the most successful trainer in Cheltenham Festival history?",
    options: ["Paul Nicholls", "Nicky Henderson", "Willie Mullins", "Martin Pipe"],
    answer: 2,
    fact: "Willie Mullins surpassed 100 Cheltenham Festival winners in 2024."
  },
  {
    q: "Which horse won all 14 of its career races, retiring undefeated in 2012?",
    options: ["Frankel", "Sea The Stars", "Enable", "Baaeed"],
    answer: 0,
    fact: "Trained by Sir Henry Cecil and ridden by Tom Queally, Frankel achieved the highest-ever Timeform rating of 147."
  },
  {
    q: "What is the famous final fence on the Grand National course before the elbow?",
    options: ["Becher's Brook", "The Chair", "Valentine's Brook", "The Water Jump"],
    answer: 2,
    fact: "The Chair is the tallest fence on the course, while Valentine's Brook is jumped twice."
  },
  {
    q: "Which jockey became the first woman to win the Grand National in 2021?",
    options: ["Bryony Frost", "Rachael Blackmore", "Hayley Turner", "Hollie Doyle"],
    answer: 1,
    fact: "Rachael Blackmore rode Minella Times to victory for trainer Henry de Bromhead."
  },
  {
    q: "Which three races make up the English Triple Crown for three-year-olds?",
    options: [
      "2,000 Guineas, Derby, St Leger",
      "1,000 Guineas, Oaks, St Leger",
      "2,000 Guineas, Eclipse, King George",
      "Derby, Irish Derby, Arc"
    ],
    answer: 0,
    fact: "Nijinsky was the last horse to win the English Triple Crown in 1970."
  },
  {
    q: "Which horse was known as 'Dessie' and won the 1989 Cheltenham Gold Cup in muddy conditions?",
    options: ["Kauto Star", "Best Mate", "Desert Orchid", "Denman"],
    answer: 2,
    fact: "Desert Orchid was famous for his grey coat, front-running style, and love of right-handed tracks."
  },
  {
    q: "How many furlongs are in one mile?",
    options: ["4", "6", "8", "10"],
    answer: 2,
    fact: "One furlong equals 220 yards, or roughly 201 metres."
  },
  {
    q: "Which racecourse hosts the King George VI Chase on Boxing Day?",
    options: ["Sandown Park", "Kempton Park", "Cheltenham", "Aintree"],
    answer: 1,
    fact: "Kauto Star won the King George VI Chase a record five times between 2006 and 2011."
  },
  {
    q: "Which horse won the Cheltenham Gold Cup three consecutive times from 2002 to 2004?",
    options: ["Best Mate", "Kauto Star", "Arkle", "Galopin Des Champs"],
    answer: 0,
    fact: "Best Mate was trained by Henrietta Knight and ridden by Jim Culloty."
  },
  {
    q: "What is the name of the famous uphill finish at Cheltenham Racecourse?",
    options: ["The Tattenham Corner", "The Cheltenham Hill", "The Swish", "The Knavesmire"],
    answer: 1,
    fact: "The final two furlongs climb steadily, testing every horse's stamina to the limit."
  },
  {
    q: "Which flat race is run over 1 mile and 4 furlongs at Longchamp, Paris each October?",
    options: ["Prix de l'Arc de Triomphe", "Prix du Jockey Club", "Prix de Diane", "Prix Vermeille"],
    answer: 0,
    fact: "Enable won back-to-back Arcs in 2017 and 2018 under Frankie Dettori."
  },
  {
    q: "Who is the legendary jockey famous for the 'flying dismount'?",
    options: ["AP McCoy", "Lester Piggott", "Frankie Dettori", "Ruby Walsh"],
    answer: 2,
    fact: "Frankie Dettori famously rode all seven winners on the card at Ascot in September 1996."
  },
  {
    q: "How many fences are jumped in a single running of the Grand National?",
    options: ["24", "28", "30", "32"],
    answer: 2,
    fact: "Horses jump 16 fences on the first circuit and 14 on the second, skipping The Chair and Water Jump."
  },
  {
    q: "Which horse won back-to-back Grand Nationals in 2018 and 2019?",
    options: ["One For Arthur", "Tiger Roll", "Noble Yeats", "I Am Maximus"],
    answer: 1,
    fact: "Tiger Roll also won at the Cheltenham Festival five times."
  },
  {
    q: "Which race is known as the oldest of Britain's five Classics?",
    options: ["The Derby", "The Oaks", "The 2,000 Guineas", "The St Leger"],
    answer: 3,
    fact: "The St Leger at Doncaster was first run in 1776."
  },
  {
    q: "Who holds the record as Champion Jump Jockey for 20 consecutive seasons?",
    options: ["Ruby Walsh", "Richard Johnson", "AP McCoy", "Peter Scudamore"],
    answer: 2,
    fact: "Sir Anthony McCoy rode 4,358 winners in his career before retiring in 2015."
  },
  {
    q: "What colour is a jockey's whip cushion required to be in modern UK racing?",
    options: ["Any colour", "Black", "Yellow or Orange", "White"],
    answer: 2,
    fact: "The padded foam pro-cush whip is strictly regulated by the British Horseracing Authority."
  },
  {
    q: "Which trainer won the 'Magnificent Seven' at Ascot with Frankie Dettori in 1996?",
    options: ["Sir Michael Stoute", "John Gosden", "Aidan O'Brien", "Various trainers"],
    answer: 3,
    fact: "Dettori rode winners for five different trainers that day, including Saeed bin Suroor and John Gosden."
  },
  {
    q: "What is the official birth date assigned to all Northern Hemisphere thoroughbreds?",
    options: ["1 January", "1 March", "1 May", "1 August"],
    answer: 0,
    fact: "Every thoroughbred in the Northern Hemisphere officially turns a year older on New Year's Day."
  },
  {
    q: "Which Irish-trained horse won the 1964, 1965, and 1966 Cheltenham Gold Cups?",
    options: ["Golden Miller", "Arkle", "L'Escargot", "Cottage Rake"],
    answer: 1,
    fact: "Arkle carried so much weight in handicaps that the authorities created a separate 'Arkle scale'."
  },
  {
    q: "Which racecourse is nicknamed 'The Home of Racing' in the UK?",
    options: ["Ascot", "Newmarket", "York", "Newbury"],
    answer: 1,
    fact: "Newmarket is home to over 2,500 horses in training and hosts both the 1,000 and 2,000 Guineas."
  },
  {
    q: "What is a 'maiden' race?",
    options: [
      "A race for fillies only",
      "A race for horses that have never won before",
      "The first race of the day",
      "A race without jumps"
    ],
    answer: 1,
    fact: "Once a horse wins a maiden race, it is said to have 'broken its maiden'."
  },
  {
    q: "Which horse became the first ever to regain the Cheltenham Gold Cup in 2009?",
    options: ["Denman", "Kauto Star", "Imperial Commander", "Long Run"],
    answer: 1,
    fact: "Kauto Star won in 2007, finished second to Denman in 2008, and reclaimed the title in 2009."
  }
];

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getSeededDailyQuestions(dateKey) {
  let seed = 0;
  for (let i = 0; i < dateKey.length; i++) {
    seed = (seed * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const indices = QUESTIONS_POOL.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, 5).map((idx) => QUESTIONS_POOL[idx]);
}

function getRandomQuestions(count = 5) {
  const shuffled = [...QUESTIONS_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function getTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function App() {
  const todayKey = useMemo(() => getTodayKey(), []);
  const dailyQuestions = useMemo(() => getSeededDailyQuestions(todayKey), [todayKey]);

  const [mode, setMode] = useState('daily'); // 'daily' | 'practice'
  const [practiceQuestions, setPracticeQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]); // array of booleans
  const [showResults, setShowResults] = useState(false);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState(getTimeUntilMidnight());

  const [stats, setStats] = useState(() => {
    try {
      const saved = localStorage.getItem('hrq_stats_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return { streak: 0, maxStreak: 0, played: 0, totalScore: 0, lastPlayedDate: null, lastResults: [] };
  });

  useEffect(() => {
    if (stats.lastPlayedDate === todayKey && mode === 'daily') {
      setAnswers(stats.lastResults || []);
      setShowResults(true);
    }
  }, [todayKey, stats.lastPlayedDate, stats.lastResults, mode]);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getTimeUntilMidnight()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeQuestions = mode === 'daily' ? dailyQuestions : practiceQuestions;
  const currentQuestion = activeQuestions[currentIndex];
  const score = answers.filter(Boolean).length;

  const handleSelectOption = (optionIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.answer;
    setAnswers((prev) => [...prev, isCorrect]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setShowResults(true);
      if (mode === 'daily' && stats.lastPlayedDate !== todayKey) {
        const finalScore = answers.filter(Boolean).length;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
        const newStreak = stats.lastPlayedDate === yKey ? stats.streak + 1 : 1;
        const updated = {
          streak: newStreak,
          maxStreak: Math.max(stats.maxStreak, newStreak),
          played: stats.played + 1,
          totalScore: stats.totalScore + finalScore,
          lastPlayedDate: todayKey,
          lastResults: answers
        };
        setStats(updated);
        try {
          localStorage.setItem('hrq_stats_v1', JSON.stringify(updated));
        } catch {}
      }
    }
  };

  const startPractice = () => {
    setMode('practice');
    setPracticeQuestions(getRandomQuestions(5));
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setShowResults(false);
  };

  const backToDaily = () => {
    setMode('daily');
    setCurrentIndex(0);
    setSelectedOption(null);
    if (stats.lastPlayedDate === todayKey) {
      setAnswers(stats.lastResults || []);
      setShowResults(true);
    } else {
      setAnswers([]);
      setShowResults(false);
    }
  };

  const handleShare = () => {
    const emojis = answers.map((ok) => (ok ? '🟩' : '🟥')).join('');
    const text = `Daily Horse Racing Quiz (${todayKey})\nScore: ${score}/5\n${emojis}\nStreak: ${stats.streak} 🔥`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c1f16] text-[#f5f1e6] font-sans selection:bg-[#d4af37] selection:text-[#0c1f16] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#d4af37]/25 bg-[#091811]/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#9a7b1c] flex items-center justify-center shadow-lg">
              <Trophy className="w-5 h-5 text-[#0c1f16]" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#f5f1e6] leading-tight">
                The Daily Furlong
              </h1>
              <p className="text-xs text-[#d4af37] font-medium flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {todayKey}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-[#153123] border border-[#d4af37]/30 px-3 py-1.5 rounded-full text-sm font-semibold">
              <Flame className="w-4 h-4 text-[#f59e0b]" />
              <span>{stats.streak}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-8 flex flex-col justify-center">
        {/* Mode Switcher */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            onClick={backToDaily}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              mode === 'daily'
                ? 'bg-[#d4af37] text-[#0c1f16] shadow-md'
                : 'bg-[#153123] text-[#f5f1e6]/80 hover:bg-[#1c3f2e]'
            }`}
          >
            Daily Race
          </button>
          <button
            onClick={startPractice}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${
              mode === 'practice'
                ? 'bg-[#d4af37] text-[#0c1f16] shadow-md'
                : 'bg-[#153123] text-[#f5f1e6]/80 hover:bg-[#1c3f2e]'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Warm-Up Gallop
          </button>
        </div>

        {/* Card */}
        <div className="bg-[#11291d] border border-[#d4af37]/25 rounded-2xl p-6 sm:p-8 shadow-2xl">
          {!showResults && currentQuestion ? (
            <>
              {/* Progress */}
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#d4af37] mb-3">
                <span>
                  {mode === 'daily' ? 'Daily Quiz' : 'Practice'} • Fence {currentIndex + 1} of {activeQuestions.length}
                </span>
                <span className="text-[#f5f1e6]/70">Score: {score}</span>
              </div>
              <div className="flex gap-1.5 mb-6">
                {activeQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                      i < answers.length
                        ? answers[i]
                          ? 'bg-emerald-400'
                          : 'bg-rose-500'
                        : i === currentIndex
                        ? 'bg-[#d4af37]'
                        : 'bg-[#1e4431]'
                    }`}
                  />
                ))}
              </div>

              {/* Question */}
              <h2 className="text-xl sm:text-2xl font-bold text-[#f5f1e6] leading-snug mb-6">
                {currentQuestion.q}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.answer;
                  let btnStyle = 'bg-[#173626] border-[#d4af37]/20 hover:border-[#d4af37] hover:bg-[#1c422f] text-[#f5f1e6]';

                  if (selectedOption !== null) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-900/60 border-emerald-400 text-emerald-100';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-900/60 border-rose-400 text-rose-100';
                    } else {
                      btnStyle = 'bg-[#132d20] border-transparent text-[#f5f1e6]/45';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left px-5 py-4 rounded-xl border font-medium transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {selectedOption !== null && isCorrect && (
                        <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Fact & Next */}
              {selectedOption !== null && (
                <div className="mt-6 pt-5 border-t border-[#d4af37]/20 animate-fadeIn">
                  <p className="text-sm text-[#f5f1e6]/85 leading-relaxed mb-5">
                    <span className="font-bold text-[#d4af37]">Stewards' Note: </span>
                    {currentQuestion.fact}
                  </p>
                  <button
                    onClick={handleNext}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89428] text-[#0c1f16] font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg"
                  >
                    {currentIndex + 1 < activeQuestions.length ? 'Next Fence' : 'Photo Finish'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Results Screen */
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center">
                <Award className="w-8 h-8 text-[#d4af37]" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-1">
                {score === 5
                  ? 'Winner’s Enclosure!'
                  : score >= 3
                  ? 'Solid Place Finish!'
                  : 'Back to the Paddock!'}
              </h2>
              <p className="text-[#f5f1e6]/75 mb-6">
                {mode === 'daily' ? `You scored ${score} out of 5 today.` : `Practice score: ${score} out of 5.`}
              </p>

              {/* Emoji Grid */}
              <div className="flex justify-center gap-2 mb-6">
                {answers.map((ok, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg shadow-inner ${
                      ok ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border border-rose-400 text-rose-300'
                    }`}
                  >
                    {ok ? '✓' : '✕'}
                  </div>
                ))}
              </div>

              {/* Stats Grid */}
              {mode === 'daily' && (
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="bg-[#0c1f16] border border-[#d4af37]/20 rounded-xl p-3">
                    <div className="text-2xl font-bold text-[#d4af37]">{stats.played}</div>
                    <div className="text-xs text-[#f5f1e6]/60 uppercase">Played</div>
                  </div>
                  <div className="bg-[#0c1f16] border border-[#d4af37]/20 rounded-xl p-3">
                    <div className="text-2xl font-bold text-[#f59e0b]">{stats.streak}</div>
                    <div className="text-xs text-[#f5f1e6]/60 uppercase">Streak</div>
                  </div>
                  <div className="bg-[#0c1f16] border border-[#d4af37]/20 rounded-xl p-3">
                    <div className="text-2xl font-bold text-emerald-400">{stats.maxStreak}</div>
                    <div className="text-xs text-[#f5f1e6]/60 uppercase">Best</div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                {mode === 'daily' && (
                  <button
                    onClick={handleShare}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b89428] text-[#0c1f16] font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg"
                  >
                    {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                    {copied ? 'Result Copied!' : 'Share Daily Result'}
                  </button>
                )}

                <button
                  onClick={startPractice}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#173626] border border-[#d4af37]/30 text-[#f5f1e6] font-semibold flex items-center justify-center gap-2 hover:bg-[#1e4631] transition-all"
                >
                  {mode === 'daily' ? <RefreshCw className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
                  {mode === 'daily' ? 'Play Warm-Up Gallop' : 'Run Another Practice Race'}
                </button>
              </div>

              {/* Countdown */}
              {mode === 'daily' && (
                <div className="mt-6 pt-5 border-t border-[#d4af37]/15 flex items-center justify-center gap-2 text-sm text-[#f5f1e6]/70">
                  <Clock className="w-4 h-4 text-[#d4af37]" />
                  <span>Next daily race in</span>
                  <span className="font-mono font-bold text-[#f5f1e6]">{countdown}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
