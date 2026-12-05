import { Headset, MessageCircle, Shield } from "lucide-react";
import { Link } from "react-router";
import VagueHero from "../decorations/VagueHero";
import BulleSaison from "../ambiance/BulleSaison";

const qualities = [
  {
    title: "À l’écoute",
    description: "Vos besoins compris et expliqués clairement.",
    icon: Headset,
  },
  {
    title: "Sérieuse & fiable",
    description: "Des solutions claires, durables et maintenables.",
    icon: Shield,
  },
  {
    title: "Transparente",
    description: "Une communication simple, sans jargon inutile.",
    icon: MessageCircle,
  },
];

export default function Hero() {
  return (
    <section className="hero section-dark">
      {/* Visuel du Hero */}
{/* Visuel mobile / tablette */}
<div className="hero__visual-mobile">
  <div className="hero__visual-mobile-mask">
    <img
      src="/home/gerante-de-jess-tech-de-dos.webp"
      alt=""
      aria-hidden="true"
      className="hero__visual-mobile-image"
    />
  </div>
</div>

{/* Visuel desktop */}
<div className="hero__visual">
  <div className="hero__visual-mask">
    <img
      src="/home/gerante-de-jess-tech-de-dos.webp"
      alt=""
      aria-hidden="true"
      className="hero__visual-image"
    />
  </div>
</div>

      {/* Bulle d'accueil saisonnière (lucioles, feu d'artifice…) */}
      <BulleSaison />

      <div className="hero__container">
        <div className="hero__layout">
          <div className="hero__content">
            {/* Badge */}
            <p className="section-label">
              <span className="glitter-band glitter-band--underline">JESS TECH</span>
            </p>

            {/* Titre */}
<h1 className="hero__title mt-6">
  Des <span className="text-gradient-gold">solutions</span> web propres,
  <span className="text-gradient-blue"> utiles </span>
  et
  <span className="text-gradient-blue">
    {" "}
    bien construites
  </span>
</h1>

            {/* Description */}
            <p className="hero__description text-slate-300">
              Développeur web freelance{" "}
              <Link
                to="/localisation"
                className="font-semibold fx-metal"
              >
                basé dans l&apos;Aisne
              </Link>{" "}
              : j&apos;accompagne particuliers, artisans, associations et petites
              entreprises dans la{" "}
              <Link
                to="/services/creation-site-internet"
                className="font-semibold fx-metal"
              >
                création de sites web
              </Link>{" "}
              et leurs besoins techniques.
            </p>

            {/* Actions */}
            <div className="hero__actions">
              <Link to="/contact" className="btn-primary btn-gold">
                Demander un devis
              </Link>

              <Link to="/services" className="btn-secondary">
                Découvrir mes services
              </Link>
            </div>

            {/* Qualités */}
            <div className="hero__cards grid-cols-3">
              {qualities.map(({ title, description, icon: Icon }) => (
                <article key={title} className="hero__card">
                  <div className="hero__card-heading">

  {/* Icône */}
  <div
    className="
      hero__card-icon
      h-8
      w-8
      shrink-0
      items-center
      justify-center
      rounded-lg
      border
      border-blue-500/30
      text-blue-500

      md:h-9
      md:w-9

      lg:h-10
      lg:w-10
      lg:rounded-xl
    "
  >
    <Icon
      className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6"
      aria-hidden="true"
    />
  </div>

  {/* Titre */}
  <h2 className="hero__card-title font-semibold">
    <span className="glitter-band">{title}</span>
  </h2>
</div>

{/* Description */}
<p className="hero__card-description text-slate-400">
  {description}
</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Vague décorative (commune à toutes les pages pour l’instant) */}
        <VagueHero />
      </div>
    </section>
  );
}