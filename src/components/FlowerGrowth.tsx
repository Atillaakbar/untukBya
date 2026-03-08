import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

// SVG Flower Component
interface FlowerProps {
  color: string;
  centerColor: string;
  scale?: number;
  delay?: number;
}

const Flower = ({ color, centerColor, scale = 1, delay = 0 }: FlowerProps) => {
  return (
    <motion.svg
      width={80 * scale}
      height={120 * scale}
      viewBox="0 0 80 120"
      fill="none"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      {/* Stem */}
      <motion.path
        d="M40 120 Q40 80 40 50"
        stroke="#4a7c59"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
      />
      
      {/* Leaves */}
      <motion.ellipse
        cx="28"
        cy="85"
        rx="12"
        ry="6"
        fill="#5a8c69"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.8 }}
        style={{ transformOrigin: '40px 85px' }}
      />
      <motion.ellipse
        cx="52"
        cy="75"
        rx="12"
        ry="6"
        fill="#5a8c69"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 1 }}
        style={{ transformOrigin: '40px 75px' }}
      />

      {/* Flower petals */}
      <motion.g
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: delay + 1.2, type: "spring", stiffness: 200 }}
        style={{ transformOrigin: '40px 35px' }}
      >
        {/* Petal 1 - Top */}
        <ellipse cx="40" cy="18" rx="10" ry="18" fill={color} />
        {/* Petal 2 - Top Right */}
        <ellipse cx="58" cy="28" rx="10" ry="18" fill={color} transform="rotate(45 58 28)" />
        {/* Petal 3 - Bottom Right */}
        <ellipse cx="58" cy="48" rx="10" ry="18" fill={color} transform="rotate(90 58 48)" />
        {/* Petal 4 - Bottom Left */}
        <ellipse cx="38" cy="55" rx="10" ry="18" fill={color} transform="rotate(135 38 55)" />
        {/* Petal 5 - Top Left */}
        <ellipse cx="22" cy="48" rx="10" ry="18" fill={color} transform="rotate(180 22 48)" />
        {/* Petal 6 - Left */}
        <ellipse cx="18" cy="28" rx="10" ry="18" fill={color} transform="rotate(-45 18 28)" />
        
        {/* Center */}
        <circle cx="40" cy="38" r="10" fill={centerColor} />
        <circle cx="40" cy="38" r="6" fill="#ffd54f" />
      </motion.g>
    </motion.svg>
  );
};

// Rose Component
const Rose = ({ scale = 1, delay = 0 }: { scale?: number; delay?: number }) => {
  return (
    <motion.svg
      width={70 * scale}
      height={130 * scale}
      viewBox="0 0 70 130"
      fill="none"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      {/* Stem with thorns */}
      <motion.path
        d="M35 130 Q35 80 35 45"
        stroke="#2d5a3d"
        strokeWidth="4"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
      />
      
      {/* Thorns */}
      <motion.path
        d="M35 100 L25 95 L35 90"
        fill="#2d5a3d"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.8 }}
      />
      <motion.path
        d="M35 75 L45 70 L35 65"
        fill="#2d5a3d"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 1 }}
      />

      {/* Leaves */}
      <motion.ellipse
        cx="20"
        cy="90"
        rx="15"
        ry="8"
        fill="#4a7c59"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.9 }}
      />
      <motion.ellipse
        cx="50"
        cy="75"
        rx="15"
        ry="8"
        fill="#4a7c59"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 1.1 }}
      />

      {/* Rose bloom */}
      <motion.g
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: delay + 1.3, type: "spring" }}
        style={{ transformOrigin: '35px 30px' }}
      >
        {/* Outer petals */}
        <ellipse cx="35" cy="20" rx="18" ry="20" fill="#e91e63" />
        <ellipse cx="35" cy="20" rx="18" ry="20" fill="#e91e63" transform="rotate(60 35 20)" />
        <ellipse cx="35" cy="20" rx="18" ry="20" fill="#e91e63" transform="rotate(120 35 20)" />
        
        {/* Inner petals */}
        <ellipse cx="35" cy="22" rx="12" ry="14" fill="#f06292" />
        <ellipse cx="35" cy="22" rx="12" ry="14" fill="#f06292" transform="rotate(60 35 22)" />
        <ellipse cx="35" cy="22" rx="12" ry="14" fill="#f06292" transform="rotate(120 35 22)" />
        
        {/* Center */}
        <ellipse cx="35" cy="24" rx="6" ry="8" fill="#f8bbd9" />
      </motion.g>
    </motion.svg>
  );
};

