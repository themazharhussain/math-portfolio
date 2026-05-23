import { MathTopic, ClassroomQuote, GalleryPhoto } from './types';
import ayeshaTeachingAvatar from './assets/images/ayesha_teaching_avatar_1779507962235.png';
import ayeshaMathsClassroom from './assets/images/ayesha_maths_classroom_1779507986101.png';
import ayeshaSamosaMath from './assets/images/ayesha_samosa_math_1779508011804.png';

export const MATH_TOPICS: MathTopic[] = [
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

export const CLASSROOM_QUOTES: ClassroomQuote[] = [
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

export const GALLERY_PHOTOS: GalleryPhoto[] = [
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
