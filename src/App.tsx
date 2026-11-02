import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Smile, 
  Sparkles, 
  Award, 
  BookOpen, 
  Heart, 
  CheckCircle2, 
  Send, 
  MapPin, 
  Calendar, 
  Coffee, 
  HelpCircle,
  Volume2,
  ChevronDown,
  Languages
} from 'lucide-react';

import FloatingSymbols from './components/FloatingSymbols';
import MathGame from './components/MathGame';
import ClassroomJokes from './components/ClassroomJokes';
import GallerySection from './components/GallerySection';
import { translations, getLocalizedTopics } from './translations';

import ayeshaTeachingAvatar from './assets/images/ayesha_teaching_avatar_1779507962235.png';

export default function App() {
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [activeTopicId, setActiveTopicId] = useState<string>('addition');
  const [parentName, setParentName] = useState('');
  const [childAge, setChildAge] = useState('7');
  const [childHobby, setChildHobby] = useState('Sneaking Jalebis 🥨');
  const [contactSuccess, setContactSuccess] = useState(false);
  
  // High-energy soundboard status
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);

  const t = translations[lang];
  const MATH_TOPICS = getLocalizedTopics(lang);
  const activeTopic = MATH_TOPICS.find(t => t.id === activeTopicId) || MATH_TOPICS[0];

  const handleEnroll = (e: FormEvent) => {
    e.preventDefault();
    if (!parentName.trim()) return;
    setContactSuccess(true);
  };

  const playVoicePhrase = (phrase: string) => {
    setVoiceStatus(phrase);
    setTimeout(() => setVoiceStatus(null), 4000);
  };

  const handleLanguageChange = (nextLang: 'en' | 'ur') => {
    setLang(nextLang);
    document.documentElement.dir = nextLang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = nextLang;
  };

  const convertToUrduDigits = (numStr: string) => {
    const map: Record<string, string> = {
      '0': '۰', '1': '۱', '2': '۲', '3': '۳', '4': '۴', '5': '۵', '6': '۶', '7': '۷', '8': '۸', '9': '۹'
    };
    return numStr.split('').map(char => map[char] || char).join('');
  };

  return (
    <div 
      className={`relative min-h-screen font-sans bg-[#FFF0F5] text-slate-800 overflow-x-hidden ${lang === 'ur' ? 'font-urdu' : 'font-sans'}`}
      dir={lang === 'ur' ? 'rtl' : 'ltr'}
    >
      
      {/* Decorative Floating Symbols across the complete background */}
      <FloatingSymbols />

      {/* Static Artistic Flair Large Background Symbols */}
      <div className={`absolute top-10 ${lang === 'ur' ? 'right-10' : 'left-10'} text-pink-200/45 text-9xl font-display font-black opacity-30 rotate-12 select-none pointer-events-none z-0`}>+</div>
      <div className={`absolute bottom-20 ${lang === 'ur' ? 'right-1/4' : 'left-1/4'} text-pink-200/35 text-8xl font-display font-black opacity-30 -rotate-12 select-none pointer-events-none z-0`}>÷</div>
      <div className={`absolute top-40 ${lang === 'ur' ? 'left-20' : 'right-20'} text-pink-200/45 text-9xl font-display font-black opacity-30 rotate-45 select-none pointer-events-none z-0`}>×</div>
      <div className={`absolute bottom-10 ${lang === 'ur' ? 'left-10' : 'right-10'} text-pink-200/35 text-7xl font-display font-black opacity-20 select-none pointer-events-none z-0`}>=</div>

      {/* GORGEOUS TOP STRIP */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[11px] sm:text-xs md:text-sm font-bold font-sans py-2 px-4 text-center relative z-20 shadow-xs flex justify-center items-center gap-2">
        <span className="select-text">{t.topStrip}</span>
        <span className="hidden md:inline bg-pink-700 font-mono px-2 py-0.5 rounded text-[10px] animate-pulse">
          {t.topStripKarachi}
        </span>
      </div>

      {/* HEADER NAVIGATION */}
      <header className="sticky top-0 bg-[#FFF0F5]/85 backdrop-blur-md z-30 border-b border-pink-100/50 py-3 md:py-4 px-4 sm:px-6 md:px-12 flex items-center justify-between max-w-7xl mx-auto gap-3">
        
        {/* Brand Logo and Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <motion.div 
            className="w-9 h-9 sm:w-10 sm:h-10 bg-pink-500 rounded-full flex items-center justify-center text-white text-xl font-display font-black border-2 border-white shadow-md cursor-pointer shrink-0"
            whileHover={{ scale: 1.1, rotate: 15 }}
            onClick={() => handleLanguageChange(lang === 'en' ? 'ur' : 'en')}
          >
            {lang === 'ur' ? 'ا' : 'A'}
          </motion.div>
          <div className="min-w-0">
            <span className="font-display font-extrabold text-pink-600 text-sm sm:text-base leading-none block underline decoration-wavy decoration-pink-300 select-text truncate">
              {t.brandAbeeha}
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-pink-400 font-bold leading-normal select-text whitespace-nowrap">
              {t.brandWizard}
            </span>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-6 font-display font-bold text-pink-500 text-xs md:text-sm uppercase tracking-wider">
          <a href="#hero" className="hover:text-pink-600 transition-colors uppercase">{t.navStartParty}</a>
          <a href="#about" className="hover:text-pink-600 transition-colors uppercase">{t.navWhoIsAbeeha}</a>
          <a href="#syllabus" className="hover:text-pink-600 transition-colors uppercase">{t.navFunCurriculum}</a>
          <a href="#quotes" className="hover:text-pink-605 transition-colors uppercase">{t.navClassRules}</a>
          <a href="#gallery" className="hover:text-pink-600 transition-colors uppercase">{t.navSnapshots}</a>
          <a href="#enroll" className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1.5 rounded-full transition-colors font-bold normal-case tracking-normal hover:scale-105 transform active:scale-95">
            {t.navEnrollKid}
          </a>
        </nav>

        {/* CUTE ANIMATED PINK LANGUAGE SWITCHER (DESKTOP & MOBILE) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="relative bg-pink-100 p-1 rounded-full flex items-center shadow-inner border border-pink-250 shrink-0">
            <button 
              onClick={() => handleLanguageChange('en')}
              className={`relative px-2 sm:px-3 py-1 rounded-full text-[11px] font-display font-extrabold tracking-wider transition-colors z-10 select-none cursor-pointer whitespace-nowrap ${lang === 'en' ? 'text-white' : 'text-pink-500 hover:text-pink-600'}`}
            >
              EN<span className="hidden sm:inline"> 🇬🇧</span>
              {lang === 'en' && (
                <motion.div 
                  layoutId="activeLang"
                  className="absolute inset-0 bg-pink-500 rounded-full -z-10 shadow-sm"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
            <button 
              onClick={() => handleLanguageChange('ur')}
              className={`relative px-2 sm:px-3 py-1 rounded-full text-[11px] font-display font-extrabold tracking-wider transition-colors z-10 select-none cursor-pointer whitespace-nowrap ${lang === 'ur' ? 'text-white' : 'text-pink-500'}`}
            >
              اردو<span className="hidden sm:inline"> 🇵🇰</span>
              {lang === 'ur' && (
                <motion.div 
                  layoutId="activeLang"
                  className="absolute inset-0 bg-pink-500 rounded-full -z-10 shadow-sm"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          </div>

          {/* Quick Enroll Mobile Icon */}
          <a 
            href="#enroll" 
            className="lg:hidden bg-pink-500 hover:bg-pink-600 text-white font-display font-bold text-[11px] py-1.5 px-3 rounded-full shadow-xs shrink-0 whitespace-nowrap"
          >
            {t.navEnrollKid.replace('Enroll Kid', 'Enroll')}
          </a>
        </div>
      </header>

      {/* Main Page Transition container tied to active language */}
      <AnimatePresence mode="wait">
        <motion.main
          key={lang}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
        >
          {/* SECTION 1: HERO */}
          <section id="hero" className="relative pt-10 pb-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 md:gap-12 items-center z-10">
            
            {/* Left Side Texts */}
            <div className={`lg:col-span-7 min-w-0 ${lang === 'ur' ? 'text-center lg:text-right' : 'text-center lg:text-left'}`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-rose-100 text-rose-700 font-display font-extrabold text-[11px] md:text-xs px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-4 border border-rose-250 max-w-full text-center"
              >
                <Sparkles className="w-3.5 h-3.5 fill-rose-600 animate-spin shrink-0" />
                <span className="select-text">{t.heroBadge}</span>
              </motion.div>

              {/* Epic Main Headline with Warm Artistic Flair Gradients */}
              <h1 className="font-display font-extrabold text-[2rem] sm:text-5xl md:text-6xl text-gray-900 leading-[1.2] md:leading-[1.25] tracking-tight [overflow-wrap:anywhere]">
                {t.heroHeaderPart1} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400 italic font-black">
                  {t.heroHeaderPart2}
                </span> <br />
                <span className="text-pink-600 font-extrabold text-[0.8em] sm:text-[0.9em] md:text-[1em]">
                  {t.heroHeaderPart3}
                </span>
              </h1>

              <p className="text-gray-600 text-sm md:text-lg mt-6 leading-relaxed max-w-2xl mx-auto lg:mx-0 select-text">
                {t.heroParagraph}
              </p>

              {/* CTA Buttons row */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 justify-center lg:justify-start">
                <a 
                  href="#enroll" 
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-display font-extrabold text-sm py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.heroBtnJoin}</span>
                  <BookOpen className="w-4 h-4 text-white shrink-0" />
                </a>
                <a 
                   href="#laboratory" 
                   className="bg-white hover:bg-pink-50/50 text-pink-600 font-display font-extrabold text-sm py-4 px-8 rounded-full border-2 border-pink-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.heroBtnQuiz}</span>
                </a>
              </div>

              {/* Social Proof Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-10 md:mt-12 border-t border-pink-100/80 pt-6 max-w-lg mx-auto lg:mx-0">
                <div>
                  <span className="font-display font-black text-2xl md:text-3xl text-pink-600 block select-text">
                    {t.heroStatTears}
                  </span>
                  <span className="text-[10px] md:text-xs text-gray-400 font-bold font-mono uppercase tracking-wider leading-relaxed block select-text">
                    {t.heroStatTearsSub}
                  </span>
                </div>
                <div>
                  <span className="font-display font-black text-2xl md:text-3xl text-pink-600 block select-text">
                    {lang === 'ur' ? convertToUrduDigits(t.heroStatKids) : t.heroStatKids}
                  </span>
                  <span className="text-[10px] md:text-xs text-gray-400 font-bold font-mono uppercase tracking-wider leading-relaxed block select-text">
                    {t.heroStatKidsSub}
                  </span>
                </div>
                <div>
                  <span className="font-display font-black text-2xl md:text-3xl text-pink-600 block select-text">
                    {t.heroStatSamosas}
                  </span>
                  <span className="text-[10px] md:text-xs text-gray-400 font-bold font-mono uppercase tracking-wider leading-relaxed block select-text">
                    {t.heroStatSamosasSub}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Cute Visual Framed Collage with Artistic Flair */}
            <div className="lg:col-span-5 flex justify-center relative">
              
              {/* Animated colorful backdrop circles */}
              <div className="absolute w-72 h-72 bg-pink-250/30 rounded-full blur-2xl z-0" />
              <div className="absolute w-60 h-60 bg-yellow-150/40 rounded-full blur-2xl z-0 -bottom-10" />

              {/* Main profile frame with extra thick rounded edges */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 2 }}
                className="bg-pink-500 rounded-[32px] sm:rounded-[40px] p-2.5 shadow-2xl relative z-10 w-full max-w-[340px] md:max-w-[420px] lg:max-w-none hover:rotate-1 transition-transform cursor-pointer group"
                onClick={() => playVoicePhrase(lang === 'ur' ? "“سست دماغ ہمارے گھرانے میں سختی سے ممنوع ہیں!”" : "“Lazy brains are strictly forbidden in this household!”")}
              >
                {/* Stamp Detail */}
                <div className="absolute top-4 right-4 bg-yellow-300 border border-yellow-400 p-2 text-pink-600 rounded-2xl rotate-12 animate-pulse z-20 shadow-md">
                  <Award className="w-5 h-5 fill-pink-600 text-white shrink-0" />
                </div>

                {/* Inner avatar background wrapper */}
                <div className="w-full h-full rounded-[26px] sm:rounded-[34px] bg-white overflow-hidden relative p-3 sm:p-4 pb-6 flex flex-col justify-between">
                  
                  {/* Avatar Image Frame */}
                  <div className="rounded-[28px] overflow-hidden aspect-square border border-pink-100 relative bg-pink-50">
                    <img 
                      src={ayeshaTeachingAvatar} 
                      alt="Miss Abeeha Azhar teaching portrait" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover select-none"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#be185d] text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shadow-xs uppercase select-text">
                      {t.heroActivePost}
                    </div>
                  </div>

                  {/* Styled profile metadata lines */}
                  <div className="mt-4 text-center font-display">
                    <span className="text-[10px] uppercase tracking-wider text-pink-400 font-semibold block mb-1 select-text">
                      {t.heroTeacherCreator}
                    </span>
                    <h3 className="font-extrabold text-xl sm:text-2xl text-slate-800 italic underline decoration-wavy decoration-pink-300 select-text">
                      {lang === 'ur' ? 'مس ابیہا، ۱۲' : 'Miss Abeeha, 12'}
                    </h3>
                    <p className="text-pink-505 text-xs font-bold mt-1.5 select-text">
                      {t.heroTeacherQuote}
                    </p>
                    
                    {/* Virtual Speech Bubble */}
                    <AnimatePresence>
                      {voiceStatus && (
                        <motion.div 
                          initial={{ scale: 0.8, opacity: 0, y: 10 }}
                          animate={{ scale: 1, opacity: 1, y: 0 }}
                          exit={{ scale: 0.8, opacity: 0, y: 5 }}
                          className="absolute bottom-[105%] left-1/2 transform -translate-x-1/2 bg-neutral-900 text-white text-xs py-3 px-4 rounded-2xl w-[min(16rem,calc(100vw-4rem))] text-center shadow-2xl pointer-events-none z-30 font-sans leading-relaxed"
                        >
                          {voiceStatus}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-x-8 border-x-transparent border-t-8 border-t-neutral-900" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Interaction Hint */}
                    <div className="text-gray-400 font-bold text-[10px] uppercase tracking-wider mt-4 inline-flex items-center justify-center gap-1.5 hover:text-pink-600 transition-colors">
                      <Volume2 className="w-3.5 h-3.5 text-pink-400" />
                      {t.heroVoiceHint}
                    </div>
                  </div>
                </div>

                {/* Corner yellow sticker badge */}
                <div className="absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-4 w-14 h-14 sm:w-16 sm:h-16 bg-yellow-300 rounded-2xl rotate-12 flex items-center justify-center text-2xl sm:text-3xl shadow-lg shadow-yellow-250/50 hover:scale-115 transition-transform z-20">
                  🇵🇰
                </div>
              </motion.div>
            </div>
          </section>

          {/* SECTION 2: ABOUT */}
          <section id="about" className="py-16 md:py-24 bg-pink-100/20 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 md:gap-12 items-center">
              
              {/* Left: Illustrated quote board or credentials */}
              <div className="lg:col-span-5 order-2 lg:order-1 min-w-0">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-[32px] sm:rounded-[40px] p-5 sm:p-8 border-4 border-pink-200 shadow-xl shadow-pink-100 relative overflow-hidden"
                >
                  <div className="absolute -right-10 -bottom-10 text-9xl font-display font-black text-pink-100/60 -z-0 select-none">
                    {lang === 'ur' ? '۱۲' : '12'}
                  </div>
                  
                  <div className="relative z-10 font-display">
                    <div className="flex items-center gap-1.5 text-pink-600 font-bold text-xs uppercase tracking-wider mb-4">
                      <span>🎖️</span> {t.aboutBadgesTitle}
                    </div>
                    
                    <ul className="space-y-4">
                      {t.aboutBadges.map((badge, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed font-sans font-medium"
                          whileHover={{ x: 3 }}
                        >
                          <CheckCircle2 className="w-4.5 h-4.5 text-pink-500 fill-pink-100 shrink-0 mt-0.5" />
                          <span className="select-text">{badge}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Funny bio note */}
                    <div className="mt-8 bg-yellow-50 border border-yellow-200 p-4 rounded-[24px] text-xs text-yellow-900 leading-relaxed font-sans select-text">
                      <strong>{t.aboutAmmiStatementTitle}</strong> {t.aboutAmmiStatement}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right: Rich Narrative */}
              <div className={`lg:col-span-7 order-1 lg:order-2 min-w-0 ${lang === 'ur' ? 'text-right' : 'text-left'}`}>
                <span className="bg-pink-100 text-pink-750 font-display font-extrabold text-xs px-4 py-1.5 rounded-full inline-block mb-3">
                  {t.aboutSub}
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-slate-800 leading-snug">
                  {t.aboutTitle}
                </h2>
                
                <p className="text-gray-600 text-sm md:text-base mt-6 leading-relaxed select-text">
                  {t.aboutP1}
                </p>
                <p className="text-gray-600 text-sm md:text-base mt-4 leading-relaxed select-text">
                  {t.aboutP2}
                </p>
                
                <div className="bg-white border-2 border-pink-100 rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 shadow-lg shadow-pink-50 mt-6 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-pink-100/55 flex items-center justify-center text-rose-500 text-lg shrink-0 select-none">
                    🇵🇰
                  </div>
                  <div>
                    <strong className="text-xs font-display text-gray-800 block select-text">
                      {t.aboutKarachiTitle}
                    </strong>
                    <p className="text-xs text-gray-500 mt-1 leading-normal select-text">
                      {t.aboutKarachiSub}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* SECTION 3: WHAT SHE TEACHES */}
          <section id="syllabus" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="bg-pink-100 text-pink-600 font-display font-bold text-xs px-4 py-1.5 rounded-full inline-block mb-3 uppercase tracking-wider">
                {t.curriculumSub}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800">
                {t.curriculumTitle}
              </h2>
              <p className="text-gray-500 text-sm md:text-base mt-2">
                {t.curriculumDesc}
              </p>
            </div>

            {/* Dynamic Interactive Card Grid */}
            <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
              
              {/* Left Cards List (5 rows) */}
              <div className="lg:col-span-5 flex flex-col gap-3 md:gap-4 min-w-0">
                {MATH_TOPICS.map((topic) => {
                  const isSelected = activeTopicId === topic.id;
                  return (
                    <motion.button
                      key={topic.id}
                      onClick={() => {
                        setActiveTopicId(topic.id);
                        playVoicePhrase(lang === 'ur' ? `“آئیں مس ابیہا کے ساتھ ${topic.title} سیکھیں!”` : `“Let's master ${topic.title}!”`);
                      }}
                      className={`w-full text-start p-3.5 sm:p-4 rounded-[24px] sm:rounded-[32px] transition-all border-2 flex items-center gap-3 sm:gap-4 cursor-pointer ${
                        isSelected 
                          ? 'bg-gradient-to-r from-pink-500 to-rose-600 border-pink-600 text-white shadow-md shadow-pink-200' 
                          : 'bg-white border-pink-100 text-gray-700 hover:border-pink-300 hover:bg-pink-100/15'
                      }`}
                      whileHover={{ x: lang === 'ur' ? -5 : 5 }}
                    >
                      <span className="text-2xl shrink-0">{topic.emoji}</span>
                      <div className="flex-1 min-w-0 font-display">
                        <strong className="block text-sm md:text-base select-text">{topic.title}</strong>
                        <span className={`text-[10px] uppercase font-bold tracking-wider font-mono ${isSelected ? 'text-pink-100' : 'text-gray-400'}`}>
                          {topic.difficulty}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Right Detailed Blackboard with rounded-[40px] and thick border */}
              <div className="lg:col-span-7 min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTopicId}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-neutral-900 text-white rounded-[32px] sm:rounded-[40px] p-5 pt-8 sm:p-6 sm:pt-9 md:p-8 md:pt-10 shadow-xl border-4 border-pink-200 relative min-h-[365px] flex flex-col justify-between"
                  >
                    {/* Board wooden frame indicators */}
                    <div className="absolute top-2 left-3 right-3 border-b border-white/5 pb-2 text-center text-[10px] font-mono text-zinc-500 select-none uppercase truncate">
                      {t.blackboardTitle}
                    </div>

                    <div className="mt-4">
                      {/* Topic Title */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl sm:text-4xl shrink-0">{activeTopic.emoji}</span>
                        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-pink-300 select-text min-w-0">
                          {activeTopic.title}
                        </h3>
                      </div>

                      {/* Description text */}
                      <p className="text-zinc-300 text-xs md:text-sm leading-relaxed mb-6 font-sans select-text">
                        {activeTopic.description}
                      </p>

                      {/* Custom Chalkboard Details */}
                      <div className="bg-neutral-850 rounded-2xl p-4 border border-zinc-750 font-mono text-xs text-yellow-100 leading-relaxed mb-6">
                        <strong className="text-pink-400 font-display block mb-1">
                          {t.cheatHackTitle}
                        </strong>
                        <span className="select-text">{activeTopic.trick}</span>
                      </div>
                    </div>

                    {/* Chalkboard Footer */}
                    <div className="border-t border-zinc-800 pt-4 flex items-center justify-between gap-4 text-xs font-mono text-pink-300">
                      <div className="flex items-start gap-1.5 select-text">
                        <span className="text-base">🍰</span>
                        <span>{t.funFactTitle}{activeTopic.funFact}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* MINI GAME LAB WORKSPACE */}
            <div id="laboratory" className="mt-16 md:mt-24">
              <MathGame lang={lang} />
            </div>

          </section>

          {/* SECTION 4: FUNNY CLASSROOM */}
          <section id="quotes" className="py-16 md:py-24 bg-pink-50/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <ClassroomJokes lang={lang} />
            </div>
          </section>

          {/* SECTION 5: GALLERY */}
          <section id="gallery" className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <GallerySection lang={lang} />
            </div>
          </section>

          {/* SECTION 6: CONTACT & ENROLLMENT */}
          <section id="enroll" className="py-16 md:py-24 max-w-5xl mx-auto px-4 sm:px-6 z-10 relative">
            <div className="bg-white rounded-[32px] sm:rounded-[40px] overflow-hidden border-4 border-pink-200 shadow-xl shadow-pink-100/40 grid md:grid-cols-12">
              
              {/* Left Side styling panel */}
              <div className="md:col-span-5 bg-gradient-to-tr from-pink-500 to-rose-600 p-6 sm:p-8 text-white flex flex-col justify-between relative min-w-0">
                <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
                
                <div>
                  <span className="bg-pink-700 text-white font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 select-text">
                    {t.enrollSub}
                  </span>
                  <h3 className="font-display font-black text-2xl md:text-3xl leading-snug mb-3 select-text">
                    {t.enrollTitle}
                  </h3>
                  <p className="text-pink-100 text-xs md:text-sm leading-relaxed mb-6 select-text">
                    {t.enrollDesc}
                  </p>
                </div>

                <div className="space-y-4 text-xs font-semibold font-display">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-pink-200 shrink-0" />
                    <span className="select-text">{t.enrollBadgeKarachi}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-pink-200 shrink-0" />
                    <span className="select-text">{lang === 'ur' ? 'ہر اتوار صبح ۱۰:۰۰ بجے (پاکستانی وقت)' : 'Alternate Sundays @ 10:00 AM PKT'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coffee className="w-4 h-4 text-pink-200 shrink-0" />
                    <span className="select-text">{t.enrollBadgeSamosas}</span>
                  </div>
                </div>
                
                <div className="mt-8 pt-4 border-t border-white/20 text-[10px] text-pink-100 font-mono select-text">
                  {t.enrollFooterNotice}
                </div>
              </div>

              {/* Right Side Input Form */}
              <div className="md:col-span-7 p-5 sm:p-6 md:p-8 min-w-0">
                <AnimatePresence mode="wait">
                  {!contactSuccess ? (
                    <motion.form 
                      key="form"
                      onSubmit={handleEnroll}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <h4 className="font-display font-black text-lg text-gray-800 mb-2 select-text">
                        {t.enrollFormHeader}
                      </h4>

                      {/* Parent Name */}
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">
                          {t.enrollParentLab}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={t.enrollParentPlac}
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          className="w-full bg-gray-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-pink-400 focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {/* Kid Age selecting list */}
                        <div>
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1 truncate">
                            {t.enrollAgeLab}
                          </label>
                          <select
                            value={childAge}
                            onChange={(e) => setChildAge(e.target.value)}
                            className="w-full bg-gray-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-pink-400 transition-colors cursor-pointer"
                          >
                            <option value="6">{t.enrollAge6}</option>
                            <option value="7">{t.enrollAge7}</option>
                            <option value="8">{t.enrollAge8}</option>
                          </select>
                        </div>

                        {/* Fun Kid's Hobby Hobby selection */}
                        <div>
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1 truncate">
                            {t.enrollHobbyLab}
                          </label>
                          <select
                            value={childHobby}
                            onChange={(e) => setChildHobby(e.target.value)}
                            className="w-full bg-[#fafafa] border border-neutral-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-pink-400 transition-colors cursor-pointer"
                          >
                            <option value={t.enrollHobbySweets}>{t.enrollHobbySweets}</option>
                            <option value={t.enrollHobbyCrying}>{t.enrollHobbyCrying}</option>
                            <option value={t.enrollHobbyCounting}>{t.enrollHobbyCounting}</option>
                            <option value={t.enrollHobbyGhosts}>{t.enrollHobbyGhosts}</option>
                          </select>
                        </div>
                      </div>

                      {/* Message area */}
                      <div className="p-3 bg-pink-50/50 rounded-xl border border-pink-100 text-[11px] text-pink-700 leading-relaxed font-sans font-semibold select-text">
                        ⭐ <strong>{lang === 'ur' ? 'کراچی اکیڈمی کا نوٹ:' : 'Karachi Academy Note:'}</strong> {lang === 'ur' ? 'فارم جمع کرنا اس بات کی تصدیق کرتا ہے کہ مس ابیہا امی اور ابا کو کارٹون ہیکس کے ساتھ مکمل کڈز سلیبس ای میل کریں گی۔' : 'Submitting this form guarantees Miss Abeeha will send parents a colorful welcome syllabus with cartoon warnings.'}
                      </div>

                      {/* Submit button */}
                      <motion.button
                        type="submit"
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white font-display font-extrabold text-sm py-3 px-6 rounded-xl border-b-4 border-pink-700 active:border-b-0 active:translate-y-[4px] cursor-pointer transition-all flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="select-text">{t.enrollSubmitBtn}</span>
                        <Send className="w-4 h-4 text-white shrink-0" />
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-12 text-center"
                    >
                      <span className="text-5xl block mb-4 select-none">🎉</span>
                      <h4 className="font-display font-black text-2xl text-pink-600 mb-2 select-text">
                        {t.enrollSuccessTitle}
                      </h4>
                      <p className="text-gray-600 text-xs md:text-sm leading-relaxed max-w-md mx-auto select-text">
                        {t.enrollSuccessPara
                          .replace('{parent}', parentName)
                          .replace('{age}', lang === 'ur' ? convertToUrduDigits(childAge) : childAge)
                          .replace('{hobby}', childHobby)}
                      </p>
                      
                      <button
                        onClick={() => {
                          setContactSuccess(false);
                          setParentName('');
                        }}
                        className="mt-6 bg-pink-100 hover:bg-pink-200 text-pink-600 font-display font-extrabold text-xs py-2 px-5 rounded-xl transition-colors cursor-pointer"
                      >
                        {t.enrollSuccessBtn}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </section>

          {/* FOOTER */}
          <footer className="border-t border-pink-100 bg-white/60 py-12 px-4 sm:px-6 relative z-10 text-center text-sm text-gray-500 font-display">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
              
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <span className="text-xl shrink-0 select-none">🎒</span>
                <span className="font-black text-pink-600 text-sm sm:text-base select-text">
                  {lang === 'ur' ? 'مس ابیہا کی کراچی ریاضی اکیڈمی' : 'Miss Abeeha’s Karachi Maths Academy'}
                </span>
              </div>

              <p className="max-w-md text-xs leading-relaxed text-gray-400 select-text">
                {t.footerDesc}
              </p>

              <div className="mt-4 text-[10px] font-mono font-bold text-pink-400/80 uppercase tracking-widest select-text">
                {t.footerCopyright.replace('{year}', new Date().getFullYear().toString())}
              </div>
            </div>
          </footer>
        </motion.main>
      </AnimatePresence>

    </div>
  );
}
