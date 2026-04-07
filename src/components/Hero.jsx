import { motion } from 'framer-motion';

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center px-6 pt-28 md:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-neonBlue md:text-sm">
            Global Space Celebration
          </p>
          <div className="mb-6 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-white/80">
            <span className="fun-glow rounded-full bg-blue-500/20 px-3 py-1">Live Talks</span>
            <span className="fun-glow rounded-full bg-violet-500/20 px-3 py-1">Space Networking</span>
            <span className="fun-glow rounded-full bg-cyan-500/20 px-3 py-1">Youth Inspiration</span>
          </div>
          <h1 className="bg-gradient-to-r from-white via-blue-100 to-violet-200 bg-clip-text text-4xl font-black leading-tight text-transparent sm:text-5xl md:text-7xl">
            Yuri&apos;s Night Ethiopia 2026
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80 md:text-xl">
            Celebrating Humanity&apos;s Journey to the Stars
          </p>

          <div className="mt-8 grid max-w-lg gap-3 text-sm text-white/75 sm:grid-cols-3">
            <div className="glass-card rounded-xl p-3">Date: April 18, 2026</div>
            <div className="glass-card rounded-xl p-3">Time: 1:00 PM - 7:00 PM</div>
            <div className="glass-card rounded-xl p-3">Location: Ethiopia</div>
          </div>

          <a
            href="#registration"
            className="mt-10 inline-flex items-center rounded-full border border-neonBlue/50 bg-neonBlue/20 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-glow transition hover:scale-105 hover:bg-neonBlue/35"
          >
            Register Now
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card relative overflow-hidden rounded-3xl p-2 shadow-violet"
        >
          <div className="h-[430px] rounded-[22px] bg-gradient-to-br from-blue-800/40 via-indigo-700/30 to-violet-800/40 p-8">
            <div className="relative flex h-full items-end rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,.14),_rgba(17,20,40,.6))] p-6">
              <div className="absolute right-4 top-4 h-10 w-10 rounded-full border border-white/25 bg-white/10" />
              <div className="absolute left-4 top-6 h-4 w-4 rounded-full bg-neonBlue/80" />
              <p className="text-sm text-white/75 md:text-base">
                A premium gathering for innovators, astronauts, and future space leaders from Ethiopia and beyond.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
