import { motion } from 'motion/react';

const SYMBOLS = [
  { char: '+', size: 'text-2xl md:text-4xl', color: 'text-pink-300/40', top: '10%', left: '5%', delay: 0, duration: 12 },
  { char: '−', size: 'text-3xl md:text-5xl', color: 'text-pink-400/30', top: '25%', left: '85%', delay: 2, duration: 15 },
  { char: '×', size: 'text-2xl md:text-4xl', color: 'text-pink-300/50', top: '75%', left: '15%', delay: 4, duration: 10 },
  { char: '÷', size: 'text-4xl md:text-6xl', color: 'text-rose-300/40', top: '60%', left: '80%', delay: 1, duration: 18 },
  { char: '123', size: 'text-xl md:text-2xl font-mono font-bold', color: 'text-pink-400/40', top: '45%', left: '8%', delay: 3, duration: 14 },
  { char: '=', size: 'text-4xl md:text-5xl', color: 'text-pink-200/50', top: '85%', left: '45%', delay: 5, duration: 16 },
  { char: '?', size: 'text-3xl md:text-4xl font-display font-black', color: 'text-pink-300/40', top: '20%', left: '50%', delay: 2.5, duration: 11 },
  { char: '%', size: 'text-2xl md:text-3xl', color: 'text-rose-400/30', top: '90%', left: '90%', delay: 3.5, duration: 13 },
  { char: '7', size: 'text-3xl md:text-4xl font-display font-medium', color: 'text-pink-300/40', top: '5%', left: '75%', delay: 4.5, duration: 9 },
  { char: '♾️', size: 'text-2xl md:text-3xl', color: 'text-pink-300/30', top: '40%', left: '92%', delay: 1.5, duration: 17 }
];

export default function FloatingSymbols() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {SYMBOLS.map((symbol, i) => (
        <motion.div
          key={i}
          className={`absolute select-none font-display font-bold ${symbol.size} ${symbol.color}`}
          initial={{ y: 0, x: 0, rotate: 0 }}
          animate={{
            y: [0, -40, 0, 40, 0],
            x: [0, 20, 0, -20, 0],
            rotate: [0, 15, -15, 30, 0]
          }}
          transition={{
            duration: symbol.duration,
            repeat: Infinity,
            delay: symbol.delay,
            ease: "easeInOut"
          }}
          style={{
            top: symbol.top,
            left: symbol.left,
          }}
        >
          {symbol.char}
        </motion.div>
      ))}
    </div>
  );
}
