import { MathTopic, ClassroomQuote, GalleryPhoto } from './types';
import ayeshaTeachingAvatar from './assets/images/ayesha_teaching_avatar_1779507962235.png';
import ayeshaMathsClassroom from './assets/images/ayesha_maths_classroom_1779507986101.png';
import ayeshaSamosaMath from './assets/images/ayesha_samosa_math_1779508011804.png';

export interface TranslationType {
  // Navigation / Headers
  topStrip: string;
  topStripKarachi: string;
  brandAbeeha: string;
  brandWizard: string;
  navStartParty: string;
  navWhoIsAbeeha: string;
  navFunCurriculum: string;
  navClassRules: string;
  navSnapshots: string;
  navEnrollKid: string;

  // Hero Section
  heroBadge: string;
  heroHeaderPart1: string;
  heroHeaderPart2: string;
  heroHeaderPart3: string;
  heroParagraph: string;
  heroBtnJoin: string;
  heroBtnQuiz: string;
  heroStatTears: string;
  heroStatTearsSub: string;
  heroStatKids: string;
  heroStatKidsSub: string;
  heroStatSamosas: string;
  heroStatSamosasSub: string;
  heroActivePost: string;
  heroTeacherCreator: string;
  heroTeacherQuote: string;
  heroVoiceHint: string;

  // About Section
  aboutSub: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutBadgesTitle: string;
  aboutAmmiStatementTitle: string;
  aboutAmmiStatement: string;
  aboutKarachiTitle: string;
  aboutKarachiSub: string;
  aboutBadges: string[];

  // Curriculum Section
  curriculumSub: string;
  curriculumTitle: string;
  curriculumDesc: string;
  blackboardTitle: string;
  cheatHackTitle: string;
  funFactTitle: string;

  // Classroom Jokes Section
  jokeSub: string;
  jokeTitle: string;
  jokeDesc: string;
  jokeReactHint: string;
  soundboardTitle: string;
  soundboardDesc: string;

  // Gallery Section
  gallerySub: string;
  galleryTitle: string;
  galleryDesc: string;
  galleryDoodleToggle: string;
  galleryPhotoTaken: string;
  galleryLikeBtn: string;
  galleryCloseBtn: string;

  // Enrollment Section
  enrollSub: string;
  enrollTitle: string;
  enrollDesc: string;
  enrollBadgeKarachi: string;
  enrollBadgeSamosas: string;
  enrollBadgeDetail1: string;
  enrollBadgeDetail2: string;
  enrollBadgeDetail3: string;
  enrollFooterNotice: string;
  enrollFormHeader: string;
  enrollParentLab: string;
  enrollParentPlac: string;
  enrollAgeLab: string;
  enrollAge6: string;
  enrollAge7: string;
  enrollAge8: string;
  enrollHobbyLab: string;
  enrollHobbySweets: string;
  enrollHobbyCrying: string;
  enrollHobbyCounting: string;
  enrollHobbyGhosts: string;
  enrollSubmitBtn: string;
  enrollSuccessTitle: string;
  enrollSuccessPara: string;
  enrollSuccessBtn: string;

  // Footer
  footerDesc: string;
  footerCopyright: string;
}

