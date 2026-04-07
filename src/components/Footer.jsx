import { motion } from 'framer-motion';
import instagramQr from '../assets/instagram-qr.png';
import tiktokQr from '../assets/tiktok-qr.png';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yuri-night-ethiopia-417796400',
    icon: 'https://cdn.simpleicons.org/linkedin'
  },
  {
    label: 'Telegram',
    href: 'https://t.me/YuriNightGlobal',
    icon: 'https://cdn.simpleicons.org/telegram'
  }
];

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 py-10 md:px-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto max-w-6xl space-y-8"
      >
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-sm text-white/70">Yuri&apos;s Night Ethiopia 2026</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/80">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2 transition hover:-translate-y-0.5 hover:text-neonBlue"
              >
                <img src={item.icon} alt={`${item.label} icon`} className="h-4 w-4" />
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <a
            href="https://www.instagram.com/yurinightethiopia/"
            target="_blank"
            rel="noreferrer"
            className="glass-card block rounded-2xl p-4 transition hover:-translate-y-1"
          >
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white/85">
              <img src="https://cdn.simpleicons.org/instagram" alt="Instagram icon" className="h-4 w-4" />
              Instagram QR
            </div>
            <img src={instagramQr} alt="Instagram QR code for Yuri Night Ethiopia" className="w-full rounded-xl object-cover" />
          </a>

          <a
            href="https://www.tiktok.com/@yurinightethiopia"
            target="_blank"
            rel="noreferrer"
            className="glass-card block rounded-2xl p-4 transition hover:-translate-y-1"
          >
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white/85">
              <img src="https://cdn.simpleicons.org/tiktok" alt="TikTok icon" className="h-4 w-4" />
              TikTok QR
            </div>
            <img src={tiktokQr} alt="TikTok QR code for Yuri Night Ethiopia" className="w-full rounded-xl object-cover" />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;
