import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Speakers from './components/Speakers';
import Schedule from './components/Schedule';
import Registration from './components/Registration';
import Footer from './components/Footer';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <div className="pointer-events-none absolute inset-0 starfield" />
      <div className="float-orb left-[6%] top-24 h-20 w-20 bg-blue-500/20" />
      <div className="float-orb right-[8%] top-[28rem] h-24 w-24 bg-violet-500/20 [animation-delay:1.2s]" />
      <div className="float-orb bottom-28 left-[20%] h-14 w-14 bg-cyan-400/20 [animation-delay:2s]" />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Countdown />

        <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-3xl p-8 md:p-12"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-neonBlue/90">About the Event</p>
            <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">Where Ethiopia Meets the Cosmos</h2>
            <p className="max-w-4xl text-base leading-relaxed text-white/80 md:text-lg">
              Yuri&apos;s Night Ethiopia 2026 unites visionaries, engineers, students, and explorers to celebrate humanity&apos;s
              journey to the stars. This global gathering spotlights Africa&apos;s rising influence in space innovation,
              empowers youth to dream beyond gravity, and builds partnerships shaping the next era of interplanetary progress.
            </p>
          </motion.div>
        </section>

        <Speakers />
        <Schedule />
        <Registration />
      </main>

      <Footer />
    </div>
  );
}

export default App;
