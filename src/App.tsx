import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import './App.css';

// Components
import Hero from './components/Hero';
import InteractiveEnvelope from './components/InteractiveEnvelope';
import FlowerGrowth from './components/FlowerGrowth';
import CountdownTimer from './components/CountdownTimer';
import Footer from './components/Footer';

// Loading Screen Component
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-rose-100"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            <Heart 
              className="text-rose-300" 
              fill="currentColor"
              size={20 + (i % 4) * 10}
            />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        {/* Pulsing heart */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="mb-8"
        >
          <Heart className="w-20 h-20 text-rose-500 mx-auto" fill="currentColor" />
        </motion.div>

        {/* Loading text */}
        <p className="font-script text-2xl text-rose-600 mb-6">
          Memuat Kejutan...
        </p>

        {/* Progress bar */}
        <div className="w-64 h-2 bg-rose-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-rose-400 to-pink-400 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage */}
        <p className="mt-4 text-rose-400 text-sm">
          {progress}%
        </p>
      </motion.div>
    </motion.div>
  );
}

// Main App Component
function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Configuration - You can customize these values
  const config = {
    // Recipient's name (the birthday person)
    recipientName: 'Sayangku',
    
    // Your name (the sender)
    senderName: 'Cintamu',
    
    // The date you started your relationship (YYYY-MM-DD format)
    relationshipStartDate: '2023-01-01',
    
    // The love letter content
    letterContent: `Setiap hari bersamamu adalah anugerah yang tak ternilai. Senyummu adalah cahaya yang menerangi hariku, dan tawamu adalah musik indah yang selalu ingin kudengar.

Sejak pertama kali kita bertemu, duniamu berubah menjadi lebih berwarna. Kamu mengajarkanku arti sebenarnya dari cinta yang tulus dan kebahagiaan yang sederhana.

Di hari spesialmu ini, aku ingin kamu tahu betapa berharganya dirimu bagiku. Kamu adalah impian yang menjadi kenyataan, doa yang terkabul, dan alasan aku tersenyum setiap hari.

Semoga di usiamu yang baru, semua impianmu semakin dekat untuk diraih. Semoga kesehatan, kebahagiaan, dan cinta selalu menyertaimu. Dan semoga kita bisa terus bersama, menulis bab demi bab kisah cinta kita.

Terima kasih telah menjadi bagian terindah dalam hidupku. Aku mencintaimu lebih dari kata-kata bisa ungkapkan, lebih dari yang bisa kubayangkan, dan lebih dari yang kumau.`,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-50">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <Hero name={config.recipientName} />

            {/* Envelope Section */}
            <section id="envelope-section" className="py-8">
              <InteractiveEnvelope 
                letterContent={config.letterContent}
                recipientName={config.recipientName}
                senderName={config.senderName}
              />
            </section>

            {/* Flower Growth Section */}
            <FlowerGrowth />

            {/* Countdown Timer Section */}
            <CountdownTimer startDate={config.relationshipStartDate} />

            {/* Footer */}
            <Footer senderName={config.senderName} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
