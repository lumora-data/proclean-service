import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardCheck, 
  Send, 
  Home, 
  Building2, 
  SprayCan, 
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const Quote = () => {
  const [formState, setFormState] = useState<'idle' | 'success'>('idle');
  const [serviceType, setServiceType] = useState('residentiel');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('success');
  };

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
            Demander un Devis
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Obtenez une estimation gratuite et personnalisée pour le nettoyage de vos locaux au Cameroun.
          </p>
        </div>
      </section>

      <section className="grid lg:grid-cols-1 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-card bg-white p-8 sm:p-[48px] shadow-card"
        >
          {formState === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-8 py-20"
            >
              <div className="w-20 h-20 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(47,128,237,0.3)]">
                <CheckCircle2 size={40} />
              </div>
              <div className="max-w-md">
                <h3 className="text-3xl font-bold text-brand-text-dark mb-4 tracking-tight">Demande Reçue !</h3>
                <p className="text-brand-text-gray text-lg leading-relaxed">
                  Merci de votre confiance. Notre équipe analyse votre demande et vous recontactera sous 24h avec une proposition adaptée.
                </p>
              </div>
              <button 
                onClick={() => setFormState('idle')}
                className="btn-primary px-10"
              >
                Faire une autre demande
              </button>
            </motion.div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-2 text-[12px] text-brand-text-gray uppercase tracking-widest font-bold mb-10 justify-center">
                <ClipboardCheck size={14} /> Formulaire de Devis Express
              </div>

              <form onSubmit={handleSubmit} className="space-y-12">
                {/* Step 1: Service Type */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-brand-text-dark flex items-center gap-4">
                    <span className="w-10 h-10 rounded-full bg-brand-bg-wrapper flex items-center justify-center text-sm font-bold shadow-sm">1</span>
                    Type de service souhaité
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'residentiel', icon: <Home size={28} />, label: "Résidentiel" },
                      { id: 'professionnel', icon: <Building2 size={28} />, label: "Professionnel" },
                      { id: 'approfondi', icon: <SprayCan size={28} />, label: "Approfondi" }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setServiceType(item.id)}
                        className={`p-8 rounded-[24px] border-2 transition-all flex flex-col items-center gap-5 group ${
                          serviceType === item.id 
                          ? 'border-brand-primary bg-brand-primary/5 text-brand-primary shadow-sm' 
                          : 'border-brand-border hover:border-brand-primary/40 bg-white'
                        }`}
                      >
                        <div className={`transition-transform duration-300 ${serviceType === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                          {item.icon}
                        </div>
                        <span className="font-bold text-base tracking-tight">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Details */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-brand-text-dark flex items-center gap-4">
                    <span className="w-10 h-10 rounded-full bg-brand-bg-wrapper flex items-center justify-center text-sm font-bold shadow-sm">2</span>
                    Détails de l'espace
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Surface approx. (m²)</label>
                      <input 
                        type="number" 
                        required
                        placeholder="Ex: 120"
                        className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Fréquence</label>
                      <select className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none appearance-none cursor-pointer">
                        <option>Intervention ponctuelle</option>
                        <option>Hebdomadaire</option>
                        <option>Mensuelle</option>
                        <option>Quotidienne</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Localisation</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          placeholder="Quartier, Ville"
                          className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none pl-14"
                        />
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-text-gray" size={20} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Date souhaitée</label>
                      <div className="relative">
                        <input 
                          type="date" 
                          required
                          className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none pl-14"
                        />
                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-text-gray" size={20} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3: Contact */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-brand-text-dark flex items-center gap-4">
                    <span className="w-10 h-10 rounded-full bg-brand-bg-wrapper flex items-center justify-center text-sm font-bold shadow-sm">3</span>
                    Vos informations
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Nom complet</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Numéro de téléphone</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider opacity-60">Notes ou précisions</label>
                    <textarea 
                      rows={4}
                      placeholder="Commentaires particuliers, accès, tâches spécifiques..."
                      className="w-full px-6 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="pt-8">
                  <button type="submit" className="w-full btn-primary py-5 text-lg group shadow-lg">
                    Envoyer ma demande de devis 
                    <Send className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={22} />
                  </button>
                  <p className="text-center text-[12px] text-brand-text-gray mt-6 italic bg-brand-bg-wrapper/50 p-4 rounded-xl">
                    * En envoyant ce formulaire, vous acceptez que nos conseillers vous contactent par téléphone ou WhatsApp pour finaliser l'offre.
                  </p>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
};

export default Quote;
