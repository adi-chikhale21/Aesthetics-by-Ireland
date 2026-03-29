import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Sparkles } from 'lucide-react';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <div className="pt-24 md:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden px-6 py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://scontent.fbom12-2.fna.fbcdn.net/v/t39.30808-6/493871869_1267020455425538_8578902237968393837_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=EZVG8d3Z7OwQ7kNvwGQWuDK&_nc_oc=AdrN8kVdlBkESKD7BTbcTqZQQVe8VBnVJw9y31uSAlIbn5JLGebCISoe_nBpWZSe3NU&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=_0BN2GbhdUDJEwE1FpO1Jw&_nc_ss=7a32e&oh=00_Afy5KgPRDcP87HxiKKwcxWYVWPp_hYcWPATxtjFQ5tRbbg&oe=69CEFD0E" 
            alt="Aesthetics by Ireland" 
            className="w-full h-full object-cover opacity-60 scale-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/20 via-transparent to-brand-cream"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl text-center space-y-8">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] text-sage-600 font-semibold"
          >
            Welcome to Aesthetics by Ireland
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-serif leading-tight"
          >
            Reveal Your <br />
            <span className="italic text-sage-500">Natural Radiance</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-base md:text-lg text-sage-700 max-w-2xl mx-auto leading-relaxed"
          >
            Specializing in advanced skin rejuvenation, cosmetic injectables, and holistic wellness treatments tailored to your unique beauty.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
          >
            <Link 
              to="/book" 
              className="bg-sage-900 text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-sage-800 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto text-center"
            >
              Book Consultation
            </Link>
            <Link 
              to="/services" 
              className="border border-sage-900 text-sage-900 px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-sage-900 hover:text-white transition-all w-full sm:w-auto text-center"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-6 text-center md:text-left">
              <div className="w-16 h-16 bg-brand-sage/20 rounded-full flex items-center justify-center mx-auto md:mx-0 text-sage-700">
                <Star size={28} />
              </div>
              <h3 className="text-2xl font-serif">Expert Care</h3>
              <p className="text-sage-600 leading-relaxed">
                Our team of certified professionals brings years of experience in medical aesthetics and clinical skincare.
              </p>
            </div>
            
            <div className="space-y-6 text-center md:text-left">
              <div className="w-16 h-16 bg-brand-sage/20 rounded-full flex items-center justify-center mx-auto md:mx-0 text-sage-700">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-serif">Safe & Clinical</h3>
              <p className="text-sage-600 leading-relaxed">
                We use only FDA-approved products and follow the highest medical standards for your safety and peace of mind.
              </p>
            </div>
            
            <div className="space-y-6 text-center md:text-left">
              <div className="w-16 h-16 bg-brand-sage/20 rounded-full flex items-center justify-center mx-auto md:mx-0 text-sage-700">
                <Sparkles size={28} />
              </div>
              <h3 className="text-2xl font-serif">Personalized Results</h3>
              <p className="text-sage-600 leading-relaxed">
                Every treatment plan is customized to your specific goals, ensuring natural-looking and lasting results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="pt-20 md:pt-32 pb-12 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">Our Signature Treatments</span>
            <h2 className="text-4xl md:text-5xl font-serif">Experience the Transformation</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Dermal Fillers",
                desc: "Restore volume and enhance facial contours with premium hyaluronic acid fillers.",
              },
              {
                title: "Anti-Wrinkle",
                desc: "Smooth fine lines and prevent new wrinkles with precision injectable treatments.",
              },
              {
                title: "Skin Rejuvenation",
                desc: "Advanced facials and chemical peels to brighten, tighten, and clear your complexion.",
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-sage-50"
              >
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif">{service.title}</h3>
                  <p className="text-sage-600 text-sm leading-relaxed">{service.desc}</p>
                  <Link to="/services" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-sage-900 hover:gap-4 transition-all">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />
    </div>
  );
}
