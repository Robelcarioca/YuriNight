import { motion } from 'framer-motion';

function Registration() {
  return (
    <section id="registration" className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-3xl p-8 md:p-12"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-neonBlue">Join the Mission</p>
        <h2 className="text-3xl font-black md:text-5xl">Secure your place at Yuri&apos;s Night Ethiopia</h2>

        {/* Connected Pine AI event registration form */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-black/35">
          <iframe
            title="Yuri's Night Ethiopia 2026 Registration Form"
            src="https://pine.roggy.site/f/yuris-night-ethiopia-2026"
            className="h-[760px] w-full"
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-sm text-white/70">
          Registration submissions are configured to route to <span className="font-semibold text-white">yurinightethiopia@gmail.com</span>.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/30 px-4 py-2 text-sm text-white/80">
          <span className="text-neonBlue">Fallback:</span>
          <a
            href="mailto:yurinightethiopia@gmail.com?subject=Yuri%27s%20Night%20Ethiopia%202026%20Registration%20Support"
            className="font-semibold text-neonBlue underline decoration-neonBlue/40 underline-offset-2 hover:text-white"
          >
            Contact registration support
          </a>
        </div>

        <a
          href="https://pine.roggy.site/f/yuris-night-ethiopia-2026"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-full border border-neonViolet/50 bg-neonViolet/20 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:scale-105 hover:bg-neonViolet/35"
        >
          Register Now
        </a>
      </motion.div>
    </section>
  );
}

export default Registration;
