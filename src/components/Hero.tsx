import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Gift, Sparkles } from 'lucide-react';

interface HeroProps {
  name: string;
}

export default function Hero({ name }: HeroProps) {
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    // Generate floating hearts
    const generatedHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setHearts(generatedHearts);
  }, []);

  const scrollToContent = () => {
    const element = document.getElementById('envelope-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-50 to-rose-100" />

      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-rose-300 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-300 rounded-full blur-3xl"
        />
      </div>

      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute"
            style={{ left: `${heart.x}%`, bottom: '-50px' }}
            animate={{
              y: [0, -window.innerHeight - 100],
              x: [0, Math.sin(heart.id) * 50, 0],
              opacity: [0, 0.6, 0.6, 0],
              scale: [0.5, 1, 1, 0.5],
            }}
            transition={{
              duration: 10 + heart.delay * 2,
              repeat: Infinity,
              delay: heart.delay,
              ease: 'linear',
            }}
          >
            <Heart 
              className="text-rose-300" 
              fill="currentColor"
              size={15 + (heart.id % 3) * 10}
            />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Sparkle decorations */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="absolute -top-8 left-1/4"
        >
          <Sparkles className="w-8 h-8 text-rose-300" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring' }}
          className="absolute top-1/4 right-1/4"
        >
          <Sparkles className="w-6 h-6 text-pink-300" />
        </motion.div>

        {/* Gift icon */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-rose-400 to-pink-400 shadow-lg shadow-rose-200">
            <Gift className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        {/* Birthday message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p className="text-rose-400 text-lg md:text-xl mb-4 font-display tracking-wide">
            Selamat Ulang Tahun Bya ku sayang
          </p>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
          className="font-script text-6xl md:text-8xl lg:text-9xl text-rose-600 mb-6 drop-shadow-sm"
        >
          {name}
        </motion.h1>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-rose-300" />
          <Heart className="w-5 h-5 text-rose-400" fill="currentColor" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-rose-300" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-rose-500 text-lg md:text-xl max-w-lg mx-auto mb-12 font-display italic"
        >
          &ldquo;Semoga harimu seindah senyummu dan setulus cintaku padamu&rdquo;
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToContent}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 transition-all duration-300"
        >
          <span className="font-medium text-lg">Buka Kejutanku</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" />
          </motion.div>
          
          {/* Button glow */}
          <motion.div
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-rose-400 rounded-full blur-xl -z-10"
          />
        </motion.button>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-rose-300"
          >
            <span className="text-sm">Scroll ke bawah</span>
            <div className="w-px h-8 bg-gradient-to-b from-rose-300 to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute top-8 left-8"
      >
        <Heart className="w-6 h-6 text-rose-200" fill="currentColor" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute top-8 right-8"
      >
        <Heart className="w-6 h-6 text-rose-200" fill="currentColor" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
        className="absolute bottom-8 left-8"
      >
        <Heart className="w-6 h-6 text-rose-200" fill="currentColor" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 right-8"
      >
        <Heart className="w-6 h-6 text-rose-200" fill="currentColor" />
      </motion.div>
    </section>
  );
}
