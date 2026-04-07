import { motion } from 'framer-motion';

const scheduleItems = [
  { time: '1:00 PM', title: 'Opening Ceremony', detail: 'Welcome keynote, launch visuals, and mission introduction.' },
  { time: '2:00 PM', title: 'Speaker Sessions', detail: 'Global experts share breakthroughs in exploration and innovation.' },
  { time: '4:30 PM', title: 'Networking Orbit', detail: 'High-impact networking with students, founders, and industry leaders.' },
  { time: '6:15 PM', title: 'Closing & Future Vision', detail: 'Final reflections, next steps, and Ethiopia space community roadmap.' }
];

function Schedule() {
  return (
    <section id="schedule" className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      <h2 className="mb-10 text-3xl font-black md:text-5xl">Event Schedule</h2>
      <div className="relative space-y-6 border-l border-white/15 pl-6 md:pl-10">
        {scheduleItems.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-card relative rounded-2xl p-6"
          >
            <span className="absolute -left-[34px] top-8 h-4 w-4 rounded-full border-2 border-neonBlue bg-abyss shadow-glow" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neonBlue">{item.time}</p>
            <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-white/75">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Schedule;