export const translations: Record<'en' | 'ur', TranslationType> = {
  en: {
    topStrip: "🎉 Ammi Approved Academy: Miss Abeeha's Math Classes starting this Sunday!",
    topStripKarachi: " Karachi, PK ",
    brandAbeeha: "Miss Abeeha's Maths",
    brandWizard: "12-Year-Old Maths Wizard",
    navStartParty: "Start Party",
    navWhoIsAbeeha: "Who Is Abeeha?",
    navFunCurriculum: "Fun Curriculum",
    navClassRules: "Class Rules",
    navSnapshots: "Snapshots",
    navEnrollKid: "Enroll Kid 🎒",

    heroBadge: "Voted Karachi's Most Hilarious Math Class for Tiny Humans",
    heroHeaderPart1: "Maths is basically",
    heroHeaderPart2: "magic! ✨",
    heroHeaderPart3: "No crying, only counting!",
    heroParagraph: "Assalam-o-Alaikum! I'm Abeeha Azhar, a 12-year-old math tutor from Pakistan. I teach sweet numerical tricks to kids aged 6 to 8. We count samosas, run far away from lazy brains, and laugh our way to 10/10 math tests!",
    heroBtnJoin: "Join Sunday Class",
    heroBtnQuiz: "Play Math Quiz 🎮",
    heroStatTears: "100%",
    heroStatTearsSub: "Zero Slipped Tears",
    heroStatKids: "45+",
    heroStatKidsSub: "Happy Karachi Kids",
    heroStatSamosas: "∞",
    heroStatSamosasSub: "Fresh Samosas Eaten",
    heroActivePost: "⚡ ACTIVE CLASS MEGAPOST",
    heroTeacherCreator: "Teacher & Creator",
    heroTeacherQuote: "\"I make numbers dance and equations giggle!\"",
    heroVoiceHint: "Tap Card to Hear Class Rules!",

    aboutSub: "🍭 The Youngest Maths Professor",
    aboutTitle: "An Elite Math Class Run By A Kid, For Kids! 🎒",
    aboutP1: "Why do 6, 7, and 8-year-old youngsters dislike standard maths? Because standard grown-up teachers explain things using boring words and serious rules!",
    aboutP2: "Miss Abeeha is 12 years old herself. She understands the emergency! Whether it is a hard addition challenge or tricky subtraction finger games, she breaks it down using colorful jalebis, flying numbers, and cartoon doodles!",
    aboutBadgesTitle: "🎖️ Abeeha’s Math Badges",
    aboutAmmiStatementTitle: "Ammi’s Official Statement:",
    aboutAmmiStatement: "\"Abeeha started counting our family kitchen mangoes at age 3. By age 10, she was lecturing her neighborhood twins on why they can't divide 3 sweets without a battle. Now she teaches professionally!\"",
    aboutKarachiTitle: "Proudly rooted in Karachi, Pakistan",
    aboutKarachiSub: "Bringing warmth, subcontinental classroom humor, and the sweet aroma of spicy snacks directly to math boards everywhere!",
    aboutBadges: [
      "Highest grade marks in Karachi Class-6 Exams",
      "Self-Reported champion of split-second mental addition",
      "Over 40 students happily playing with math crayons",
      "Master of the Magic Nine Multiplier finger secret code",
      "Can eat spicy samosas while calculating 99 x 0"
    ],

    curriculumSub: "📊 Fun Math Academy",
    curriculumTitle: "What Tiny Brains Learn Here",
    curriculumDesc: "Interactive, hilarious syllabus specially designed for youngsters aged 6 to 8. Tap any card to reveal Miss Abeeha's secret mathematical hacks!",
    blackboardTitle: "📓 BLACKBOARD: MISS ABEEHA’S LESSON PLANS",
    cheatHackTitle: "💡 Secret Math Cheat Hack:",
    funFactTitle: "Fun Fact: ",

    jokeSub: "🎒 Miss Abeeha’s Rules of Order",
    jokeTitle: "The Funny Classroom Board",
    jokeDesc: "Quotes scraped straight from the blackboard of Miss Abeeha's Karachi academy! No boring rules here—only maths and laughter!",
    jokeReactHint: "Click to activate reaction",
    soundboardTitle: "🚨 Interactive Classroom Soundboard",
    soundboardDesc: "Click any action below to trigger comments from Miss Abeeha! This simulates a high-energy interactive class environment right here in Karachi!",

    gallerySub: "📸 Polaroid Photo Album",
    galleryTitle: "Miss Abeeha’s Snapshot Gallery",
    galleryDesc: "Real snapshots! Check out the classrooms, whiteboard drawings, and joyful chaos in our daily maths journey!",
    galleryDoodleToggle: "Show Cute Classroom Doodles ✏️",
    galleryPhotoTaken: "Taken on: Miss Abeeha’s School Tablet",
    galleryLikeBtn: "Like Photo",
    galleryCloseBtn: "Close",

    enrollSub: "Let's Do Math!",
    enrollTitle: "Join our Karachi Classroom!",
    enrollDesc: "Sunday morning classes are starting. Help your little ones defeat their math anxiety with humor, samosas, and funny calculation secrets!",
    enrollBadgeKarachi: "Karachi, Pakistan (Online via Zoom)",
    enrollBadgeSamosas: "Includes virtual samosas! 🥟",
    enrollBadgeDetail1: "Alternate Sundays @ 10:00 AM PKT",
    enrollBadgeDetail2: "★ Highly recommended for tiny kids with lazy math brains.",
    enrollBadgeDetail3: "Alternate Sundays @ 10:00 AM PKT",
    enrollFooterNotice: "★ Highly recommended for tiny kids with lazy math brains.",
    enrollFormHeader: "Enroll Your Tiny Human 👶",
    enrollParentLab: "Parent's Full Name (or Ammi/Abba)",
    enrollParentPlac: "e.g. Mazher Hussain",
    enrollAgeLab: "Kid’s Age",
    enrollAge6: "6 Years Old",
    enrollAge7: "7 Years Old",
    enrollAge8: "8 Years Old",
    enrollHobbyLab: "Kid’s Favorite Hobby",
    enrollHobbySweets: "Sneaking Jalebis 🥨",
    enrollHobbyCrying: "Crying in Maths 😭",
    enrollHobbyCounting: "Counting family money 💸",
    enrollHobbyGhosts: "Chasing math ghosts 👻",
    enrollSubmitBtn: "Request Tiny Human Enrollment 🎒",
    enrollSuccessTitle: "Enrollment Successful!",
    enrollSuccessPara: "Aha, {parent}! Tell your {age}-year-old child to get their sharpest pencil, find their math notebook, and stop sneaking {hobby} because class preparations have officially kick-started!",
    enrollSuccessBtn: "Enroll Another Tiny Human",

    footerDesc: "No text-books were harmed in the making of this hilarious math classroom. Remember: 2 + 2 = 4 (or 5 if there are extra samosas for Miss Abeeha).",
    footerCopyright: "© {year} Miss Abeeha Math. Made with pure pink energy and sweet Jalebis."
  },
  ur: {
    topStrip: "🎉 امی کی تصدیق شدہ اکیڈمی: مس ابیہا کی ریاضی کی کلاسز اس اتوار سے شروع ہو رہی ہیں!",
    topStripKarachi: " کراچی، پاکستان ",
    brandAbeeha: "مس ابیہا کی ریاضی",
    brandWizard: "۱۲ سالہ ریاضی کی ماہر سسٹر",
    navStartParty: "پارٹی شروع کریں",
    navWhoIsAbeeha: "ابیہا کون ہے؟",
    navFunCurriculum: "تفریحی نصاب",
    navClassRules: "کلاس کے اصول",
    navSnapshots: "جھلکیاں",
    navEnrollKid: "بچے کا داخلہ کریں 🎒",

    heroBadge: "ننھے بچوں کے لیے کراچی کی سب سے مزاحیہ ترین ریاضی کی کلاس",
    heroHeaderPart1: "ریاضی بنیادی طور پر",
    heroHeaderPart2: "جادو ہے! ✨",
    heroHeaderPart3: "رونا بالکل منع ہے، صرف گنتی ہوگی!",
    heroParagraph: "السلام علیکم! میں ابیہا اظہر ہوں، پاکستان سے تعلق رکھنے والی ۱۲ سالہ ریاضی کی ٹیوٹر۔ میں ۶ سے ۸ سال کے بچوں کو ریاضی کے آسان اور دلچسپ ہیکس سکھاتی ہوں۔ ہم سموسے گنتے ہیں، سست دماغوں سے دور بھاگتے ہیں، اور ہنستے مسکراتے ریاضی کے ٹیسٹ میں ۱۰/۱۰ نمبر لاتے ہیں!",
    heroBtnJoin: "اتوار کی کلاس میں شامل ہوں",
    heroBtnQuiz: "ریاضی کا کوئز کھیلیں 🎮",
    heroStatTears: "۱۰۰٪",
    heroStatTearsSub: "بغیر روئے گنتی سیکھیں",
    heroStatKids: "۴۵+",
    heroStatKidsSub: "کراچی کے خوشحال بچے",
    heroStatSamosas: "∞",
    heroStatSamosasSub: "گرما گرم سموسے چٹخارے کے ساتھ",
    heroActivePost: "⚡ فعال کلاس میگا پوسٹ",
    heroTeacherCreator: "معلمہ اور تخلیق کار",
    heroTeacherQuote: "\"میں ہندسوں کو نچاتی ہوں اور مساواتوں کو ہنساتی ہوں!\"",
    heroVoiceHint: "کلاس کے رولز سننے کے لیے کارڈ پر ٹیپ کریں!",

    aboutSub: "🍭 سب سے نو عمر ریاضی پروفیسر",
    aboutTitle: "بچوں کے لیے، بچے ہی کی طرف سے ایک زبردست ریاضی کلاس! 🎒",
    aboutP1: "۶، ۷، اور ۸ سال کے ننھے بچے روایتی ریاضی کو ناپسند کیوں کرتے ہیں؟ کیونکہ سنجیدہ بڑے اساتذہ بورنگ الفاظ اور خشک قوانین کے ساتھ پڑھاتے ہیں!",
    aboutP2: "مس ابیہا خود صرف ۱۲ سال کی ہیں۔وہ بچوں کی ہنگامی صورتحال کو بخوبی سمجھتی ہیں! چاہے وہ جمع کا چیلنج ہو یا تفریق کے انگلیوں والے کھیل، وہ اسے رنگ برنگی جلیبیوں، اڑتے ہندسوں اور کارٹون ڈوڈلز کے ذریعے آسان بنا دیتی ہیں!",
    aboutBadgesTitle: "🎖️ ابیہا کے ریاضی کے تمغے",
    aboutAmmiStatementTitle: "امی کا سرکاری بیان:",
    aboutAmmiStatement: "\"ابیہا نے ۳ سال کی عمر میں کچن سے آم گننا شروع کر دیے تھے۔ ۱۰ سال کی عمر تک وہ پڑوس کے جڑواں بچوں کو لیکچرز دے رہی تھیں کہ لڑے بغیر ۳ مٹھائیاں کیسے تقسیم کریں۔ اب وہ باقاعدہ پڑھاتی ہیں!\"",
    aboutKarachiTitle: "فخر سے کراچی، پاکستان سے وابستہ",
    aboutKarachiSub: "ریاضی کے بلیک بورڈز پر برصغیر کے روایتی کلاسروم کا مزاح، گرمجوشی، اور چٹخارے دار سموسوں کی خوشبو لاتے ہوئے!",
    aboutBadges: [
      "کراچی کے کلاس ششم کے امتحانات میں سب سے زیادہ نمبرز",
      "سیکنڈ کے سوویں حصے میں زبانی جمع کرنے کی خود ساختہ چیمپئن",
      "۴۰ سے زیادہ بچے جو خوشی خوشی ریاضی کے رنگ برنگے کریون سے کھیلتے ہیں",
      "جادوئی نو کے ضرب کے انگلیوں والے خفیہ کوڈ کی ماہر",
      "۹۹ ضرب ۰ کا حساب لگاتے ہوئے گرما گرم سموسے کھا سکتی ہیں"
    ],

    curriculumSub: "📊 تفریحی ریاضی اکیڈمی",
    curriculumTitle: "ننھے دماغ یہاں کیا سیکھتے ہیں",
    curriculumDesc: "۶ سے ۸ سال کے پیارے بچوں کے لیے خصوصی نصاب۔ مس ابیہا کے خفیہ ہیکس جاننے کے لیے کسی بھی کارڈ پر ٹیپ کریں!",
    blackboardTitle: "📓 بلیک بورڈ: مس ابیہا کا لائحہ عمل",
    cheatHackTitle: "💡 ریاضی کا خفیہ ہیک:",
    funFactTitle: "دلچسپ حقیقت: ",

    jokeSub: "🎒 مس ابیہا کے کلاس رولز",
    jokeTitle: "کلاس روم کا پرمزاح بورڈ",
    jokeDesc: "مس ابیہا کی کراچی اکیڈمی کے بلیک بورڈ سے لیے گئے دلچسپ اقوال! یہاں کوئی بورنگ گرامر یا ڈسپلن نہیں—صرف ریاضی اور قہقہے ہیں!",
    jokeReactHint: "ردعمل ظاہر کرنے کے لیے کلک کریں",
    soundboardTitle: "🚨 انٹرایکٹو کلاس روم ساؤنڈ بورڈ",
    soundboardDesc: "مس ابیہا کے پرمزاح کمنٹس سننے کے لیے نیچے دیے گئے کسی بھی بٹن پر کلک کریں! یہ کراچی کے ہائی انرجی کلاسروم کا احساس دلائے گا!",

    gallerySub: "📸 پولرائیڈ فوٹو البم",
    galleryTitle: "مس ابیہا کی تصویری گیلری",
    galleryDesc: "حقیقی تصاویر! ہمارے تفریحی کلاسرومز، سفید بورڈز اور ریاضی کے خوشگوار سفر کی جھلکیاں دیکھیں!",
    galleryDoodleToggle: "پیارے کارٹون اور ڈوڈلز دکھائیں ✏️",
    galleryPhotoTaken: "تصویر مس ابیہا کے اسکول ٹیبلٹ سے لی گئی",
    galleryLikeBtn: "پسند کریں",
    galleryCloseBtn: "بند کریں",

    enrollSub: "آئیں ریاضی حل کریں!",
    enrollTitle: "ہمارے کراچی کلاس روم میں داخلہ لیں!",
    enrollDesc: "اتوار صبح کی کلاسز کے لیے رجسٹریشن شروع ہے۔ اپنے بچوں کا ریاضی کا خوف ہنسی، سموسوں اور تفريحی گنتی سے ہمیشہ کے لیے مٹا دیں!",
    enrollBadgeKarachi: "کراچی، پاکستان (زوم پر آن لائن)",
    enrollBadgeSamosas: "بغیر چارجز ورچوئل سموسے بھی ملیں گے! 🥟",
    enrollBadgeDetail1: "متبادل اتوار صبح ۱۰:۰۰ بجے (پاکستانی وقت)",
    enrollBadgeDetail2: "★ سست ریاضی دماغ والے بچوں کے لیے خاص طور پر تجویز کردہ۔",
    enrollBadgeDetail3: "متبادل اتوار صبح ۱۰:۰۰ بجے (پاکستانی وقت)",
    enrollFooterNotice: "★ سست ریاضی دماغ والے بچوں کے لیے خاص طور پر تجویز کردہ۔",
    enrollFormHeader: "اپنے ننھے بچے کا داخلہ کریں 👶",
    enrollParentLab: "والدین کا مکمل نام (یا امی/ابا)",
    enrollParentPlac: "مثلاً مظہر حسین",
    enrollAgeLab: "بچے کی عمر",
    enrollAge6: "۶ سال کا بچہ",
    enrollAge7: "۷ سال کا بچہ",
    enrollAge8: "۸ سال کا بچہ",
    enrollHobbyLab: "بچے کا پسندیدہ مشغلہ",
    enrollHobbySweets: "چوری چھپے جلیبی کھانا 🥨",
    enrollHobbyCrying: "ریاضی میں رونا 😭",
    enrollHobbyCounting: "پاکٹ منی گننا 💸",
    enrollHobbyGhosts: "ریاضی کے بھوت بھگانا 👻",
    enrollSubmitBtn: "بچے کی رجسٹریشن کی درخواست کریں 🎒",
    enrollSuccessTitle: "داخلہ کامیابی سے ہو گیا! 🎉",
    enrollSuccessPara: "واہ، جناب {parent}! اپنے {age} سالہ بچے سے کہیں کہ اپنی پنسل تیز کر لے، ریاضی کا رجسٹر ڈھونڈے اور {hobby} کرنا بند کرے، کیونکہ کلاس کی تیاریاں دھوم دھام سے شروع ہو چکی ہیں!",
    enrollSuccessBtn: "ایک اور بچے کا داخلہ کریں",

    footerDesc: "اس پرمزاح ویب سائٹ کی تیاری کے دوران کسی کتاب کو نقصان نہیں پہنچا۔ یاد رکھیں: ۲ + ۲ = ۴ (یا ۵، اگر مس ابیہا کو اضافی سموسے ملیں)۔",
    footerCopyright: "© {year} مس ابیہا ریاضی۔ کلاسروم کی چٹخارے دار جلیبیوں اور خالص محبت سے تیار کردہ۔"
  }
};

