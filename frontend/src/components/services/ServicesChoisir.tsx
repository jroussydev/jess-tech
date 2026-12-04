import {
  Activity,
  CodeXml,
  LifeBuoy,
  Monitor,
  RefreshCw,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { Link } from "react-router";


type Besoin = {
  title: string;
  description: string;
  service: string;

  link: string;
  icon: LucideIcon;
};

const besoins: Besoin[] = [
  {
    title: "Je n’ai pas encore de site internet.",
    description:
      "Créer un site clair et professionnel pour présenter mon activité et être visible en ligne.",
    service: "Création de site internet",

    link: "/services/creation-site-internet",
    icon: Monitor,
  },
  {
    title: "Mon site existe déjà, mais ne me convient plus.",
    description:
      "Moderniser son apparence, améliorer sa structure ou l’adapter aux usages actuels.",
    service: "Refonte de site internet",
  
    link: "/services/refonte-site",
    icon: RefreshCw,
  },
  {
    title: "J’ai besoin d’une fonctionnalité particulière.",
    description:
      "Développer une application, un espace utilisateur ou un outil adapté à mon projet.",
    service: "Développement web sur mesure",

    link: "/services/developpement-sur-mesure",
    icon: CodeXml,
  },
  {
    title: "Je souhaite confier le suivi de mon site.",
    description:
      "Assurer les mises à jour, les sauvegardes, les corrections et son bon fonctionnement.",
    service: "Maintenance de site web",

    link: "/services/maintenance-site-web",
    icon: Wrench,
  },
  {
    title: "Mon site rencontre un problème.",
    description:
      "Identifier l’origine d’un dysfonctionnement avant de choisir la solution adaptée.",
    service: "Diagnostic technique",

    link: "/services/diagnostic-technique",
    icon: Activity,
  },
  {
    title: "J’ai besoin d’un accompagnement ponctuel.",
    description:
      "Être aidé pour comprendre, configurer ou débloquer un outil lié à mon activité.",
    service: "Assistance technique",

    link: "/services/assistance-technique",
    icon: LifeBuoy,
  },
];

export default function ServicesChoisir() {
  return (
    <section
      id="choisir-service"
      className="section-light section-fade-hero section-spacing scroll-mt-20"
    >
      <div className="site-container">
        {/* Introduction */}
        <div className="section-intro max-w-3xl">
          <p className="section-label">
            Trouver la bonne solution
          </p>

          <h2>
            Quel est votre{" "}
            <span className="text-gradient-blue">
              besoin
            </span>{" "}
            ?
          </h2>

          <p>
            Vous n’avez pas besoin de connaître le nom exact de la prestation.
            Choisissez simplement la situation qui se rapproche le plus de
            votre projet.
          </p>
        </div>

        {/* Services */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {besoins.map(
            ({
              title,
              description,
              service,
              link,
              icon: Icon,
            }) => (
<Link
  key={service}
  to={link}
  className="
    fx-neon
    service-card-bg
    svc-card
    group
    relative
    min-w-0
    overflow-hidden
    rounded-2xl
  "
>
  {/* En-tête : icône à gauche, nom du service à droite */}
  <div className="svc-head">
    <div className="svc-icon">
      <Icon className="h-6 w-6" aria-hidden="true" />
    </div>

    <span className="svc-tag">{title}</span>
  </div>

  {/* Bloc principal, poussé en bas */}
  <div className="svc-main">
    <h3 className="!m-0 text-slate-200">{service}</h3>

    {/* Description repliée, dépliée au survol */}
    <div className="svc-more">
      <div>
        <p className="!mt-3 text-slate-300">{description}</p>
      </div>
    </div>

    {/* Appel à l'action */}
    <div className="svc-cta">
      <span className="svc-cta-label">Découvrir</span>
      <img
        src="/decorations/fleche.png"
        alt=""
        aria-hidden="true"
        className="h-9 w-20 shrink-0 object-contain"
      />
    </div>
  </div>
</Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}