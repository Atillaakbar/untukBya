import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Clock, Sparkles } from 'lucide-react';

interface TimeTogether {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

interface CountdownTimerProps {
  startDate: string; // Format: YYYY-MM-DD
}

export default function CountdownTimer({ startDate }: CountdownTimerProps) {
  const [timeTogether, setTimeTogether] = useState<TimeTogether>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  });

  const [isAnniversary, setIsAnniversary] = useState(false);

  useEffect(() => {
    const calculateTimeTogether = () => {
      const start = new Date(startDate);
      const now = new Date();
      
      const diffTime = now.getTime() - start.getTime();
      const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      // Calculate years, months, days
      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      
      if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      
      if (months < 0) {
        years--;
        months += 12;
      }

      // Calculate hours, minutes, seconds
      const hours = now.getHours() - start.getHours();
      const minutes = now.getMinutes() - start.getMinutes();
      const seconds = now.getSeconds() - start.getSeconds();

      setTimeTogether({
        years,
        months,
        days,
        hours: hours < 0 ? hours + 24 : hours,
        minutes: minutes < 0 ? minutes + 60 : minutes,
        seconds: seconds < 0 ? seconds + 60 : seconds,
        totalDays,
      });

      // Check if today is anniversary (same month and day as start date)
      setIsAnniversary(
        now.getMonth() === start.getMonth() && 
        now.getDate() === start.getDate()
      );
    };

    calculateTimeTogether();
    const interval = setInterval(calculateTimeTogether, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  const timeUnits = [
    { value: timeTogether.years, label: 'Tahun', icon: Calendar },
    { value: timeTogether.months, label: 'Bulan', icon: Clock },
    { value: timeTogether.days, label: 'Hari', icon: Heart },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-10 left-10 w-40 h-40 bg-rose-200 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.35, 0.15]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute bottom-10 right-10 w-48 h-48 bg-pink-200 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 mb-6"
          >
            <Heart className="w-8 h-8 text-rose-500" fill="currentColor" />
          </motion.div>

          <h2 className="font-script text-4xl md:text-6xl text-rose-600 mb-4">
            Waktu Bersamamu
          </h2>
          
          <p className="text-rose-400 text-lg font-display">
            Setiap detik bersamamu adalah anugerah
          </p>

          {/* Start date display */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full shadow-sm"
          >
            <Calendar className="w-4 h-4 text-rose-400" />
            <span className="text-rose-600 text-sm">
              Sejak{new Date(startDate).toLocaleDateString('id-ID', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </span>
          </motion.div>
        </motion.div>

        {/* Anniversary Banner */}
        {isAnniversary && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full text-white shadow-lg">
              <Sparkles className="w-5 h-5" />
              <span className="font-script text-xl">
                Selamat Anniversary ke-{timeTogether.years}!
              </span>
              <Sparkles className="w-5 h-5" />
            </div>
          </motion.div>
        )}

        {/* Main Timer Display */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4 md:gap-8 mb-8"
        >
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-6 md:p-8 text-center shadow-xl border border-rose-100">
                {/* Icon */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <unit.icon className="w-4 h-4 text-rose-500" />
                  </div>
                </div>

                {/* Number */}
                <motion.div
                  key={unit.value}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-4xl md:text-6xl font-bold gradient-text mb-2"
                >
                  {formatNumber(unit.value)}
                </motion.div>

                {/* Label */}
                <div className="text-rose-400 text-sm md:text-base font-medium uppercase tracking-wider">
                  {unit.label}
                </div>

                {/* Decorative line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-rose-300 to-transparent rounded-full" />
              </div>

              {/* Glow effect */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-rose-400 rounded-2xl blur-xl -z-10"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Timer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-4 md:gap-8 glass rounded-2xl px-6 py-4 shadow-lg">
            <div className="text-center">
              <span className="text-2xl md:text-3xl font-bold text-rose-600">
                {formatNumber(timeTogether.hours)}
              </span>
              <span className="text-rose-400 text-xs uppercase ml-1">jam</span>
            </div>
            <span className="text-rose-300 text-2xl">:</span>
            <div className="text-center">
              <span className="text-2xl md:text-3xl font-bold text-rose-600">
                {formatNumber(timeTogether.minutes)}
              </span>
              <span className="text-rose-400 text-xs uppercase ml-1">menit</span>
            </div>
            <span className="text-rose-300 text-2xl">:</span>
            <div className="text-center">
              <span className="text-2xl md:text-3xl font-bold text-rose-600">
                {formatNumber(timeTogether.seconds)}
              </span>
              <span className="text-rose-400 text-xs uppercase ml-1">detik</span>
            </div>
          </div>
        </motion.div>

        {/* Total Days Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="mt-8 text-center"
        >
          <p className="text-rose-400 text-sm mb-2">Total hari bersama</p>
          <motion.div
            key={timeTogether.totalDays}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2"
          >
            <Heart className="w-5 h-5 text-rose-400" fill="currentColor" />
            <span className="text-3xl md:text-4xl font-bold text-rose-600">
              {timeTogether.totalDays.toLocaleString('id-ID')}
            </span>
            <span className="text-rose-400">hari</span>
            <Heart className="w-5 h-5 text-rose-400" fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* Floating hearts decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 2) * 60}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Heart 
                className="w-4 h-4 text-rose-300" 
                fill="currentColor"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
