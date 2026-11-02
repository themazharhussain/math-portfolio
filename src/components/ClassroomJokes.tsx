import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getLocalizedQuotes, translations, customReactionsTranslation } from '../translations';
import { Quote, Sparkles, Smile, Coffee, ThumbsUp, Heart } from 'lucide-react';

interface ClassroomJokesProps {
  lang: 'en' | 'ur';
}

export default function ClassroomJokes({ lang }: ClassroomJokesProps) {
  const [activeReactionId, setActiveReactionId] = useState<string | null>(null);
  const [customFeedback, setCustomFeedback] = useState<string | null>(null);

  const t = translations[lang];
  const CLASSROOM_QUOTES = getLocalizedQuotes(lang);
  const customReactions = customReactionsTranslation[lang];

  return (
    <div className="py-2">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <motion.span 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-pink-100 text-pink-600 font-display font-bold text-xs px-4 py-1.5 rounded-full inline-block mb-3 uppercase tracking-wider"
        >
          {t.jokeSub}
        </motion.span>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800">
          {t.jokeTitle}
        </h2>
        <p className="text-gray-500 text-sm md:text-base mt-2">
          {t.jokeDesc}
        </p>
      </div>

      {/* Grid of quotes */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-10">
        {CLASSROOM_QUOTES.map((item, index) => {
          const isActive = activeReactionId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-[28px] sm:rounded-[32px] p-5 sm:p-6 border-4 border-pink-200/80 shadow-lg shadow-pink-100/50 hover:shadow-xl relative flex flex-col justify-between overflow-hidden cursor-pointer min-w-0"
              onClick={() => {
                setActiveReactionId(isActive ? null : item.id);
                setCustomFeedback(null);
              }}
            >
              {/* Card visual elements */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-pink-100/50 rounded-bl-[32px] flex items-center justify-center text-pink-400">
                <Quote className="w-6 h-6 rotate-180 opacity-50" />
              </div>

              <div>
                <Quote className="w-8 h-8 text-pink-400 mb-4 opacity-75" />
                <blockquote className="font-display font-bold text-base sm:text-lg md:text-xl text-gray-800 leading-snug mb-3 select-text pr-8 sm:pr-10">
                  “{item.quote}”
                </blockquote>
                <p className="text-xs text-pink-400 font-mono italic mb-6">
                  📢 {lang === 'ur' ? 'پس منظر' : 'Context'}: {item.context}
                </p>
              </div>

              <div>
                <div className="border-t border-pink-100 pt-3 flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-gray-400">
                    {t.jokeReactHint}
                  </span>
                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 font-bold text-xs shrink-0"
                  >
                    +
                  </motion.div>
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 bg-pink-55/70 p-3 rounded-2xl border border-pink-105 text-xs text-pink-905 leading-relaxed font-sans"
                    >
                      <strong>{lang === 'ur' ? '👩‍🏫 معلمہ کا فیصلہ:' : '👩‍🏫 Teacher’s Verdict:'}</strong> {item.reaction}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Funny Interactive Stares Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-[32px] sm:rounded-[40px] border-4 border-pink-200 p-5 sm:p-6 md:p-8 text-white relative shadow-xl shadow-pink-100/40 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="absolute right-[-10%] top-[-10%] w-60 h-60 bg-pink-400/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-xl text-center md:text-left min-w-0">
          <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl flex items-center justify-center md:justify-start gap-2 mb-2">
            <span className="shrink-0">🚨</span> <span>{t.soundboardTitle}</span>
          </h3>
          <p className="text-pink-100 text-xs md:text-sm leading-relaxed">
            {t.soundboardDesc}
          </p>
        </div>

        {/* Reaction Action Buttons */}
        <div className="flex flex-col gap-3 w-full md:w-auto md:min-w-[280px] shrink-0">
          <div className="grid grid-cols-2 gap-2">
            {customReactions.map((react, i) => (
              <motion.button
                key={i}
                onClick={() => setCustomFeedback(react.feedback)}
                className="bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-display font-medium text-xs py-2.5 px-3 rounded-xl border border-white/20 transition-all text-center cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {react.label}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {customFeedback && (
              <motion.div
                key={customFeedback}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white text-pink-600 p-3 rounded-xl text-center text-xs font-bold shadow-md border-b-2 border-pink-200"
              >
                💬 {customFeedback}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
