import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Verified Client",
    text: "Ireland is truly an artist. She listened to exactly what I wanted and the results were so natural. I've never felt more confident in my own skin.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Verified Client",
    text: "The clinic environment is so calming. I was nervous about my first treatment, but Ireland explained everything perfectly. Highly recommend the skin rejuvenation!",
    rating: 5
  },
  {
    name: "Emma Thompson",
    role: "Verified Client",
    text: "Professional, clean, and incredible results. My skin has never looked better. The personalized treatment plan really made a difference.",
    rating: 5
  },
  {
    name: "Jessica Lee",
    role: "Verified Client",
    text: "I've been to many clinics, but Aesthetics by Ireland is on another level. The attention to detail and the 'natural look' philosophy is exactly what I was looking for.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="pb-32 pt-0 px-6 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">Kind Words</span>
          <h2 className="text-4xl md:text-5xl font-serif text-sage-900">Client Experiences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] border border-sage-100 relative group hover:shadow-xl transition-all"
            >
              <Quote className="absolute top-8 right-8 text-sage-100 group-hover:text-brand-sage transition-colors" size={40} />
              
              <div className="space-y-6">
                <div className="flex gap-1 text-sage-400 group-hover:text-brand-sage transition-colors">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-xl font-serif italic leading-relaxed text-sage-700">
                  "{testimonial.text}"
                </p>
                
                <div className="space-y-1 pt-4 border-t border-sage-50">
                  <p className="font-bold uppercase tracking-widest text-sm text-sage-900">{testimonial.name}</p>
                  <p className="text-xs text-sage-400 uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
