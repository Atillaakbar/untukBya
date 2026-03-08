import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';

interface InteractiveEnvelopeProps {
  letterContent: string;
  recipientName: string;
  senderName: string;
}

export default function InteractiveEnvelope({ 
  letterContent, 
  recipientName, 
  senderName 
}: InteractiveEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => {
        setShowLetter(true);
      }, 400);
    }
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowLetter(false);
    setTimeout(() => {
      setIsOpen(false);
    }, 300);
  };

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (letterRef.current && !letterRef.current.contains(e.target as Node) && showLetter) {
        handleClose(e as unknown as React.MouseEvent);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLetter]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[500px] py-12">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 left-10 w-32 h-32 bg-pink-200 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-rose-200 rounded-full blur-3xl"
        />
      </div>

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-script text-4xl md:text-5xl text-rose-600 mb-12 relative z-10"
      >
        Surat Cinta Untukmu
      </motion.h2>

      {/* Envelope Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="relative z-10"
      >
        {/* Click hint */}
        {!isOpen && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center text-rose-400 text-sm mb-4 font-medium"
          >
            Klik amplop untuk membuka
          </motion.p>
        )}

        {/* Envelope */}
        <motion.div
          onClick={handleOpen}
          className={`relative cursor-pointer transition-all duration-500 ${
            isOpen ? 'scale-110' : 'hover:scale-105'
          }`}
          whileHover={!isOpen ? { y: -5 } : {}}
        >
          {/* Envelope Body */}
          <div className="relative w-[280px] h-[180px] md:w-[320px] md:h-[200px]">
            {/* Back of envelope */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-200 rounded-lg shadow-xl" />
            
            {/* Inner envelope pattern */}
            <div className="absolute inset-2 bg-gradient-to-br from-rose-50 to-pink-100 rounded-md opacity-80" 
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, rgba(233,30,99,0.1) 0%, transparent 50%),
                                  radial-gradient(circle at 80% 50%, rgba(233,30,99,0.1) 0%, transparent 50%)`
              }}
            />

            {/* Letter peeking out (visible when opening) */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: -30, opacity: 1 }}
                  exit={{ y: 0, opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute bottom-4 left-4 right-4 h-[140px] bg-gradient-to-b from-white to-rose-50 rounded shadow-md"
                >
                  <div className="p-4 text-center">
                    <Heart className="w-6 h-6 text-rose-400 mx-auto mb-2" fill="currentColor" />
                    <p className="font-script text-rose-600 text-lg">Untuk {recipientName}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Envelope Flap */}
            <motion.div
              animate={{ 
                rotateX: isOpen ? 180 : 0,
              }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: 'top', transformStyle: 'preserve-3d' }}
              className="absolute top-0 left-0 right-0 h-[100px] md:h-[110px] z-20"
            >
              <div 
                className="w-full h-full"
                style={{
                  background: 'linear-gradient(135deg, #f8bbd9 0%, #f48fb1 50%, #f06292 100%)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  boxShadow: isOpen ? 'none' : '0 4px 15px rgba(233,30,99,0.2)'
                }}
              >
                {/* Heart seal on flap */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Heart 
                      className="w-8 h-8 text-white drop-shadow-md" 
                      fill="white"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Bottom flaps */}
            <div 
              className="absolute bottom-0 left-0 w-1/2 h-[90px] bg-gradient-to-tr from-rose-200 to-pink-300"
              style={{ clipPath: 'polygon(0 100%, 100% 0, 0 0)' }}
            />
            <div 
              className="absolute bottom-0 right-0 w-1/2 h-[90px] bg-gradient-to-tl from-rose-200 to-pink-300"
              style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 0)' }}
            />
            <div 
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50px] bg-gradient-to-t from-rose-300 to-pink-200"
              style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}
            />
          </div>

          {/* Glow effect when closed */}
          {!isOpen && (
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-rose-400 rounded-lg blur-xl -z-10"
            />
          )}
        </motion.div>
      </motion.div>

      {/* Full Letter Modal */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              ref={letterRef}
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-2xl w-full max-h-[80vh] overflow-auto"
            >
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-rose-100 hover:bg-rose-200 transition-colors"
              >
                <X className="w-5 h-5 text-rose-600" />
              </button>

              {/* Letter Paper */}
              <div className="letter-paper rounded-xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {/* Decorative corners */}
                <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-rose-200 rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-rose-200 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-rose-200 rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-rose-200 rounded-br-lg" />

                {/* Letter content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: 'spring' }}
                    >
                      <Heart className="w-10 h-10 text-rose-500 mx-auto mb-4" fill="currentColor" />
                    </motion.div>
                    <p className="font-script text-2xl text-rose-600">Sayangku {recipientName},</p>
                  </div>

                  {/* Body */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-4 text-gray-700 leading-relaxed text-lg"
                  >
                    {letterContent.split('\n\n').map((paragraph, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.15 }}
                        className="indent-8"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </motion.div>

                  {/* Closing */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-10 text-right"
                  >
                    <p className="font-script text-xl text-rose-600">Dengan seluruh cintaku,</p>
                    <p className="font-script text-2xl text-rose-700 mt-2">{senderName}</p>
                  </motion.div>

                  {/* Decorative hearts */}
                  <div className="flex justify-center gap-2 mt-8">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.5 + i * 0.1, type: 'spring' }}
                      >
                        <Heart 
                          className="w-4 h-4 text-rose-300" 
                          fill="currentColor"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                  <Heart className="w-64 h-64 text-rose-900" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
