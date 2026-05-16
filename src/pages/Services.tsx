import { motion } from 'motion/react';
import { 
  Building2, 
  Home as HomeIcon, 
  Store, 
  Hammer, 
  Waves, 
  Clock, 
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  SprayCan,
  ClipboardCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { localImages } from '../data/localImages';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Nettoyage de bureaux",
      desc: "Un bureau propre améliore le confort des employés et l’image de votre entreprise. Nous assurons le nettoyage des espaces de travail, tables, sols, vitres, sanitaires, couloirs, salles d’attente et salles de réunion.",
      ideal: "Entreprises, agences, cabinets, administrations, coworking.",
      icon: <Building2 className="w-8 h-8" />,
      image: localImages.image07
    },
    {
      id: 2,
      title: "Nettoyage de maisons",
      desc: "Nous aidons les particuliers à garder leur maison propre et agréable. Nos interventions concernent le nettoyage général, les sols, les surfaces, la cuisine, les sanitaires et les vitres.",
      ideal: "Maisons, appartements, studios, résidences privées.",
      icon: <HomeIcon className="w-8 h-8" />,
      image: localImages.image08
    },
    {
      id: 3,
      title: "Nettoyage approfondi",
      desc: "Après des travaux, les lieux sont souvent remplis de poussière et traces. Nous intervenons pour remettre les espaces en état et les rendre propres avant utilisation.",
      ideal: "Chantiers terminés, rénovations, aménagements, nouveaux locaux.",
      icon: <SprayCan className="w-8 h-8" />,
      image: localImages.image09
    }
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Intro Header */}
      <section className="section-card bg-brand-primary p-8 sm:p-[48px] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-medium mb-6 font-display"
          >
            Des solutions de nettoyage <br/> pour chaque environnement
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Procleans & Services propose des solutions adaptées aux besoins des particuliers et des professionnels au Cameroun.
          </p>
        </div>
      </section>

      {/* Services List */}
      <div className="flex flex-col gap-4">
        {services.map((s, idx) => (
          <section key={s.id} className="section-card bg-white p-8 sm:p-[48px] shadow-card">
            <div className={`flex flex-col gap-12 ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
              <div className="lg:w-1/2">
                <div className="rounded-card overflow-hidden h-[400px]">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
                <div className="w-12 h-12 bg-brand-bg-wrapper rounded-xl flex items-center justify-center text-brand-primary">
                  {s.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-display text-brand-text-dark mb-4">{s.title}</h2>
                  <p className="text-brand-text-gray text-[15px] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <div className="bg-brand-bg-wrapper p-6 rounded-card border-l-4 border-brand-primary">
                  <h4 className="font-bold text-[14px] text-brand-text-dark mb-2">Idéal pour :</h4>
                  <p className="text-brand-text-gray text-[14px]">{s.ideal}</p>
                </div>
                <Link to="/devis" className="btn-primary w-fit">Demander un devis</Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Support CTA */}
      <section className="section-card bg-brand-secondary p-8 sm:p-[48px] text-white text-center">
        <h2 className="text-3xl font-display mb-8">Besoin d'un service spécifique ?</h2>
        <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto">
          Contactez-nous et expliquez-nous votre besoin. Nous vous proposerons une solution sur-mesure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/devis" className="btn-primary">
            <ClipboardCheck size={18} className="mr-2" /> Demander un devis personnalisé
          </Link>
          <a href="https://wa.me/237678162390" className="btn-secondary">
            <MessageCircle size={18} className="mr-2" /> WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
