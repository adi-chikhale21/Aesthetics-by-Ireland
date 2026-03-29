import { motion } from 'motion/react';
import { useState } from 'react';
import { X } from 'lucide-react';

const galleryImages = [
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/625676026_18080360243201357_592372334448493542_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_ohc=mW-spy18pTMQ7kNvwFGAyCc&_nc_oc=AdpFpTt8HdEigMNBCAbz_E0cZ3VoqUfxfmnVB4aBZAPIVfih87DCHnEl94Uczb4npok&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=ZBoGxW_cBYuaXsoCu7y5ow&_nc_ss=7a32e&oh=00_AfwEn0GVdMdOeDn_O_sj60FypcS19kPSrnfqLo-k8nGWdg&oe=69CEE281", title: "Anti-Wrinkle Results", category: "Injectables" },
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/632148969_18080803925201357_1630235562454457280_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_ohc=gpvZ6SEdtuwQ7kNvwF10njF&_nc_oc=AdpXPPZyqP-2EojSAGIwgAVM5OulIZKLxa_IrJ4GK3q9ZH6LFqVfn6mVVd8MwXAhpLc&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=jJbJ3aoX6gou6p0OHuRpQA&_nc_ss=7a32e&oh=00_AfwpHbOgo4BgjD_ZcggR9aPAmUG8GgS_qu-xr6F4kbzJEQ&oe=69CEFD33", title: "Skin Rejuvenation", category: "Skin" },
  { url: "https://scontent.fbom12-2.fna.fbcdn.net/v/t51.82787-15/640270510_18082053758201357_8543382534435583195_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=cGHPD1U9vj4Q7kNvwGwCmht&_nc_oc=Adr1n6JEr4ae_2vo-tfyGPdzAFXfJfgO1DnZGESbzJE7J1F57jsd9Rp1Kl9MXOjRliw&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=GZZrdLdlqCeA8ol7ybbP5Q&_nc_ss=7a32e&oh=00_AfwjtcrjLTRg4G022m-ASN9b2fCl4kikgsOlspVS_HlNug&oe=69CED64E", title: "Lip Enhancement", category: "Injectables" },
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/632593770_18081027383201357_8142398602906740979_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_ohc=HxLZ-Frv8wAQ7kNvwFEgSQm&_nc_oc=Adod_Vd4KK1cfthaC2ligFC7b4S2YqtHWnL9udMuOii_dbXt06Mckq8VwASPl6ztx1U&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=7evfBMm6A8GNsDgINu9PxQ&_nc_ss=7a32e&oh=00_AfzAvNK8lvxqFGddEJCBUkgEvC44U6XgolSIJ5rqpXi31Q&oe=69CED6E0", title: "Clinical Environment", category: "Clinic" },
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/639908279_18082420796201357_7346754271424364805_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=13d280&_nc_ohc=vDJqpi_UkAwQ7kNvwFZMLJ8&_nc_oc=AdreyFMU16OSpEQhqX7oo-ljLaPOES0aA7Ho7qDwwMWshBrkRddB2wEszqkdL5H7-wI&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=48e01tVtZmWjjnwLjkxLIw&_nc_ss=7a32e&oh=00_AfwmJWZhiAoaSvde3EgvNlRX8vHH_zvZ2x9OL6uQHj6TZA&oe=69CEF4C7", title: "Dermal Filler", category: "Injectables" },
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/649239418_18083288708201357_7909146413162495274_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=13d280&_nc_ohc=GR1XUUydJBwQ7kNvwEPGjSL&_nc_oc=AdpkUmgS4CqqoO_ixM3BOkoApgNoaceJzdg4UD0-JS_76NzXvWoVJhy3r9gbIyGSXGw&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=T0Njb4NQq5lJC4kgS1b1sQ&_nc_ss=7a32e&oh=00_AfwTICEqjtdYp05N6LTIEQbGAINgFRxnNbcxVtGrMleaig&oe=69CF06E1", title: "Glow Facial", category: "Skin" },
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/656452699_18085052891201357_1269418432776396329_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_ohc=ZlXZDbBcWJQQ7kNvwEwLP51&_nc_oc=AdpvKzQc-vnHE2tT302w0cUgRlVyU0B_nqhY6IETYvcwMUIe0gx2jsYFMYkTWdaQZIE&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=moSqTfkY5acXjb80REjyxA&_nc_ss=7a32e&oh=00_AfwtLwh37cb8PvlxfJzTTJlry57_kUp6qpoe8pY6hgYBZg&oe=69CEED2D", title: "Treatment Room", category: "Clinic" },
  { url: "https://scontent.fbom12-2.fna.fbcdn.net/v/t51.82787-15/651517159_18083962619201357_3476490325215585643_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_ohc=KobZsFh7KfkQ7kNvwFbImVt&_nc_oc=AdrPUgAo3AMhNikTkH5U_xVgDAft5FELelnE7xU514ucz4mwYxHGr-YzBl8w3A8be7Q&_nc_zt=23&_nc_ht=scontent.fbom12-2.fna&_nc_gid=5E5_vUWGKyJtiTMkDabh1w&_nc_ss=7a32e&oh=00_AfwFnXTnVUktjXhf3jCh8vK0KxcZ6xvE0bkV5DJD_VDjzw&oe=69CEDCBF", title: "Natural Enhancements", category: "Injectables" },
  { url: "https://scontent.fbom12-1.fna.fbcdn.net/v/t51.82787-15/656229186_18085524293201357_813574826799272596_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_ohc=hoPsD-2VJOEQ7kNvwH1f8bB&_nc_oc=Ados46Fq0dk_mug5sNu7we0PG79DovrFhet-uYYmPKp-ZoPncgVdJVcgdA-A4mSwMOM&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=31d5mbrL5MwJM9omAChGpg&_nc_ss=7a32e&oh=00_AfwI7rR-naBJB-CCqHfYJHTIkjTzcNau7eKXjA0p4JbwnQ&oe=69CED48B", title: "Wellness Lounge", category: "Clinic" },
];

const categories = ["All", "Injectables", "Skin", "Clinic"];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] text-sage-500 font-bold">Visual Journey</span>
          <h1 className="text-5xl md:text-6xl font-serif">Our Gallery</h1>
          
          <div className="flex flex-wrap justify-center gap-4 pt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? "bg-sage-900 text-white shadow-lg" 
                    : "bg-white text-sage-600 hover:bg-sage-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredImages.map((img, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={img.url}
              onClick={() => setSelectedImage(img.url)}
              className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-sage-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                <span className="text-white text-xs uppercase tracking-[0.3em] mb-2">{img.category}</span>
                <h3 className="text-white text-2xl font-serif">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-sage-950/95 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-8 right-8 text-white hover:text-brand-sage transition-colors">
            <X size={32} />
          </button>
          <motion.img 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={selectedImage} 
            className="max-w-full max-h-full rounded-2xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
}
