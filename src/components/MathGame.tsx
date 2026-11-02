import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getLocalizedQuiz, translations } from '../translations';
import { Sparkles, HelpCircle, Flame, RotateCcw, ThumbsUp, Frown } from 'lucide-react';

interface MathGameProps {
  lang: 'en' | 'ur';
}

export default function MathGame({ lang }: MathGameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [samosaCount, setSamosaCount] = useState<number>(0);

  const t = translations[lang];
  const QUIZ_QUESTIONS = getLocalizedQuiz(lang);
  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
    const isCorrect = option === currentQuestion.correct;
    if (isCorrect) {
      setScore(prev => prev + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowHint(false);
    setCurrentIdx((prevIdx) => (prevIdx + 1) % QUIZ_QUESTIONS.length);
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowHint(false);
    setSamosaCount(0);
  };

  // Safe samosa limits
  const addSamosa = () => {
    if (samosaCount < 15) setSamosaCount(prev => prev + 1);
  };

  const clearSamosas = () => {
    setSamosaCount(0);
  };

  return (
    <div className="relative bg-white rounded-[32px] sm:rounded-[40px] p-5 sm:p-6 md:p-8 shadow-xl shadow-pink-100 border-4 border-pink-200 overflow-hidden">
      {/* Level badge: inline on phones, pinned to the corner on larger screens */}
      <div className="md:absolute md:right-4 md:top-4 mb-4 md:mb-0 inline-flex bg-pink-100 text-pink-600 font-mono text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full items-center gap-1 z-10">
        <Flame className="w-3.5 h-3.5 fill-pink-600 animate-bounce" />
        {t.enrollSub === "Let's Do Math!" ? "Math Level: Mastermind" : "ریاضی کی سطح: ماسٹر مائنڈ"}
      </div>

      <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-pink-600 font-bold mb-4 flex items-start gap-2 select-text md:pr-48">
        <span className="shrink-0">🎮</span> {lang === 'ur' ? 'ابیہا کا انٹرایکٹو ریاضی لیبارٹری' : "Abeeha’s Interactive Maths Laboratory"}
      </h3>
      
      <p className="text-gray-600 text-sm md:text-base mb-6 select-text">
        {lang === 'ur' 
          ? 'اپنے ننھے دماغ کا امتحان لیں! حساب کتاب حل کریں یا تیاری کے لیے نیچے دیے گئے سموسہ کاؤنٹر کا استعمال کریں!' 
          : 'Test your tiny brain! Solve the calculations or use the interactive Samosa Counter below to prepare your brain cell!'}
      </p>

      {/* Grid containing Quiz and Interactive Samosa Playground */}
      <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
        
        {/* Left Side: Dynamic Kid-Friendly Quiz (7 cols) */}
        <div className="lg:col-span-7 bg-pink-50/50 rounded-3xl p-4 md:p-6 border-2 border-pink-105 relative min-w-0">
          <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
            <span className="text-xs font-bold text-pink-400 tracking-wider uppercase font-mono">
              {lang === 'ur' ? `سوال ${currentIdx + 1} کل ${QUIZ_QUESTIONS.length} میں سے` : `Question ${currentIdx + 1} of ${QUIZ_QUESTIONS.length}`}
            </span>
            <span className="text-xs font-bold font-mono text-pink-600 bg-pink-100 px-2 py-0.5 rounded-md shrink-0">
              {lang === 'ur' ? `اسکور: ${score}/${QUIZ_QUESTIONS.length}` : `Score: ${score}/${QUIZ_QUESTIONS.length}`}
            </span>
          </div>

          <div className="min-h-[90px] mb-4">
            <h4 className="font-display text-base md:text-lg font-bold text-gray-800 leading-relaxed select-text">
              {currentQuestion.question}
            </h4>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {currentQuestion.options.map((option, i) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOpt = option === currentQuestion.correct;
              
              let btnClass = "bg-white hover:bg-pink-100/50 text-gray-700 border-2 border-gray-200";
              if (isAnswered) {
                if (isCorrectOpt) {
                  btnClass = "bg-emerald-500 text-white border-emerald-605 shadow-md";
                } else if (isSelected) {
                  btnClass = "bg-rose-500 text-white border-rose-605 shadow-md";
                } else {
                  btnClass = "bg-white opacity-40 text-gray-400 border-gray-100";
                }
              }

              return (
                <motion.button
                  key={i}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isAnswered}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center justify-between font-display text-left cursor-pointer ${btnClass}`}
                  whileHover={{ scale: isAnswered ? 1 : 1.02 }}
                  whileTap={{ scale: isAnswered ? 1 : 0.98 }}
                >
                  <span className="select-text">{option}</span>
                  {isAnswered && isCorrectOpt && <ThumbsUp className="w-4 h-4 text-white shrink-0" />}
                  {isAnswered && isSelected && !isCorrectOpt && <Frown className="w-4 h-4 text-white shrink-0" />}
                </motion.button>
              );
            })}
          </div>

          {/* Feedback Display */}
          <AnimatePresence mode="wait">
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-4 rounded-xl text-sm mb-4 font-sans font-medium border ${
                  selectedAnswer === currentQuestion.correct
                    ? "bg-emerald-50 text-emerald-805 border-emerald-202"
                    : "bg-rose-50 text-rose-805 border-rose-202"
                }`}
              >
                <div className="flex items-start gap-2">
                  <span className="text-lg">
                    {selectedAnswer === currentQuestion.correct ? '🏆' : '🤠'}
                  </span>
                  <div className="select-text">
                    {selectedAnswer === currentQuestion.correct
                      ? currentQuestion.rewardText
                      : currentQuestion.punText}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Buttons: Hint & Next */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mt-2">
            <button
              onClick={() => setShowHint(prev => !prev)}
              className="text-pink-500 hover:text-pink-700 text-xs font-bold underline font-display inline-flex items-center gap-1 cursor-pointer text-start self-start"
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              {showHint ? t.cheatHackTitle.replace(':', '') : (lang === 'ur' ? 'کیا خفیہ اشارہ چاہیے؟' : "Need Teacher Abeeha's Secret Hint?")}
            </button>

            <div className="flex gap-2 shrink-0 self-end sm:self-auto">
              <button
                onClick={resetQuiz}
                title="Reset statistics"
                className="p-2 border-2 border-pink-200 rounded-xl text-pink-500 hover:bg-pink-100 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <motion.button
                onClick={handleNext}
                className="bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 font-display cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t.enrollSub === "Let's Do Math!" ? "Next Question 🚀" : "اگلا سوال 🚀"}
              </motion.button>
            </div>
          </div>

          {/* Hint Card */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 bg-yellow-50 border-2 border-yellow-202 text-yellow-905 rounded-xl p-3 text-xs leading-relaxed select-text"
              >
                <strong>{t.cheatHackTitle}</strong> {currentQuestion.hint}
              </motion.div>
            )}
          </AnimatePresence>
        </div>


        {/* Right Side: Interactive Samosa Counter Playground (5 cols) */}
        <div className="lg:col-span-5 bg-pink-100/40 rounded-3xl p-4 md:p-6 border-2 border-pink-200/50 flex flex-col justify-between min-h-[340px] min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between mb-2 gap-2">
              <h4 className="font-display font-bold text-gray-800 text-sm md:text-base flex items-center gap-1 min-w-0">
                <span className="shrink-0">🥟</span> {lang === 'ur' ? 'انٹرایکٹو سموسہ کاؤنٹر' : 'Interactive Samosa Counter'}
              </h4>
              <span className="font-mono text-xs text-pink-600 font-bold bg-white px-2 py-0.5 rounded border border-pink-200 shrink-0">
                {lang === 'ur' ? `گنتی: ${samosaCount}` : `Count: ${samosaCount}`}
              </span>
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed mb-4 font-sans select-text">
              {lang === 'ur' 
                ? 'کیا آپ گنتی کرنے میں الجھ گئے ہیں؟ گرما گرم ورچوئل سموسے تلنے کے لیے نیچے دیے گئے بٹن پر کلک کریں! انگلیوں پر ان کی گنتی کریں اور لطف اٹھائیں!' 
                : 'Are you stuck on addition? Keep clicking the button to fry hot virtual samosas! Group them, count them on your fingers, and eat them up!'}
            </p>

            {/* Frying Plate representing the counting container */}
            <div className="bg-white/80 rounded-2xl p-4 border-2 border-dashed border-pink-300 min-h-[140px] flex flex-wrap justify-center items-center gap-2 relative bg-[radial-gradient(#fbcfe8_1px,transparent_1px)] [background-size:16px_16px]">
              {samosaCount === 0 ? (
                <div className="text-center text-xs text-pink-300 font-display italic select-text">
                  {lang === 'ur' ? 'پلیٹ بالکل خالی ہے! پارٹی شروع کرنے کے لیے نیچے بٹن دبائیں!' : 'Plate is empty! Click below to start the party!'}
                </div>
              ) : (
                <AnimatePresence>
                  {Array.from({ length: samosaCount }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -20, y: 15 }}
                      animate={{ scale: 1, rotate: Math.random() * 30 - 15, y: 0 }}
                      exit={{ scale: 0, y: -20 }}
                      className="text-3xl filter drop-shadow hover:scale-130 transition-transform cursor-pointer select-none"
                      title={lang === 'ur' ? 'ہڑپ! کھا لیں؟' : 'Chomp! Eat it?'}
                      onClick={() => setSamosaCount(prev => Math.max(0, prev - 1))}
                    >
                      🥟
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <button
              onClick={addSamosa}
              className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-xs font-bold py-3 px-4 rounded-xl border-b-4 border-pink-700 active:border-b-0 active:translate-y-[4px] font-display flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <span>🔥</span> {lang === 'ur' ? 'سموسہ تلیں (+1)' : 'Fry a Samosa (+1)'}
            </button>
            <button
              onClick={clearSamosas}
              className="px-3 py-3 sm:py-0 bg-pink-100 hover:bg-pink-250 text-pink-600 font-bold text-xs rounded-xl flex items-center justify-center cursor-pointer transition-colors whitespace-nowrap"
              title="Clear Plate"
            >
              {lang === 'ur' ? 'پلیٹ صاف کریں' : 'Clean Plate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