// Tulip Component
const Tulip = ({ scale = 1, delay = 0 }: { scale?: number; delay?: number }) => {
  return (
    <motion.svg
      width={60 * scale}
      height={110 * scale}
      viewBox="0 0 60 110"
      fill="none"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      {/* Stem */}
      <motion.path
        d="M30 110 Q30 70 30 40"
        stroke="#4a7c59"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
      />

      {/* Leaves */}
      <motion.path
        d="M30 80 Q10 70 5 50 Q15 60 30 65"
        fill="#5a8c69"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: delay + 0.7 }}
      />
      <motion.path
        d="M30 75 Q50 65 55 45 Q45 55 30 60"
        fill="#5a8c69"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: delay + 0.9 }}
      />

      {/* Tulip bloom */}
      <motion.g
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: delay + 1.1, type: "spring" }}
        style={{ transformOrigin: '30px 40px' }}
      >
        {/* Petals */}
        <path d="M30 5 Q10 15 12 40 Q20 35 30 38 Q40 35 48 40 Q50 15 30 5" fill="#ff9800" />
        <path d="M30 5 Q20 20 22 38 Q30 35 30 38" fill="#ffb74d" />
        <path d="M30 5 Q40 20 38 38 Q30 35 30 38" fill="#ffb74d" />
      </motion.g>
    </motion.svg>
  );
};

// Growing Vine Component
const GrowingVine = ({ side = 'left' }: { side?: 'left' | 'right' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <div ref={ref} className={`absolute ${side === 'left' ? 'left-0' : 'right-0'} top-0 h-full w-24 md:w-32 opacity-60`}>
      <svg
        viewBox="0 0 100 400"
        fill="none"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <motion.path
          d={side === 'left' 
            ? "M80 400 Q20 350 60 300 Q100 250 40 200 Q-20 150 50 100 Q80 50 40 0"
            : "M20 400 Q80 350 40 300 Q0 250 60 200 Q120 150 50 100 Q20 50 60 0"
          }
          stroke="#4a7c59"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        {/* Small leaves along the vine */}
        {[0.2, 0.4, 0.6, 0.8].map((pos, i) => (
          <motion.circle
            key={i}
            cx={side === 'left' ? 50 : 50}
            cy={400 - (pos * 400)}
            r="6"
            fill="#5a8c69"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.3 }}
          />
        ))}
      </svg>
    </div>
  );
};

export default function FlowerGrowth() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 via-pink-50/30 to-rose-50/50" />

      {/* Growing vines on sides */}
      <GrowingVine side="left" />
      <GrowingVine side="right" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-4xl md:text-6xl text-rose-600 mb-4">
            Cinta Kita Mekar
          </h2>
          <p className="text-rose-400 text-lg font-display italic">
            Seperti bunga yang tumbuh indah setiap harinya
          </p>
        </motion.div>

        {/* Flower Garden */}
        <div className="relative h-[500px] md:h-[600px]">
          {/* Ground line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-rose-300 to-transparent"
            style={{ transformOrigin: 'center' }}
          />

          {/* Flowers positioned */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-end gap-4 md:gap-8 px-8">
            {/* Left side flowers */}
            <div className="flex items-end gap-2 md:gap-4">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.2 }}
              >
                <Rose scale={0.9} delay={0.3} />
              </motion.div>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.4 }}
                className="mb-4"
              >
                <Flower color="#f48fb1" centerColor="#e91e63" scale={0.85} delay={0.5} />
              </motion.div>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <Tulip scale={0.8} delay={0.7} />
              </motion.div>
            </div>

            {/* Center - tallest flowers */}
            <div className="flex items-end gap-2 md:gap-4 mx-4">
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                <Flower color="#ce93d8" centerColor="#8e24aa" scale={1.2} delay={0.6} />
              </motion.div>
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <Rose scale={1.3} delay={0.4} />
              </motion.div>
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
              >
                <Flower color="#ffcc80" centerColor="#ff9800" scale={1.1} delay={0.8} />
              </motion.div>
            </div>

            {/* Right side flowers */}
            <div className="flex items-end gap-2 md:gap-4">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <Tulip scale={0.85} delay={0.7} />
              </motion.div>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
                className="mb-4"
              >
                <Flower color="#ef9a9a" centerColor="#e57373" scale={0.9} delay={0.9} />
              </motion.div>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 1 }}
              >
                <Rose scale={0.95} delay={1.1} />
              </motion.div>
            </div>
          </div>

          {/* Floating petals */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-rose-300/60"
              style={{
                left: `${10 + i * 12}%`,
                bottom: `${20 + (i % 3) * 15}%`,
              }}
              animate={{
                y: [-20, -60, -20],
                x: [0, (i % 2 === 0 ? 20 : -20), 0],
                rotate: [0, 360],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
          className="text-center mt-12"
        >
          <p className="font-script text-2xl md:text-3xl text-rose-500 italic">
            &ldquo;Cinta adalah bunga yang harus dirawat dengan kesetiaan&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
