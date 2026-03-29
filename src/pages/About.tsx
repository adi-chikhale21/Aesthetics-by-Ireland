import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto space-y-32">
        {/* Intro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">The Visionary</span>
            <h1 className="text-5xl md:text-6xl font-serif leading-tight">Meet Ireland, <br />Your Aesthetic Specialist</h1>
            <p className="text-sage-700 leading-relaxed text-lg">
              With a background in clinical nursing and a passion for artistic expression, Ireland founded Aesthetics by Ireland to bridge the gap between medical precision and aesthetic beauty.
            </p>
            <p className="text-sage-600 leading-relaxed">
              Our philosophy is simple: enhance, don't alter. We believe that the best aesthetic work is the kind that leaves people wondering why you look so refreshed, rather than what you've had done.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://scontent.fbom12-2.fna.fbcdn.net/v/t51.82787-15/572169098_18071591636201357_6300594103245034924_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=g76CdeLoinQQ7kNvwFrJR9r&_nc_oc=AdoWonXH8GQl91AaTLKvzX7WsEUUv1qSyMm8mf-WbNLVFFkEc5JgnLcS8KlX2kb3IOk&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=GloFWbe6VssQe6Lk2n19mA&_nc_ss=7a32e&oh=00_AfzPBewmaw3n_Jf3TNFxxET4khoaWQmJHfOn58NX4J_blg&oe=69CEF1C4" 
              alt="Ireland - Founder" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border-[20px] border-brand-cream/10 m-8 rounded-2xl"></div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="bg-brand-sage/10 rounded-[4rem] p-12 md:p-24 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <h3 className="text-3xl font-serif">Integrity</h3>
            <p className="text-sage-600 text-sm leading-relaxed">We only recommend treatments that will truly benefit you and align with your long-term skin health goals.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-serif">Artistry</h3>
            <p className="text-sage-600 text-sm leading-relaxed">Every face is a canvas. We use a meticulous eye for detail to ensure balance, symmetry, and natural beauty.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-serif">Education</h3>
            <p className="text-sage-600 text-sm leading-relaxed">We empower our clients with knowledge about their skin and treatments, ensuring you feel confident in every decision.</p>
          </div>
        </div>

        {/* Clinic Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">The Space</span>
            <h2 className="text-4xl md:text-5xl font-serif">A Sanctuary for Self-Care</h2>
            <p className="text-sage-700 leading-relaxed">
              Located in the heart of the city, our clinic is designed to be a peaceful escape from the everyday. From the moment you walk through our doors, your comfort and relaxation are our top priorities.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6"
          >
            <img 
              src="https://scontent.fbom12-2.fna.fbcdn.net/v/t51.82787-15/613216020_18078074549201357_9123940212026700679_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_ohc=4MFZuZ5J_xAQ7kNvwHan3oj&_nc_oc=Adra72xNwJx8g_myw7ytJfGslh3evxki_A2u42uKUEn2eP4d3QSENSOpbmmEjtWlG7s&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=82WzttDDSXxIBqVXKYbENA&_nc_ss=7a32e&oh=00_AfzXiaQEMIXv7Gp0BCNw_K5QYboPXpnqn6cR2kR-vHIYsQ&oe=69CEE768" 
              alt="Clinic Space 1" 
              className="w-full rounded-3xl shadow-xl aspect-[4/3] object-cover"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://scontent.fbom12-2.fna.fbcdn.net/v/t39.30808-6/493871869_1267020455425538_8578902237968393837_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=EZVG8d3Z7OwQ7kNvwGQWuDK&_nc_oc=AdrN8kVdlBkESKD7BTbcTqZQQVe8VBnVJw9y31uSAlIbn5JLGebCISoe_nBpWZSe3NU&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=_0BN2GbhdUDJEwE1FpO1Jw&_nc_ss=7a32e&oh=00_Afy5KgPRDcP87HxiKKwcxWYVWPp_hYcWPATxtjFQ5tRbbg&oe=69CEFD0E" 
              alt="Clinic Space 2" 
              className="w-full rounded-3xl shadow-xl aspect-[4/3] object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
