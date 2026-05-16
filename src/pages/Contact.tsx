import { motion } from 'motion/react';
import { Phone, MessageCircle, Mail, Send, MapPin, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';
import { localImages } from '../data/localImages';

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'success'>('idle');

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
            Contactez Procleans & Services
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Une question ou une demande de devis ? Nous vous répondons rapidement pour l'entretien de vos locaux.
          </p>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-4">
        {/* Contact Info Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-card bg-white p-8 sm:p-[48px] shadow-card flex flex-col justify-between"
        >
          <div>
            <h2 className="text-3xl font-display text-brand-text-dark mb-8">Informations de contact</h2>
            <p className="text-brand-text-gray text-[15px] mb-12 leading-relaxed">
              Nous sommes à votre écoute pour toute demande d'intervention ponctuelle ou régulière au Cameroun.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: <Phone size={20} />, label: "Téléphone", val: "6 78 16 23 90" },
                { icon: <Mail size={20} />, label: "E-mail", val: "pcleanscmr@gmail.com" },
                { icon: <MapPin size={20} />, label: "Localisation", val: "Douala / Yaoundé, Cameroun" }
              ].map((item, idx) => (
                <motion.div 
                  key={item.label} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="w-12 h-12 bg-brand-bg-wrapper rounded-xl flex items-center justify-center text-brand-primary shrink-0 shadow-sm border border-brand-border/50">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[12px] text-brand-text-dark uppercase tracking-widest mb-1 opacity-60">{item.label}</h4>
                    <p className="text-[17px] text-brand-text-dark font-medium break-words">{item.val}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-12 bg-emerald-50 p-7 rounded-[24px] border border-emerald-100 flex items-center gap-6 shadow-sm"
          >
            <div className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(37,211,102,0.3)]">
              <MessageCircle size={28} />
            </div>
            <div>
              <h4 className="font-bold text-emerald-900 text-[16px]">WhatsApp Direct</h4>
              <p className="text-emerald-700 text-[13px] leading-snug">Support rapide et devis instantané via notre messagerie pro.</p>
              <a href="https://wa.me/237678162390" className="text-emerald-600 font-bold text-[14px] hover:underline mt-2 inline-block">
                Contacter maintenant →
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Form Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="section-card bg-white p-8 sm:p-[48px] shadow-card"
        >
          {formState === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-16 h-16 bg-brand-primary text-white rounded-full flex items-center justify-center">
                <Send size={24} />
              </div>
              <h3 className="text-2xl font-bold text-brand-text-dark">Message envoyé !</h3>
              <p className="text-brand-text-gray">
                Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.
              </p>
              <button 
                onClick={() => setFormState('idle')}
                className="btn-primary"
              >
                Envoyer un autre message
              </button>
            </motion.div>
          ) : (
            <div className="space-y-8">
              <h3 className="text-2xl font-display text-brand-text-dark">Envoyez-nous un message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider">Nom</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-5 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none text-[15px]"
                    />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider">Téléphone</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full px-5 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none text-[15px]"
                    />
                  </div>
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider">Sujet</label>
                  <select className="w-full px-5 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none appearance-none text-[15px]">
                    <option>Devis pour bureaux</option>
                    <option>Devis pour maison</option>
                    <option>Nettoyage approfondi</option>
                    <option>Autre demande</option>
                  </select>
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="text-[12px] font-bold text-brand-text-dark uppercase ml-1 tracking-wider">Message</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full px-5 py-4 rounded-card bg-brand-bg-wrapper border-transparent focus:bg-white focus:ring-2 focus:ring-brand-primary/20 border transition-all outline-none resize-none text-[15px]"
                  ></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-4 text-lg mt-4">
                  Envoyer ma demande
                </button>
              </form>
            </div>
          )}
        </motion.div>
      </section>

      {/* Map Placeholder Card */}
      <section className="section-card bg-white p-8 sm:p-[48px] shadow-card text-center mb-8">
        <h2 className="text-2xl font-display text-brand-text-dark mb-4">Interventions à Douala & Yaoundé</h2>
        <p className="text-brand-text-gray mb-10 max-w-xl mx-auto">Nous nous déplaçons rapidement dans les deux capitales et leurs environs pour tout type de nettoyage.</p>
        <div className="relative aspect-video rounded-card bg-brand-bg-body overflow-hidden border-4 border-white shadow-soft">
          <img 
            src={localImages.image03}
            alt="Map placeholder" 
            className="w-full h-full object-cover opacity-60 grayscale filter contrast-125" 
          />
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="bg-brand-secondary/90 backdrop-blur-md px-8 py-4 rounded-pill text-white font-bold shadow-xl border border-white/20">
               Zone d'intervention : Littoral & Centre
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