export const getLocalizedTopics = (lang: 'en' | 'ur'): MathTopic[] => {
  if (lang === 'ur') {
    return [
      {
        id: 'addition',
        emoji: '🍎',
        title: 'زبردست جمع کا کھیل',
        description: 'چیزوں کو ایک ساتھ رکھنا! جیسے مس ابیہا کی پلیٹ میں ۲ لذیذ سموسے رکھنا اور ۳ مزید شامل کرنا۔ سبحان اللہ، لذیذ ریاضی کا جادو!',
        difficulty: 'انتہائی آسان 🥧',
        trick: 'ہمیشہ بڑے عدد کو اپنے دماغ میں بٹھائیں اور چھوٹے عدد کو انگلیوں پر گننا شروع کریں!',
        funFact: 'جمع کا نشان (+) ۵۰۰ سال سے زیادہ پرانا ہے، اسے ان لوگوں نے ایجاد کیا جو بار بار "اور" لکھ کر تھک گئے تھے!'
      },
      {
        id: 'subtraction',
        emoji: '👾',
        title: 'شریر تفریق کا فارمولا',
        description: 'چیزوں کو دور لے جانا۔ آپ کے پاس ۵ رسیلے آم ہیں۔ ایک شرارتی بندر ۲ آم چرا کے بھاگ جاتا ہے۔ ملک شیک کے لیے اب کتنے بچے؟',
        difficulty: 'تھوڑا سا شرارتی 🐒',
        trick: 'ہمیشہ الٹی گنتی گنیں! یا اپنے پالتو بندر کو آم چوری کرنے سے روکیں! "ہڑپ، ہڑپ، ختم!"',
        funFact: 'سبٹریکٹ لاطینی لفظ "subtractus" سے نکلا ہے، جس کا مطلب ہے نیچے سے کھینچنا۔ جیسے دوست کے نیچے سے کرسی کھینچنا (کلاس میں کوشش نہ کریں)۔'
      },
      {
        id: 'multiplication',
        emoji: '🚀',
        title: 'ضرب کا زبردست جنون',
        description: 'جمع کرنے کی انتہائی تیز رفتار! اگر ۳ بچوں کے پاس ۲، ۲ آنکھیں ہیں، تو کتنی شریر آنکھیں بلیک بورڈ کو گھور رہی ہیں؟',
        difficulty: 'دماغ کی گدگدی 🧠',
        trick: '۵ کا پہاڑا پڑھنا صرف انگلیوں کو تیز تیز گننا ہے! ۵، ۱۰، ۱۵، ۲۰... جادو ختم!',
        funFact: 'ضرب کے پہاڑے آپ کے دماغ کے لیے شارٹ کٹ ہیں۔ ایک بار جب آپ ان کو حفظ کر لیں، تو آپ خود الیکٹرانک کیلکولیٹر بن جائیں گے!'
      },
      {
        id: 'even_odd',
        emoji: '👯',
        title: 'طاق اور جفت کی لڑائی',
        description: 'جفت (Even) اعداد بہترین دوست ہیں جن کے پاس ہمیشہ جوڑے ہوتے ہیں۔ طاق (Odd) اعداد اکیلے غصے والے باغی ہیں جو لڑتے ہیں کیونکہ ان کا کوئی دوست نہیں ہوتا!',
        difficulty: 'دوستانہ اور آسان مقابلہ 🎪',
        trick: 'اگر آپ مٹھائیاں ۲ بچوں میں برابر برابر تقسیم کر سکتے ہیں اور کوئی جھگڑا نہ ہو، تو سمجھیں وہ جفت (EVEN) عدد ہے!',
        funFact: 'کائنات کا ہر جفت عدد 0، 2، 4، 6، یا 8 پر ختم ہوتا ہے۔ وہ سب سے شریف اور با اخلاق اعداد ہوتے ہیں۔'
      },
      {
        id: 'cool_tricks',
        emoji: '🪄',
        title: 'مس ابیہا کی سپر جادوئی ٹرکس',
        description: 'خاندان کی دعوتوں میں کزن اور چچا چچی کو حیران و پریشان کر کے خاموش کرنے کے بہترین جادوئی طریقے!',
        difficulty: 'عظیم ریاضی کے جادوگر 🧙‍♀️',
        trick: 'معجزاتی نو کا پہاڑا: دونوں ہاتھ سامنے کھولیں۔ ۹ ضرب ۴ کرنے کے لیے، چوتھی انگلی موڑ دیں۔ بائیں طرف ۳ اور دائیں طرف ۶ انگلیاں۔ ۳۶! تاشا!',
        funFact: 'کسی بھی غریب عدد کو جب 0 سے ضرب دی جاتی ہے، تو وہ فوری طور پر گداز ڈونٹ (0) بن جاتا ہے۔ صفر کو اپنی محنت چوری نہ کرنے دیں!'
      }
    ];
  }
  return [
    {
      id: 'addition',
      emoji: '🍎',
      title: 'Super-Duper Addition',
      description: 'Putting things together! Like putting 2 samosas on Miss Abeeha’s plate and adding 3 more. Delicious mathematics!',
      difficulty: 'Easy as pie 🥧',
      trick: 'Always start counting with the bigger number in your brain and the smaller number on your fingers!',
      funFact: 'The plus sign (+) was invented over 500 years ago by people who got tired of writing "and"!'
    },
    {
      id: 'subtraction',
      emoji: '👾',
      title: 'Tricky-Wicky Subtraction',
      description: 'Taking things away. You have 5 juicy mangoes. A naughty monkey steals 2. How many left to make milkshake?',
      difficulty: 'Slightly cheeky 🐒',
      trick: 'Count backwards! Or imagine eating them. "Chomp, chomp, gone!"',
      funFact: 'Subtract comes from Latin "subtractus", meaning to pull away from under. Like pulling a chair from under a friend (not recommended in maths class!).'
    },
    {
      id: 'multiplication',
      emoji: '🚀',
      title: 'Multiplication Madness',
      description: 'Addition on super speed! If 3 children have 2 eyeballs each, how many eyeballs are staring at the blackboard?',
      difficulty: 'Brain-tickler 🧠',
      trick: 'Multiplying by 5 is just counting your fingers! 5, 10, 15, 20... Boom!',
      funFact: 'Multiplication tables are like cheat codes for your brain. Once you master them, you become a human calculator!'
    },
    {
      id: 'even_odd',
      emoji: '👯',
      title: 'Even & Odd Party',
      description: 'Even numbers are best friends who always have pairs. Odd numbers are lonely rebels who have nobody to play with!',
      difficulty: 'Friendly & Fun Match 🎪',
      trick: 'If you can split a packet of sweets between 2 kids with ZERO fights, it is an EVEN number!',
      funFact: 'Every even number ends in 0, 2, 4, 6, or 8. They are the neatest numbers in the universe.'
    },
    {
      id: 'cool_tricks',
      emoji: '🪄',
      title: 'Miss Abeeha’s Special Tricks',
      description: 'Secrets to impress your cousins, grandparents, and school teachers at Sunday family dinners.',
      difficulty: 'Magnum Magic Wizard 🧙‍♀️',
      trick: 'The Magic 9 Table: Put both hands in front of you. To multiply 9 x 4, fold down your 4th finger. You have 3 fingers on the left, and 6 on the right. 36! Ta-da!',
      funFact: 'Any number multiplied by 0 immediately turns into a donut (0). Don’t let 0 eat your hard work!'
    }
  ];
};

