import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const serviceCategories = [
  {
    title: "Injectables",
    services: [
      { name: "Anti-Wrinkle Injections", price: "From $199", desc: "Targeting forehead lines, crow's feet, and frown lines." },
      { name: "Lip Enhancement", price: "From $349", desc: "Subtle volume and definition for perfectly shaped lips." },
      { name: "Cheek & Jawline Filler", price: "From $499", desc: "Restore structure and lift to the mid and lower face." },
      { name: "Skin Boosters", price: "From $299", desc: "Deep hydration for a luminous, dewy complexion." }
    ]
  },
  {
    title: "Skin Treatments",
    services: [
      { name: "Microneedling", price: "From $249", desc: "Stimulate collagen production for smoother, firmer skin." },
      { name: "Chemical Peels", price: "From $149", desc: "Resurface and brighten with medical-grade exfoliants." },
      { name: "Dermaplaning", price: "From $99", desc: "Remove peach fuzz and dead skin for instant radiance." },
      { name: "Customized Facials", price: "From $129", desc: "Tailored treatments for your specific skin concerns." }
    ]
  },
  {
    title: "Wellness",
    services: [
      { name: "Vitamin B12 Injections", price: "From $49", desc: "Boost energy levels and support metabolic health." },
      { name: "IV Drip Therapy", price: "From $199", desc: "Direct nutrient infusion for optimal wellness." },
      { name: "Skin Consultations", price: "Complimentary", desc: "Professional analysis and home-care planning." }
    ]
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">Our Menu</span>
          <h1 className="text-5xl md:text-6xl font-serif">Curated Treatments</h1>
          <p className="text-sage-600 leading-relaxed">
            We offer a comprehensive range of medical-grade aesthetic treatments designed to deliver visible, natural-looking results.
          </p>
        </div>

        <div className="space-y-32">
          {serviceCategories.map((category, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
              <div className="lg:col-span-1">
                <div className="sticky top-32 space-y-8">
                  <h2 className="text-4xl md:text-5xl font-serif">{category.title}</h2>
                  <div className="w-20 h-1 bg-brand-sage rounded-full"></div>
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.services.map((service, sIdx) => (
                    <motion.div 
                      key={sIdx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: sIdx * 0.1 }}
                      className="group p-8 bg-white rounded-3xl border border-sage-100 hover:border-brand-sage hover:shadow-xl transition-all h-full flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="text-xl font-serif group-hover:text-sage-700 transition-colors">{service.name}</h3>
                          <span className="text-sage-900 font-semibold whitespace-nowrap text-sm">{service.price}</span>
                        </div>
                        <p className="text-sage-500 text-sm leading-relaxed">{service.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-sage-900 text-brand-cream rounded-[3rem] p-12 md:p-24 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif">Not sure where to start?</h2>
          <p className="text-sage-300 max-w-2xl mx-auto">
            Book a complimentary skin consultation. We'll analyze your skin and create a bespoke treatment plan tailored to your goals.
          </p>
          <div className="pt-4">
            <Link to="/book" className="inline-block bg-brand-sage text-sage-900 px-12 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-white transition-all">
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
