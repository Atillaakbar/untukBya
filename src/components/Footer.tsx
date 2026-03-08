import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FooterProps {
  senderName: string;
}

export default function Footer({ senderName }: FooterProps) {
  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-rose-100 to-rose-50/50" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 w-32 h-32 bg-rose-200 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute top-1/2 right-1/4 w-40 h-40 bg-pink-200 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Heart decoration */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring' }}
          className="mb-6"
        >
          <div className="inline-flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="w-12 h-12 text-rose-400" fill="currentColor" />
            </motion.div>
          </div>
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-script text-2xl md:text-3xl text-rose-600 mb-4"
        >
          Terima kasih telah menjadi bagian dari hidupku
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-rose-400 mb-8"
        >
          Aku mencintaimu hari ini, besok, dan selamanya
        </motion.p>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="border-t border-rose-200 pt-6"
        >
          <p className="text-rose-400 text-sm mb-2">Dibuat dengan</p>
          <div className="flex items-center justify-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-rose-500" fill="currentColor" />
            </motion.div>
            <span className="font-script text-xl text-rose-600">oleh {senderName}</span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
            >
              <Heart className="w-4 h-4 text-rose-500" fill="currentColor" />
            </motion.div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-rose-300 text-xs"
        >
          © {new Date().getFullYear()} — Hadiah Ulang Tahun Spesial
        </motion.p>
      </div>

      {/* Bottom hearts */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + i * 0.1 }}
            animate={{ y: [0, -5, 0] }}
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            <Heart 
              className="w-3 h-3 text-rose-200" 
              fill="currentColor"
            />
          </motion.div>
        ))}
      </div>
    </footer>
  );
}
