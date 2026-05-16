import { motion } from 'motion/react';
import { 
  Building2, 
  Home as HomeIcon, 
  Sparkles,
  Users,
  CheckCircle2,
  ShieldCheck,
  SprayCan,
  Workflow,
  CalendarCheck,
  ClipboardCheck,
  Smile,
  Star,
  MessageCircleHeart,
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { localImages } from '../data/localImages';

const Home = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* Hero Section */}
      <section className="relative h-[560px] sm:h-[620px] rounded-section overflow-hidden bg-brand-secondary group">
        <img 
          src={localImages.hero}
          alt="Équipe de nettoyage professionnelle" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[20s]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        
        <div className="absolute left-6 sm:left-[42px] bottom-8 sm:bottom-[46px] max-w-[460px] z-10 p-4 sm:p-0">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[38px] sm:text-[52px] font-medium leading-[0.95] tracking-[-0.06em] text-white"
          >
            Nettoyage professionnel <br/> pour vos espaces
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[15px] sm:text-[17px] text-white/85 mt-[18px] max-w-[420px]"
          >
            Nous assurons l’entretien de vos maisons, bureaux et locaux professionnels avec sérieux, soin et ponctualité.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-[26px]">
            <Link to="/devis" className="btn-primary w-full sm:w-auto">
              Demander un devis
            </Link>
            <Link to="/services" className="btn-secondary w-full sm:w-auto">
              Voir nos services
            </Link>
          </div>
        </div>

        {/* Floating Review */}
        <div className="absolute right-[54px] bottom-[86px] hidden lg:flex items-center gap-[14px] z-10 text-white">
          <div className="flex -space-x-4">
            {[localImages.image06, localImages.image07, localImages.image08].map((avatar, idx) => (
              <div key={idx} className="w-[34px] h-[34px] rounded-full border-2 border-brand-secondary bg-gray-400 overflow-hidden">
                <img src={avatar} alt={`Avatar client ${idx + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="flex flex-col max-w-[220px]">
            <div className="flex items-center gap-1">
              <Star size={12} fill="currentColor" className="text-yellow-400" />
              <span className="text-[12px] font-bold">4.8 Avis clients</span>
            </div>
            <p className="text-[11px] opacity-80 leading-tight">Des clients nous font confiance pour garder leurs espaces propres et accueillants.</p>
          </div>
        </div>
      </section>

      {/* About Section - Split */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="grid sm:grid-cols-2 gap-4"
      >
        <div className="bg-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-[42px] flex flex-col justify-center shadow-card">
          <div className="flex items-center gap-2 text-[12px] text-brand-text-gray uppercase tracking-widest font-bold">
            <Sparkles size={14} /> À propos
          </div>
          <h2 className="text-[30px] sm:text-[38px] leading-[1.08] text-brand-text-dark mt-[18px]">
            Propreté, confort et soin pour chaque espace
          </h2>
          <p className="text-[15px] text-brand-text-gray mt-[18px] leading-relaxed">
            Procleans & Services accompagne les particuliers et les entreprises dans l’entretien de leurs locaux. Notre objectif est de vous offrir un environnement propre, sain et agréable au quotidien.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-[28px]">
            {[
              "Équipe sérieuse et pro",
              "Prestations adaptées",
              "Particuliers & Entreprises",
              "Interventions rapides"
            ].map((f) => (
              <div key={f} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-primary text-white flex items-center justify-center">
                  <CheckCircle2 size={12} />
                </div>
                <span className="text-[14px] font-medium">{f}</span>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn-primary mt-[34px] w-fit">En savoir plus</Link>
        </div>
        <div className="rounded-[28px] sm:rounded-[36px] overflow-hidden h-[400px] sm:h-auto min-h-[520px]">
          <img 
            src={localImages.image01}
            alt="Nettoyage en cours" 
            className="w-full h-full object-cover"
          />
        </div>
      </motion.section>

      {/* Stats Grid */}
      <section className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: <Users />, val: "500+", title: "Clients accompagnés", desc: "Des particuliers et pro accompagnés au quotidien." },
          { icon: <CheckCircle2 />, val: "1,200+", title: "Nettoyages réalisés", desc: "Interventions effectuées dans tout le Cameroun." },
          { icon: <ShieldCheck />, val: "100%", title: "Engagement sérieux", desc: "Nous travaillons pour un résultat impeccable." }
        ].map((s, idx) => (
          <motion.div 
            key={s.val} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="stat-card"
          >
            <div className="w-12 h-12 bg-brand-bg-wrapper rounded-xl flex items-center justify-center text-brand-primary mb-4">
              {s.icon}
            </div>
            <div className="text-[34px] font-bold tracking-tight leading-none mb-1">{s.val}</div>
            <div className="font-bold text-[15px] mb-2">{s.title}</div>
            <p className="text-[13px] text-brand-text-gray leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Services Header */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-[42px] shadow-card"
      >
        <div className="flex items-center gap-2 text-[12px] text-brand-text-gray uppercase tracking-widest font-bold">
          <SprayCan size={14} /> Services
        </div>
        <h2 className="text-[30px] sm:text-[38px] leading-[1.1] text-brand-text-dark mt-[18px]">
          Des solutions de nettoyage pour maisons et entreprises
        </h2>
        <p className="text-[15px] text-brand-text-gray mt-[14px] max-w-[900px]">
          Nous proposons des services de nettoyage adaptés aux besoins des particuliers, entreprises, commerces et organisations.
        </p>
      </motion.section>

      {/* Services Grid */}
      <section className="grid sm:grid-cols-3 gap-4">
        {[
          { img: localImages.image02, title: "Nettoyage de maison", desc: "Entretien de maisons et appartements." },
          { img: localImages.image03, title: "Nettoyage de bureaux", desc: "Un cadre de travail propre et sain." },
          { img: localImages.image04, title: "Nettoyage approfondi", desc: "Fin de chantier et remises en état." }
        ].map((s, idx) => (
          <motion.div 
            key={s.title} 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative h-[360px] rounded-[28px] sm:rounded-[36px] overflow-hidden group shadow-card"
          >
            <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h3 className="text-xl font-bold mb-2 tracking-tight">{s.title}</h3>
              <p className="text-white/70 text-[13px] mb-4">{s.desc}</p>
              <Link to="/devis" className="text-brand-primary font-bold text-[14px] flex items-center gap-2 group-hover:gap-3 transition-all">
                Réserver <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Process Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-brand-primary rounded-[28px] sm:rounded-[36px] p-8 sm:p-[48px] text-white"
      >
        <div className="flex items-center gap-2 text-[12px] opacity-80 uppercase tracking-widest font-bold mb-4">
          <Workflow size={14} /> Comment ça marche
        </div>
        <h2 className="text-[30px] sm:text-[40px] leading-[1.08] mb-[12px]">
          Un processus simple pour un espace propre
        </h2>
        <p className="opacity-80 text-[15px] max-w-[700px]">
          De la prise de contact à l’intervention, nous rendons le service simple, clair et rapide.
        </p>

        <div className="grid sm:grid-cols-2 gap-x-[64px] gap-y-[36px] mt-[44px]">
          {[
            { n: "01", icon: <CalendarCheck />, t: "Vous nous contactez", d: "Besoin, localisation et type d’espace." },
            { n: "02", icon: <ClipboardCheck />, t: "Nous analysons", d: "Évaluation du matériel et des agents." },
            { n: "03", icon: <SprayCan />, t: "Nous intervenons", d: "Nettoyage soigné par notre équipe pro." },
            { n: "04", icon: <Smile />, t: "Vous profitez", d: "L’espace est propre, frais et prêt." }
          ].map((step, idx) => (
            <motion.div 
              key={step.n} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6"
            >
              <div className="text-[34px] font-bold opacity-90 leading-none">{step.n}</div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    {step.icon}
                  </div>
                  <h4 className="text-lg font-bold tracking-tight">{step.t}</h4>
                </div>
                <p className="text-[14px] opacity-80">{step.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-[48px] shadow-card"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-[42px]">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-brand-text-gray uppercase tracking-widest font-bold mb-2">
              <MessageCircleHeart size={14} /> Témoignages
            </div>
            <h2 className="text-[30px] sm:text-[38px] leading-tight text-brand-text-dark">
              Des clients satisfaits
            </h2>
            <p className="text-brand-text-gray text-[15px] mt-2">
              Nos clients apprécient notre sérieux et la qualité de nos interventions.
            </p>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex gap-0.5 text-yellow-400 mb-1">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
            </div>
            <span className="text-[13px] font-bold text-brand-text-dark">4.8 sur 5 avis clients</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-[18px]">
          {[
            { q: "L’équipe a été ponctuelle, sérieuse et le résultat était très propre.", n: "C. Particulier", r: "Domestique", avatar: localImages.image09 },
            { q: "Nos bureaux sont mieux entretenus depuis que nous faisons appel à eux.", n: "R. Entreprise", r: "Bureaux", avatar: localImages.image01 },
            { q: "Service rapide, bonne communication et travail bien fait.", n: "C. Professionnel", r: "Commerce", avatar: localImages.image02 }
          ].map((t, idx) => (
            <div key={idx} className="bg-white border border-brand-border rounded-card p-8 flex flex-col justify-between hover:border-brand-primary transition-colors cursor-default">
              <p className="text-[14px] text-brand-text-dark leading-relaxed italic mb-8">"{t.q}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-bg-body">
                   <img src={t.avatar} className="rounded-full w-full h-full object-cover" alt={`Client ${idx + 1}`} />
                </div>
                <div>
                   <div className="text-[14px] font-bold">{t.n}</div>
                   <div className="text-[12px] text-brand-text-gray">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Final CTA */}
      <section className="relative h-[430px] rounded-section overflow-hidden bg-brand-secondary group">
        <img 
          src={localImages.image05}
          alt="Clean place" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-[10s]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute left-6 sm:left-[42px] bottom-8 sm:bottom-[44px] max-w-[480px] z-10 p-4 sm:p-0">
          <h2 className="text-[32px] sm:text-[42px] leading-[1.02] text-white">
            Redonnez de la propreté <br/> à vos espaces
          </h2>
          <p className="text-white/85 text-[15px] mt-[16px]">
            Contactez Procleans & Services pour l’entretien de votre maison, bureau ou local professionnel au Cameroun.
          </p>
          <Link to="/devis" className="btn-primary mt-[24px]">
            Demander un devis
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
