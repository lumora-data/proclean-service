import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, MapPin, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-card bg-brand-secondary text-white p-8 sm:p-[48px] sm:pb-[28px] relative overflow-hidden shadow-soft">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-[48px] relative z-10">
        {/* Brand Column */}
        <div className="space-y-6">
          <Link to="/" className="font-display text-[22px] font-semibold tracking-[-0.02em] text-white">
            Procleans & Services
          </Link>
          <p className="text-[14px] text-white/60 leading-relaxed max-w-[280px]">
            Service de nettoyage et d’entretien pour particuliers, entreprises et locaux professionnels au Cameroun.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com/procleansServices" className="text-white/40 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
            <a href="https://wa.me/237678162390" className="text-white/40 hover:text-white transition-colors">
              <MessageCircle size={20} />
            </a>
            <a href="mailto:pcleanscmr@gmail.com" className="text-white/40 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Links Columns */}
        {[
          {
            title: "Navigation",
            links: [
              { l: "Accueil", h: "/" },
              { l: "Services", h: "/services" },
              { l: "Réalisations", h: "/realisations" },
              { l: "À propos", h: "/about" },
              { l: "Devis", h: "/devis" },
              { l: "Contact", h: "/contact" }
            ]
          },
          {
            title: "Nos services",
            links: [
              { l: "Nettoyage maison", h: "/services" },
              { l: "Nettoyage bureaux", h: "/services" },
              { l: "Nettoyage approfondi", h: "/services" },
              { l: "Après travaux", h: "/services" }
            ]
          },
          {
            title: "Contact",
            links: [
              { l: "Téléphone", h: "tel:+237678162390" },
              { l: "WhatsApp", h: "https://wa.me/237678162390" },
              { l: "Email", h: "mailto:pcleanscmr@gmail.com" },
              { l: "Facebook", h: "https://facebook.com/procleansServices" }
            ]
          }
        ].map((col) => (
          <div key={col.title}>
            <h3 className="font-bold text-[14px] mb-6 white">{col.title}</h3>
            <ul className="space-y-4">
              {col.links.map((link) => (
                <li key={link.l}>
                  {link.h.startsWith('http') || link.h.startsWith('tel') || link.h.startsWith('mailto') ? (
                    <a href={link.h} className="text-[13px] text-white/50 hover:text-white transition-colors">{link.l}</a>
                  ) : (
                    <Link to={link.h} className="text-[13px] text-white/50 hover:text-white transition-colors">{link.l}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Big Background Text */}
      <div className="absolute left-0 right-0 bottom-[-20px] text-center select-none pointer-events-none z-0 hidden sm:block">
        <span className="text-[150px] font-extrabold tracking-[-0.08em] opacity-[0.14] leading-none uppercase">
          PROCLEANS
        </span>
      </div>

      <div className="mt-[80px] pt-[22px] border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10 text-[11px] text-white/40 font-medium">
        <p>© {currentYear} Procleans & Services. Tous droits réservés.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Confidentialité</a>
          <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
