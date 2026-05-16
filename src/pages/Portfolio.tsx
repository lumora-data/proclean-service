import { motion } from 'motion/react';
import { Camera, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { localImages } from '../data/localImages';

const Portfolio = () => {
  const images = [
    {
      url: localImages.hero,
      title: "Intervention Premium",
      category: "Accueil"
    },
    {
      url: localImages.image01,
      title: "Nettoyage Résidentiel",
      category: "Maisons"
    },
    {
      url: localImages.image02,
      title: "Bureaux Modernes",
      category: "Entreprises"
    },
    {
      url: localImages.image03,
      title: "Showroom Commerçant",
      category: "Commerces"
    },
    {
      url: localImages.image04,
      title: "Fin de Chantier",
      category: "Nettoyage Approfondi"
    },
    {
      url: localImages.image05,
      title: "Cuisine Professionnelle",
      category: "Restaurants"
    },
    {
      url: localImages.image06,
      title: "Nettoyage de Vitres",
      category: "Surfaces Vitrées"
    },
    {
      url: localImages.image07,
      title: "Espaces Communs",
      category: "Résidences"
    },
    {
      url: localImages.image08,
      title: "Entretien Régulier",
      category: "Bureaux"
    },
    {
      url: localImages.image09,
      title: "Remise à Neuf",
      category: "Avant/Après"
    }
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header Section */}
      <section className="section-card bg-brand-primary py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-medium mb-6 font-display"
          >
            Nos Réalisations
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Découvrez en images la qualité de nos interventions chez nos clients particuliers et professionnels au Cameroun.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-card bg-white p-8 sm:p-[48px] shadow-card"
      >
        <div className="flex items-center gap-2 text-[12px] text-brand-text-gray uppercase tracking-widest font-bold mb-10">
          <Camera size={14} /> Galerie Photos
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative rounded-card overflow-hidden h-[300px] shadow-soft"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-brand-primary mb-1 block">{img.category}</span>
                  <h3 className="text-lg font-bold tracking-tight">{img.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Trust Quote */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-card bg-brand-bg-body p-8 sm:p-20 text-center border border-brand-border shadow-inner"
      >
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-16 h-1 bg-brand-primary mb-8 rounded-full"></div>
          <h2 className="text-2xl sm:text-3xl font-display text-brand-text-dark mb-10 leading-tight">
            Votre espace mérite la même attention <br className="hidden sm:block" /> et le même soin.
          </h2>
          <Link to="/contact" className="btn-primary px-10">
            Commencer mon projet <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Portfolio;
