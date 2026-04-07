import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const targetDate = new Date('2026-04-18T13:00:00+03:00').getTime();

const getTimeLeft = () => {
  const now = Date.now();
  const distance = Math.max(targetDate - now, 0);

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60)
  };
};

function TimeBox({ label, value }) {
  return (
    <div className="glass-card rounded-2xl border-neonBlue/30 p-5 text-center shadow-glow">
      <div className="text-3xl font-black text-white md:text-5xl">{String(value).padStart(2, '0')}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.25em] text-neonBlue">{label}</div>
    </div>
  );
}

function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-3xl p-8 md:p-10"
      >
        <h2 className="mb-2 text-3xl font-extrabold md:text-4xl">Mission Countdown</h2>
        <p className="mb-8 text-white/70">Countdown to April 18, 2026 - 1:00 PM (Ethiopia Time)</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <TimeBox label="Days" value={time.days} />
          <TimeBox label="Hours" value={time.hours} />
          <TimeBox label="Minutes" value={time.minutes} />
          <TimeBox label="Seconds" value={time.seconds} />
        </div>
      </motion.div>
    </section>
  );
}

export default Countdown;
