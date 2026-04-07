import { motion } from 'framer-motion';

const links = [
  { id: 'about', label: 'About' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'registration', label: 'Register' }
];

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl md:px-6"
      >
        <a href="#top" className="text-sm font-bold uppercase tracking-[0.25em] text-white/90">
          Yuri&apos;s Night ET
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="text-sm text-white/70 transition hover:text-neonBlue">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
}

export default Navbar;
