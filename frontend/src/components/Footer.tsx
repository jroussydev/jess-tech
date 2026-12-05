import { Link } from "react-router"
import Banniere from "./Banniere";
import VagueSection from "./decorations/VagueSection";
import MetalGradients from "./decorations/MetalGradients";
import { PenTool, Monitor, Wrench, LifeBuoy, BookOpen, Handshake, StarCheck, UserRound, Mail, PhoneCall, MapPinned } from "lucide-react";
import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaGoogle,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative z-20 bg-[#020617] border-t border-slate-800 text-slate-300">
      {/* Vague du header, à cheval sur le bord haut, collée à droite */}
      <VagueSection cote="droite" position="haut" />

      {/* Dégradés métal (invisibles) utilisés par les icônes */}
      <MetalGradients />

      {/* Bloc principal */}
      <div className="w-full px-4 py-10 sm:px-10 lg:px-20">
        {/* Colonnes */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Bloc Jess Tech */}
          <div>
            {/* Même identité que dans la barre de navigation (lien vers l'accueil inclus) */}
            <Banniere variant="footer-compact" />
            <p className="mt-6 max-w-sm leading-7">
              Des solutions web claires, humaines et bien construites.
            </p>
            <div className="mt-4 flex items-center gap-4">
      <a
        href="https://share.google/qAEJEu5MNsabtgnNO"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Voir la fiche Google Business de Jess Tech"
        title="Google Business"
        className="text-xl text-slate-400 transition duration-200 hover:scale-110 hover:text-blue-500"
      >
        <FaGoogle className="fx-metal-icon-fill" />
      </a>

      <a
        href="https://www.linkedin.com/in/jessica-roussy-jesstech"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Voir le profil LinkedIn de Jess Tech"
        title="LinkedIn"
        className="text-xl text-slate-400 transition duration-200 hover:scale-110 hover:text-blue-500"
      >
        <FaLinkedin className="fx-metal-icon-fill" />
      </a>

      <a
        href="https://www.facebook.com/share/1EAwbZ98WK/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Voir la page Facebook de Jess Tech"
        title="Facebook"
        className="text-xl text-slate-400 transition duration-200 hover:scale-110 hover:text-blue-500"
      >
        <FaFacebook className="fx-metal-icon-fill" />
      </a>

      <a
        href="https://github.com/jroussydev"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Voir le profil GitHub de Jess Tech"
        title="GitHub"
        className="text-xl text-slate-400 transition duration-200 hover:scale-110 hover:text-blue-500"
      >
        <FaGithub className="fx-metal-icon-fill" />
      </a>
    </div>
          </div>

          {/* Bloc navigation */}
          <div>
            <h3 className="font-bold text-xl text-blue-500">Navigation</h3>

            <div className="mt-5 flex flex-col gap-2">
              <div className="flex gap-2"><BookOpen className="fx-metal-icon shrink-0" /><Link to="/">Accueil</Link></div>
              <div className="flex gap-2"><Handshake className="fx-metal-icon shrink-0" /><Link to="/services">Services</Link></div>
              <div className="flex gap-2"><StarCheck className="fx-metal-icon shrink-0" /><Link to="/dans-les-coulisses">Réalisations</Link></div>
              <div className="flex gap-2"><UserRound className="fx-metal-icon shrink-0" /><Link to="/a-propos">À propos</Link></div>
              <div className="flex gap-2"><Mail className="fx-metal-icon is-gold shrink-0" /><Link to="/contact">Contact</Link></div>
            </div>
          </div>

          {/* Bloc services */}
          <div>
            <h3 className="font-bold text-xl text-blue-500">Services</h3>

            <div className="mt-5 flex flex-col gap-2">
              <div className="flex gap-2"><PenTool className="fx-metal-icon shrink-0" /><Link to="/services/creation-site-internet">Sites vitrines</Link></div>
              <div className="flex gap-2"><Monitor className="fx-metal-icon shrink-0" /><span>Refonte de site</span></div>
              <div className="flex gap-2"><Wrench className="fx-metal-icon shrink-0" /><Link to="/services/maintenance-site-web">Maintenance</Link></div>
              <div className="flex gap-2"><LifeBuoy className="fx-metal-icon shrink-0" /><Link to="/services/assistance-technique">Assistance technique</Link></div>
            </div>
          </div>

          {/* Bloc contact */}
          <div>
            <h3 className="font-bold text-xl text-blue-500">Contact</h3>

            <div className="mt-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Mail className="fx-metal-icon is-gold shrink-0" />
                <a href="mailto:contact@jesstech.fr">contact@jesstech.fr</a>
              </div>

              <div className="flex items-center gap-3">
                <PhoneCall className="fx-metal-icon is-gold shrink-0" />
                <a href="tel:0767876316">07 67 87 63 16</a>
              </div>

              <div className="flex items-center gap-3">
                <MapPinned className="fx-metal-icon shrink-0" />
                <Link to="/localisation">Basée en France</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Barre du bas */}
        <div className="mt-10 border-t border-slate-800 pt-6">
          <div className="flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
            <p>© 2026 Jess Tech - Tous droits réservés</p>

            <div className="flex gap-2">
              <Link
                to="/mentions-legales"
                className="">Mentions légales</Link>
              <span>|</span>
              <Link
                to="/cgv"
                className="">Conditions Générales de Vente</Link>
              <span>|</span>
              <Link
                to="/politique-de-confidentialite"
                className="">Politique de confidentialité</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}