export const getLocalizedQuotes = (lang: 'en' | 'ur'): ClassroomQuote[] => {
  if (lang === 'ur') {
    return [
      {
        id: 'quote1',
        quote: "ریاضی کی کلاس میں رونا بالکل منع ہے، صرف گنتی ہوگی!",
        context: "ایک ننھے بچے کو سمجھایا گیا جو ۷۹ کے بعد گنتی بھولنے پر رونے لگا تھا۔",
        reaction: "📈 مس ابیہا کے سخت شاہی حکم کے مطابق ریاضی کے دوران آنسو بہانا قانوناً سنگین جرم ہے!"
      },
      {
        id: 'quote2',
        quote: "غلط جوابات دینے کی ۱۰۰٪ اجازت ہے، لیکن سست دماغوں کی ہرگز نہیں!",
        context: "مس ابیہا کا کلاس روم میں سنہری اصول۔",
        reaction: "🔥 غلط جواب کا مطلب ہے کہ آپ کا شاندار دماغ ابھی دوڑ رہا ہے؛ کچھ نہ بولنے کا مطلب ہے کہ دماغ کارٹون دیکھ رہا ہے!"
      },
      {
        id: 'quote3',
        quote: "یاد رکھو، ۲ + ۲ ہمیشہ چپکے سے تم پر نظر رکھے ہوئے ہے!",
        context: "پڑوسی کی کاپی سے جواب نقل کرنے کی کوشش کرنے والے معصوم بچوں کو سرگوشی۔",
        reaction: "👀 ہندسوں کے فرشتے ہر جگہ موجود ہیں۔ وہ تمہارے شریر مقاصد سے بخوبی واقف ہیں۔"
      },
      {
        id: 'quote4',
        quote: "اگر تم اپنی پاکٹ منی خود نہیں گنو گے، تو تمہارا بڑا بھائی غائب کر دے گا!",
        context: "کراچی کے بچوں کے لیے بقا کے عملی اور ضروری مالیاتی گر۔",
        reaction: "💸 یہ صرف کوئز حل کرنا نہیں ہے؛ یہ پاکٹ منی بچانے کے لیے بنیادی اور اہم لائف پروٹیکشن ہے!"
      },
      {
        id: 'quote5',
        quote: "ریاضی گرم جلیبیوں سے بھی زیادہ میٹھی ہے، لیکن صرف تب ہی جب چبا کر کھائیں!",
        context: "عبارتی سوال پڑھتے ہوئے الجھے ہوئے طالبعلم کی حوصلہ افزائی۔",
        reaction: "🥨 ہندسوں کو غور سے چبائیں۔ صحیح جوابات کا لذیذ اور میٹھا شیرہ چکھیں!"
      }
    ];
  }
  return [
    {
      id: 'quote1',
      quote: "No crying in maths class, only counting!",
      context: "Said to a kid who cried because they forgot what comes after 79.",
      reaction: "📈 Math-induced tears are strictly prohibited by order of Miss Abeeha!"
    },
    {
      id: 'quote2',
      quote: "Wrong answers are 100% allowed, but lazy brains are not!",
      context: "Her gold standard classroom philosophy.",
      reaction: "🔥 An incorrect guess means your brain is running a marathon; doing nothing means your brain is watching cartoons."
    },
    {
      id: 'quote3',
      quote: "2 + 2 is always watching you.",
      context: "Whispered to students attempting to copy answers from their neighbors.",
      reaction: "👀 The Math Spirits are omnipresent. They know your secrets."
    },
    {
      id: 'quote4',
      quote: "If you do not count your pocket money, your older brother will take it!",
      context: "Practical survival maths for kids in Karachi.",
      reaction: "💸 This is not just mathematics; this is raw, critical lifestyle protection!"
    },
    {
      id: 'quote5',
      quote: "Maths is sweeter than hot Jalebis, but only if you chew carefully!",
      context: "Encouraging a student reading a tricky word problem.",
      reaction: "🥨 Chew the numbers. Feel the sweet syrup of correct answers!"
    }
  ];
};

