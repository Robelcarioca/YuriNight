import { motion } from 'framer-motion';
import emebetImg from '../assets/emebet.png';
import srimathyImg from '../assets/srimathy.png';
import claireImg from '../assets/claire.png';

const speakers = [
  {
    name: 'Emebet Mehabaw',
    role: "Ethiopia's First Astronaut Candidate",
    bio: 'Aerospace engineer and SGAC Africa Regional Contact inspiring youth from Addis Ababa to reach orbit by 2029.',
    achievements: [
      'African Space Leader Award 2024',
      'IAF Emerging Space Leaders 2025',
      'Championing Ethiopian participation in global missions'
    ],
    image: emebetImg
  },
  {
    name: 'Dr. Srimathy Kesan',
    role: 'Founder & CEO, Space Kidz India',
    bio: 'Global educator and futurist transforming satellite innovation into youth empowerment for girls worldwide.',
    achievements: [
      'Ambassador to NASA, ESA, and GCTC Moscow',
      'Built 19+ balloon satellites and KALAMSAT',
      'Leading Mission ShakthiSAT for 12,000 girls'
    ],
    image: srimathyImg
  },
  {
    name: 'Dr. Claire A. Nelson',
    role: 'UN International Moon Day Goodwill Ambassador',
    bio: 'A strategic innovation architect advocating for Africa and the Caribbean in the future space economy.',
    achievements: [
      'Forbes Top 50 Female Futurist',
      'Founder of OASEAS',
      'Leader in inclusive global space policy'
    ],
    image: claireImg
  },
  {
    name: 'Hailu',
    role: 'Aerospace Engineer at Blue Origin',
    bio: 'An Ethiopian professional driving private-sector aerospace innovation and mentoring the next generation.',
    achievements: [
      'Hands-on private space industry experience',
      'Journey from Ethiopia to global aerospace',
      'Building bridges for African talent in space tech'
    ],
    image: null
  }
];

function Speakers() {
  return (
    <section id="speakers" className="mx-auto max-w-6xl px-6 py-20 md:px-10">
      <h2 className="mb-3 text-3xl font-black md:text-5xl">Featured Speakers</h2>
      <p className="mb-10 max-w-2xl text-white/70">
        Meet pioneering voices redefining access, innovation, and leadership in the global space ecosystem.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {speakers.map((speaker, index) => (
          <motion.article
            key={speaker.name}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-card group overflow-hidden rounded-3xl"
          >
            <div className="relative h-64 overflow-hidden">
              {speaker.image ? (
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-700/40 via-indigo-800/30 to-violet-700/40">
                  <span className="rounded-full border border-white/30 px-4 py-2 text-sm text-white/80">Photo coming soon</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-extrabold">{speaker.name}</h3>
                <p className="text-sm text-neonBlue">{speaker.role}</p>
              </div>
            </div>

            <div className="p-6">
              <p className="mb-4 text-sm leading-relaxed text-white/80">{speaker.bio}</p>
              <ul className="space-y-2 text-sm text-white/85">
                {speaker.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-neonViolet" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Speakers;
