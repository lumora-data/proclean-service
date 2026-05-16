import { motion } from 'motion/react';
import { Target, ShieldCheck, Heart, Users, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { localImages } from '../data/localImages';

const About = () => {
  const values = [
    {
      title: "Sérieux",
      desc: "Chaque mission est traitée avec responsabilité et professionnalisme.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "Propreté",
      desc: "Rendre chaque espace plus agréable et sain est notre priorité.",
      icon: <CheckCircle2 size={32} />
    },
    {
      title: "Respect",
      desc: "Nous respectons les lieux, vos consignes et les délais convenus.",
      icon: <Heart size={32} />
    },
    {
      title: "Disponibilité",
      desc: "Une équipe à l'écoute pour proposer un service sur-mesure.",
      icon: <MessageCircle size={32} />
    }
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Hero Section */}
      <section className="section-card bg-brand-primary py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-medium mb-6 leading-tight"
          >
            Sérieux, soin et propreté <br/> au service de vos espaces
          </motion.h1>
          <p className="text-xl text-white/80 leading-relaxed font-sans">
            Spécialiste de l’entretien et du nettoyage pour particuliers et entreprises au Cameroun.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-card bg-white p-8 sm:p-[48px] shadow-card"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-display leading-[1.1] text-brand-text-dark">
              Déjà plus de 500 clients <br/> nous font confiance
            </h2>
            <p className="text-brand-text-gray text-[15px] leading-relaxed">
              Procleans & Services est une entreprise dédiée à l’entretien de vos espaces de vie et de travail au Cameroun. Notre mission est d'aider nos clients à maintenir des locaux propres, sains et accueillants.
            </p>
            <p className="text-brand-text-gray text-[15px] leading-relaxed">
              Nous intervenons dans les habitations, bureaux, commerces, agences et locaux professionnels. Un environnement propre renforce votre bien-être, votre hygiène et l'image de votre structure.
            </p>
          </div>
          <div className="rounded-card overflow-hidden h-[340px] shadow-soft">
            <img 
              src={localImages.image06}
              className="w-full h-full object-cover" 
              alt="Notre équipe"
            />
          </div>
        </div>
      </motion.section>

      {/* Mission Section */}
      <section className="grid sm:grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-card bg-white p-8 sm:p-[48px] flex flex-col justify-center shadow-card"
        >
          <div className="flex items-center gap-2 text-[12px] text-brand-text-gray uppercase tracking-widest font-bold mb-4">
            <Target size={14} /> Mission
          </div>
          <h2 className="text-3xl font-display leading-tight text-brand-text-dark mb-6">
            Rendre la propreté <br/> accessible à tous
          </h2>
          <p className="text-brand-text-gray text-[15px] leading-relaxed italic border-l-4 border-brand-primary pl-6 py-2 bg-brand-bg-body/30 rounded-r-xl">
            "Pour nous, la propreté est plus qu'un service, c'est une question de confort et d'image professionnelle."
          </p>
          <div className="mt-8 flex gap-4">
            <Link to="/services" className="btn-primary">Découvrir nos services</Link>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-card bg-white p-8 sm:p-[48px] shadow-card"
        >
           <h3 className="font-bold text-[14px] mb-8 text-brand-text-dark uppercase tracking-widest">Secteurs d'intervention</h3>
           <div className="grid grid-cols-2 gap-3">
              {[
                "Particuliers", "Entreprises", "Commerces", 
                "Bureaux", "Agences", "Restaurants", 
                "Cabinets", "Locaux pro", "Chantiers"
              ].map((client, idx) => (
                 <div key={idx} className="bg-brand-bg-wrapper p-3.5 rounded-card flex items-center gap-3 hover:bg-brand-primary/10 transition-colors group">
                    <CheckCircle2 size={16} className="text-brand-primary group-hover:scale-125 transition-transform" />
                    <span className="text-[13px] font-bold text-brand-text-dark">{client}</span>
                 </div>
              ))}
           </div>
        </motion.div>
      </section>

      {/* Values */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-card bg-white p-8 sm:p-[48px] shadow-card text-center"
      >
        <h2 className="text-3xl font-display text-brand-text-dark mb-12">Nos valeurs fondamentales</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {values.map((v, idx) => (
            <motion.div 
              key={v.title} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-white bg-brand-secondary p-6 rounded-[24px] mb-5 shadow-soft border border-white/10">
                {v.icon}
              </div>
              <h4 className="text-[17px] font-bold text-brand-text-dark mb-2 tracking-tight uppercase tracking-wider">{v.title}</h4>
              <p className="text-brand-text-gray text-[14px] leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <section className="section-card bg-brand-bg-body py-24 text-center border border-brand-border shadow-inner">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-display text-brand-text-dark mb-8">
            Une équipe fiable pour l’entretien de vos locaux
          </h2>
          <a href="https://wa.me/237678162390" className="btn-primary text-lg px-10">
            Contactez-nous sur WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