export const getLocalizedPhotos = (lang: 'en' | 'ur'): GalleryPhoto[] => {
  if (lang === 'ur') {
    return [
      {
        id: 'photo1',
        title: 'مساواتیں سمجھاتی ہوئی مس ابیہا',
        description: 'بچوں کو سکھاتے ہوئے کہ "X" کا مطلب کیا ہے اور یہ ہمیشہ چوری چھپے سموسے کے پیچھے کیوں چھپا ہوتا ہے۔',
        src: ayeshaTeachingAvatar,
        style: 'rotate-2 md:-rotate-1'
      },
      {
        id: 'photo2',
        title: 'خوابوں کا رنگین کلاس روم',
        description: 'جہاں ہر بچے کے پاس گلابی کاپیاں، خوشبودار رنگین چاک اور گنتی سکھانے کے لیے گرما گرم میٹھی چیزیں ہوں۔',
        src: ayeshaMathsClassroom,
        style: '-rotate-3 md:rotate-2 hover:scale-105 transition-transform'
      },
      {
        id: 'photo3',
        title: 'سموسہ ریاضی کی چمکار',
        description: 'گنتے ہوئے رونے والے سست بچوں اور ۱۰/۱۰ نمبر لا کر فخر سے مسکرانے والے بچوں کی اصل تصویری شکل۔',
        src: ayeshaSamosaMath,
        style: 'rotate-1 md:-rotate-2'
      }
    ];
  }
  return [
    {
      id: 'photo1',
      title: 'Miss Abeeha Proposing Equations',
      description: 'Teaching kids why "X" represents the blank mystery box. Hint: "X" is usually hiding behind a samosa!',
      src: ayeshaTeachingAvatar,
      style: 'rotate-2 md:-rotate-1'
    },
    {
      id: 'photo2',
      title: 'The Dream Maths Classroom',
      description: 'Where every child has pink notebooks, colorful chalks, and a personal plate of sweet snacks for counting.',
      src: ayeshaMathsClassroom,
      style: '-rotate-3 md:rotate-2 hover:scale-105 transition-transform'
    },
    {
      id: 'photo3',
      title: 'Samosa Maths & Tears',
      description: 'A diagram of students crying over counting snacks vs students happily holding their 10/10 math tests.',
      src: ayeshaSamosaMath,
      style: 'rotate-1 md:-rotate-2'
    }
  ];
};

export const customReactionsTranslation: Record<'en' | 'ur', Array<{ label: string; feedback: string }>> = {
  en: [
    { label: "Give Jalebi 🥨", feedback: "Sweet! Miss Abeeha allows you to skip 1 multiplication problem!" },
    { label: "Ammi's Stare 😠", feedback: "Oh no! Ammi is reaching for the flying slipper (chappal)! Answer quickly!" },
    { label: "Brother Threat 💸", feedback: "Your pocket money is secure. For now. Count your coins!" },
    { label: "Maths Wizard 🪄", feedback: "Confetti explosions! You can now calculate 2+2=5 if Miss Abeeha is not looking!" }
  ],
  ur: [
    { label: "جلیبی دیں 🥨", feedback: "سبحان اللہ! مس ابیہا آپ کو ضرب کا ایک پورا سوال چھوڑنے کا پروانہ دیتی ہیں!" },
    { label: "امی کا ڈراؤنا گھورنا 😠", feedback: "اوہ نہیں! امی ہاتھ میں ہوائی چپل تول رہی ہیں! جلدی سے جواب دیں ورنہ شامت آئے گی!" },
    { label: "بھائی کا خطرہ 💸", feedback: "آپ کی پاکٹ منی فی الحال محفوظ اور تالے میں بند ہے۔ گنتی جاری رکھیں!" },
    { label: "ریاضی کے جادوگر 🪄", feedback: "رنگین پٹاخوں کے دھماکے! اگر مس ابیہا کا منہ دوسری طرف ہو تو آپ ۲ + ۲ = ۵ بھی لکھ سکتے ہیں!" }
  ]
};

export interface QuizQuestionType {
  type: string;
  question: string;
  options: string[];
  correct: string;
  hint: string;
  rewardText: string;
  punText: string;
}

export const getLocalizedQuiz = (lang: 'en' | 'ur'): QuizQuestionType[] => {
  if (lang === 'ur') {
    return [
      {
        type: 'samosa',
        question: "اگر مس ابیہا آپ کو ۳ چٹخارے دار سموسے دیتی ہیں اور امی چوری چھپے ۴ اور دے دیتی ہیں، تو آپ بستر کے نیچے کتنے سموسے چھپا سکتے ہیں؟",
        options: ["۱ سموسہ", "۷ سموسے", "بہت زیادہ چورے کچرے!", "۱۰ سموسے"],
        correct: "۷ سموسے",
        hint: "۴ اپنے شاندار دماغ میں رکھیں اور دوسری ۳ انگلیوں پر گنیں: ۵، ۶، ۷!",
        rewardText: "بالکل درست! ۷ سموسے تو ایک باقاعدہ بادشاہوں کی ضیافت ہے! آپ کا ننھا دماغ سونے کی مانند چمک رہا ہے!",
        punText: "اوہ ہو! کیا کوئی پڑوس کی کالی بلی آپ کے سموسے اچک لے گئی؟ آپ کا بڑا بھائی بڑا مشکوک مسکرا رہا ہے!"
      },
      {
        type: 'odd_even',
        question: "ان میں سے کون سا طاق (ODD) عدد ہے جو اگر ۲ نٹکھٹ بچوں کے درمیان منقسم کیا جائے تو کھینچا تانی اور شدید جنگ کا باعث بنے گا؟",
        options: ["۲", "۴", "۹", "۱۰"],
        correct: "۹",
        hint: "۹ کینڈیز کے جوڑے بنائیں۔ ایک بیچاری اکیلی کینڈی کونے میں بیٹھ کر رو رہی ہوگی!",
        rewardText: "جی ہاں! ۹ بالکل طاق عدد ہے! ایک اکیلا نٹکھٹ دانہ بغیر کسی جوڑی دار کے اداس رہے گا۔ شاندار صلاحیت!",
        punText: "او ہو! اس کو تو بغیر ایک بال بھی کھینچے بالکل برابر تقسیم کیا جا سکتا ہے۔ دوبارہ کوشش فرمائیں!"
      },
      {
        type: 'joke',
        question: "اگر آپ کے پاس ۱۰ چاکلیٹس ہوں اور آپ کا لنگوٹیا یار صرف ۳ مانگے، تو آپ کے معصوم ہاتھوں میں کتنی چاکلیٹس بچیں گی؟",
        options: ["۷", "۱۰، کیونکہ میں نے ۱ سیکنڈ میں ساری ہڑپ کر لیں", "۰، میں نے سب غریبوں میں بانٹ دیں", "۳"],
        correct: "۱۰، کیونکہ میں نے ۱ سیکنڈ میں ساری ہڑپ کر لیں",
        hint: "اپنے اندر کے سچے، شدید بھوکے چاکلیٹ چور آفت زدہ معصوم بچے کی طرح سوچیں!",
        rewardText: "ہاہاہا، ۱۰۰٪ درست! مس ابیہا معصوم بھوکوں کی اس تیز رفتار چاکلیٹ بقا کی ریاضی کی بھرپور تائید کرتی ہیں!",
        punText: "کتابی حساب سے تو یہ ٹھیک ہے، لیکن چاکلیٹ تحفظ کی یہ بالکل غیر جنگی اور غیر حقیقی حکمت عملی ہے! دوبارہ آزمائیں!"
      },
      {
        type: 'samosa',
        question: "صفر کا جادو! اگر آپ کے پاس ۵ نہایت ہی رسیلی خستہ جلیبیاں ہوں اور انہیں ۰ سے ضرب دیا جائے، تو اب آپ کے پاس کیا بچا؟",
        options: ["۵ جلیبیاں", "۰ جلیبیاں (وہ ایک افسردہ گول ڈونٹ بن گئیں!)", "کروڑوں جلیبیاں!", "۵۰ جلیبیاں"],
        correct: "۰ جلیبیاں (وہ ایک افسردہ گول ڈونٹ بن گئیں!)",
        hint: "۰ ایک چست جادوگر ہے جو ہر قیمتی مٹھائی کو فوری طور پر خالی ڈونٹ میں غائب کر دیتا ہے!",
        rewardText: "کمال کر دیا! صفر سے ضرب کھاتی ہی ہر تگڑی چیز گوں ہو کر پٹاخے کی طرح اڑ جاتی ہے اور خالی ڈونٹ بن جاتی ہے۔ بہترین!",
        punText: "اوہ نہیں! صفر کے قانون کو پھر سے نظر ثانی کریں۔ صفر مٹھائیوں اور جلیبیوں کے لیے انتہائی تباہ کن ہے!"
      }
    ];
  }
  return [
    {
      type: 'samosa',
      question: "If Miss Abeeha gives you 3 samosas and Ammi secretly gives you 4 more, how many samosas can you hide under your bed?",
      options: ["1 Samosa", "7 Samosas", "Too many crumbs!", "10 Samosas"],
      correct: "7 Samosas",
      hint: "Put 4 in your brain and count 3 fingers: 5, 6, 7!",
      rewardText: "CORRECT! 7 samosas is a professional feast! Your brain is glowing like molten gold!",
      punText: "Oh no! Did a sneaky cat eat some of your samosas? Your brother is smiling suspiciously!"
    },
    {
      type: 'odd_even',
      question: "Which of these numbers is an ODD number that will cause a fight if shared between 2 kids?",
      options: ["2", "4", "9", "10"],
      correct: "9",
      hint: "Try to pair 9 candies. One candy will be left all alone crying!",
      rewardText: "YES! 9 is odd! One lonely rebel left without a buddy. Outstanding counting skills!",
      punText: "Whoops! That can actually be divided perfectly without any pulling of hair. Try another one!"
    },
    {
      type: 'joke',
      question: "If you have 10 chocolate candies and your friend asks you for 3, how many chocolate candies do you have left?",
      options: ["7", "10, because I ate them all in 1 second", "0, I gave them all away", "3"],
      correct: "10, because I ate them all in 1 second",
      hint: "Think like a real hungry 6-year-old chocolate emergency!",
      rewardText: "Hahaha, 100% Correct! Miss Abeeha approves of this speedy survival mathematics!",
      punText: "That is historically correct maths, but highly unrealistic chocolate sharing strategy! Try again!"
    },
    {
      type: 'samosa',
      question: "Multiply by zero! If you have 5 delicious sweet Jalebis and multiply them by 0, what do you have now?",
      options: ["5 Jalebis", "0 Jalebis (They turned into a donut!)", "Millions!", "50 Jalebis"],
      correct: "0 Jalebis (They turned into a donut!)",
      hint: "0 is a wizard that turns everything into a void donut!",
      rewardText: "BINGO! Anything times zero immediately goes POP and becomes a sad donut. Lesson learned!",
      punText: "Oh no! Double check the zero rule. Zero is dangerous for desserts!"
    }
  ];
};
