import {
  User,
  FileText,
  Pencil,
  Clock,
  Users,
  Shield,
  Database,
  Mail,
} from "lucide-react";
import { createMeta } from "../../seo/createMeta";
import AvecVague from "../../components/decorations/AvecVague";

export function meta() {
  return createMeta({
    title: "Conditions générales de vente | Jess Tech",
    description:
      "Conditions générales de vente des prestations Jess Tech : devis, tarifs, délais, paiement et modalités de réalisation des projets web.",
    path: "/cgv",
  });
}

export default function Cgv() {
const sections = [
  {
    icon: User,
    title: "1. Présentation de l'entreprise",
    content: (
      <>
        <p>Les présentes conditions générales de vente (CGV) s'appliquent aux prestations de <strong>Jessica Roussy, entrepreneur individuel (EI)</strong> exerçant sous le nom commercial <strong>Jess Tech</strong> :</p>
        <p>• Entreprise individuelle</p>
        <p className="mt-4">
          • <strong>Adresse :</strong> 3 rue de la gare, 02160 Beaurieux
        </p>
        <p className="mt-4">
          • <strong>SIREN :</strong> 802 112 854 — <strong>SIRET :</strong> 802 112 854 000 20
        </p>
        <p className="mt-4">
          • <strong>E-mail :</strong> contact@jesstech.fr — <strong>Téléphone :</strong> 07 67 87 63 16
        </p>
        <p className="mt-4">
          • <strong>TVA non applicable</strong>, <em>article 293 B du Code général des impôts</em>
        </p>
        <p>• <strong>Assurance responsabilité civile professionnelle :</strong> Orus</p>
        <p>Dans ces CGV, <strong>« Jess Tech »</strong> désigne le prestataire et <strong>« le client »</strong> la personne, l'entreprise, l'association ou l'organisme public qui commande une prestation.</p>
      </>
    ),
  },

  {
    icon: FileText,
    title: "2. Objet et champ d'application",
    content: (
      <>
        <p>
          Jess Tech réalise des prestations de création et de refonte de sites internet, de maintenance, de développement sur mesure, d'assistance technique et de conseil.
        </p>
        <p>Les présentes CGV <strong>s'appliquent à toute commande</strong>. Elles prévalent sur tout autre document du client, sauf accord écrit contraire. Les <strong>conditions particulières figurant sur le devis</strong> (contenu, prix, délais, nombre de modifications) complètent les CGV et <strong>l'emportent sur elles</strong> en cas de différence.</p>
        <p>Les CGV sont communiquées avec chaque devis et consultables sur jesstech.fr/cgv. <strong>La version applicable est celle en vigueur à la date de signature du devis.</strong></p>
      </>
    ),
  },

  {
    icon: Pencil,
    title: "3. Devis et commande",
    content: (
      <>
        <p>
          Chaque prestation fait l'objet d'un <strong>devis gratuit</strong>, qui précise la nature et le contenu de la prestation, le prix, les modalités de paiement et les délais estimés. Le devis est <strong>valable 30 jours</strong>, sauf autre durée indiquée.
        </p>
        <p>
          La commande est <strong>ferme à la réception du devis signé</strong> (mention <em>« Bon pour accord »</em>, date, signature) ou de son acceptation écrite par e-mail, et, sauf mention contraire, <strong>à l'encaissement de l'acompte</strong>. Pour un organisme public, <strong>le devis signé par l'autorité compétente vaut bon de commande</strong>.
        </p>

        <p className="mt-4">
          Toute prestation non prévue au devis fait l'objet d'un <strong>devis complémentaire</strong>.
        </p>
      </>
    ),
  },

  {
    icon: Pencil,
    title: "4. Prix et paiement",
    content: (
      <>
        <p>
          Les prix sont indiqués en euros, nets : <strong>TVA non applicable</strong>, <em>article 293 B du CGI</em>. Le prix ferme est celui du devis accepté.
        </p>
        <p>
          Sauf mention contraire sur le devis :
        </p>

        <p className="mt-4">
          • un <strong>acompte de 30 %</strong> du montant total est facturé à la commande et <strong>réglé avant le démarrage des travaux</strong> ;
          <br/>
          • le <strong>solde</strong> est facturé à la fin de la prestation et <strong>réglé avant la mise en ligne du site et la remise des accès</strong> (identifiants, fichiers) ;
          <br/>
          • les factures sont payables <strong>par virement bancaire</strong> à la date d'échéance indiquée, <strong>au plus tard 30 jours après leur date d'émission</strong> ; <strong>aucun escompte</strong> n'est accordé pour paiement anticipé.
        </p>
        <p><strong>Organismes publics :</strong> aucun acompte n'est demandé. La prestation est <strong>payée après service fait</strong>, par <em>mandat administratif</em>, dans un délai de <strong>30 jours à réception de la facture déposée sur Chorus Pro</strong>.</p>
        <p>Une prestation de <strong>maintenance ou d'abonnement</strong> est facturée selon la périodicité prévue au devis ou au contrat de maintenance.</p>
      </>
    ),
  },

  {
    icon: Database,
    title: "5. Retard de paiement",
    content: (
      <>
        <p>
          <strong>Clients professionnels et organismes :</strong> tout retard de paiement entraîne <strong>de plein droit</strong>, dès le lendemain de la date d'échéance et sans rappel préalable, des <strong>pénalités calculées au taux de trois fois le taux d'intérêt légal</strong>, ainsi qu'une <strong>indemnité forfaitaire pour frais de recouvrement de 40 €</strong> (<em>articles L441-10 et D441-5 du Code de commerce</em>). Pour les organismes publics s'appliquent les intérêts moratoires et l'indemnité prévus par le <em>Code de la commande publique</em>.
        </p>
        <p>
          <strong>Clients particuliers :</strong> après une mise en demeure restée sans effet, les sommes dues portent <strong>intérêt au taux légal</strong>.
        </p>
        <p>
          Dans tous les cas, Jess Tech peut <strong>suspendre la prestation en cours jusqu'au paiement complet</strong> des sommes dues, après en avoir informé le client par écrit. Les délais sont alors prolongés d'autant.
        </p>
      </>
    ),
  },

  {
    icon: Clock,
    title: "6. Droit de rétractation",
    content: (
      <>
        <p>
          <strong>Qui en bénéficie :</strong> le client particulier qui conclut le contrat <strong>à distance</strong> (e-mail, téléphone, site) ou <strong>hors établissement</strong> (par exemple chez lui). En bénéficie aussi le client professionnel qui <strong>emploie cinq salariés au plus</strong>, lorsque le contrat est conclu hors établissement et que la création d'un site <strong>n'entre pas dans le champ de son activité principale</strong> (<em>article L221-3 du Code de la consommation</em>).
        </p>

        <p className="mt-4">
          <strong>Délai : 14 jours à compter de la conclusion du contrat</strong>, c'est-à-dire de la signature du devis. Le client exerce ce droit en envoyant, avant la fin du délai, <strong>le formulaire de rétractation joint aux CGV</strong> ou toute déclaration écrite dénuée d'ambiguïté à contact@jesstech.fr. Jess Tech <strong>rembourse les sommes versées au plus tard 14 jours</strong> après réception de la rétractation, par le même moyen de paiement.
        </p>
        <p><strong>Démarrage avant la fin du délai :</strong> les travaux ne commencent pendant le délai de rétractation que si le client <strong>le demande expressément par écrit</strong>. S'il se rétracte ensuite, il <strong>paie un montant proportionnel au travail déjà réalisé</strong> (<em>article L221-25</em>). Si la prestation est <strong>entièrement exécutée avant la fin du délai</strong>, avec son accord exprès et sa reconnaissance de la perte de son droit, le client <strong>ne peut plus se rétracter</strong> (<em>article L221-28, 1°</em>).</p>
        <p>Le droit de rétractation <strong>ne s'applique pas</strong> aux autres clients professionnels, ni aux contrats signés dans les locaux de Jess Tech.</p>
      </>
    ),
  },

  {
    icon: Users,
    title: "7. Délais et collaboration",
    content: (
      <>
        <p>
          Les délais du devis sont <strong>indicatifs</strong>. Ils courent à partir de <strong>l'encaissement de l'acompte et de la réception des contenus</strong> nécessaires. Ils sont prolongés en cas de retard du client (contenus, réponses, validations) ou d'événement extérieur à Jess Tech.
        </p>

        <p className="mt-4">
          Le client s'engage à répondre dans un délai raisonnable et à désigner un interlocuteur. <strong>Sans réponse pendant plus de 30 jours</strong> malgré une relance écrite, Jess Tech peut considérer <strong>le projet comme suspendu</strong> (article 17).
        </p>
      </>
    ),
  },

  {
    icon: Database,
    title: "8. Contenus fournis par le client",
    content: (
      <>
        <p>
          Le client fournit les textes, images, logos, vidéos et informations nécessaires, dans les formats convenus. Il <strong>garantit qu'il détient les droits sur ces contenus</strong> et qu'ils respectent la loi, et <strong>il en assume seul la responsabilité</strong>. Il garantit Jess Tech contre toute réclamation d'un tiers à leur sujet.
        </p>

        <p className="mt-4">
          Les images, polices ou extensions achetées pour le projet sont soit fournies par le client, soit <strong>refacturées au prix coûtant avec son accord préalable</strong>.
        </p>
      </>
    ),
  },

  {
    icon: Pencil,
    title: "9. Validation, livraison et garantie",
    content: (
      <>
        <p>
          Une phase de <strong>validation (recette)</strong> précède la livraison. Le <strong>nombre de séries de modifications incluses est fixé par le devis</strong> ; les demandes supplémentaires font l'objet d'un devis complémentaire. <strong>Sans remarque écrite du client dans les 15 jours</strong> suivant la présentation de la version finale, celle-ci est <strong>considérée comme validée</strong>.
        </p>

        <p className="mt-4">
          La livraison (mise en ligne et remise des accès) intervient <strong>après validation et paiement complet</strong>.
        </p>
        <p>
          Les anomalies imputables à Jess Tech, <strong>signalées par écrit dans les 30 jours suivant la livraison</strong>, sont <strong>corrigées sans frais</strong>. Cette garantie <strong>ne couvre pas</strong> les modifications faites par le client ou un tiers, les mises à jour d'extensions ou de l'hébergeur, ni les évolutions demandées après livraison. Elle s'ajoute aux <em>garanties légales</em> dont bénéficie le client particulier.
        </p>
      </>
    ),
  },

  {
    icon: Shield,
    title: "10. Propriété intellectuelle",
    content: (
      <>
        <p>
          10.1 <strong>Jusqu'au paiement complet du prix, Jess Tech reste titulaire de tous les droits</strong> sur les créations réalisées. Le client peut les consulter et les tester, mais <strong>pas les exploiter</strong>.
        </p>

        <p className="mt-4">
          10.2 <strong>À compter du paiement complet, Jess Tech cède au client les droits patrimoniaux d'auteur</strong> sur les éléments créés spécifiquement pour lui (maquettes, graphisme, code et mise en page propres au projet), dans les conditions suivantes :
        </p>
        <p>
          • <strong>droits cédés :</strong> reproduction, représentation et adaptation (le client peut faire modifier son site par un autre prestataire) ;<br/>• <strong>destination :</strong> exploitation du site internet du client et de ses supports de communication liés à son activité ;<br/>• <strong>territoire :</strong> le monde entier, le site étant accessible en ligne ;<br/>• <strong>durée :</strong> toute la durée légale de protection du droit d'auteur ;<br/>• <strong>prix :</strong> la cession est comprise dans le prix du devis.
        </p>
        <p>10.3 <strong>Restent exclus de la cession :</strong></p>
        <p>
          • les logiciels, thèmes, extensions, bibliothèques, polices et images <strong>de tiers</strong> (par exemple WordPress), qui restent soumis à <strong>leur propre licence</strong> ;<br/>• les <strong>outils, méthodes, savoir-faire et éléments génériques de Jess Tech</strong>, réutilisés d'un projet à l'autre : le client en reçoit une <em>licence d'utilisation non exclusive, gratuite et sans limite de durée</em>, pour son site uniquement.
        </p>
        <p>10.4 Le client <strong>conserve tous ses droits sur les contenus qu'il fournit</strong> (article 8).</p>
        <p>10.5 <em>Droit moral</em> : Jess Tech peut faire figurer une mention discrète <em>« Site réalisé par Jess Tech »</em> en pied de page. Le client peut demander qu'elle soit retirée.</p>
      </>
    ),
  },

  {
    icon: Database,
    title: "11. Hébergement, nom de domaine et accès",
    content: (
      <>
        <p>
          Le nom de domaine et l'hébergement sont <strong>souscrits au nom du client, qui en reste propriétaire</strong> et en paie les abonnements. Si Jess Tech les souscrit pour le compte du client, elle les lui <strong>refacture au prix coûtant</strong> et les lui <strong>transfère sur simple demande</strong>, une fois les sommes dues réglées.
        </p>
        <p>
          À la livraison, Jess Tech <strong>remet au client l'ensemble des accès</strong> (administration du site, hébergement, nom de domaine) et les fichiers du site. Le client est ensuite <strong>responsable de la confidentialité de ses identifiants</strong>.
        </p>
        <p>
          Jess Tech <strong>n'est pas responsable</strong> des pannes, interruptions ou pertes de données chez l'hébergeur, le registraire ou tout autre prestataire tiers.
        </p>
      </>
    ),
  },

  {
    icon: Database,
    title: "12. Maintenance et sauvegardes",
    content: (
      <>
        <p>
          <strong>La livraison n'inclut pas la maintenance.</strong> Les mises à jour, la surveillance, les sauvegardes régulières et les petites évolutions font l'objet d'un <strong>devis ou d'un contrat de maintenance distinct</strong>, qui précise son contenu, son prix, sa durée et ses conditions de résiliation.
        </p>

        <p className="mt-4">
          <strong>Sans contrat de maintenance, le client assure lui-même les mises à jour et les sauvegardes</strong> de son site. Jess Tech conserve une copie des fichiers du projet <strong>pendant 3 mois après la livraison</strong>, sans garantie au-delà.
        </p>
      </>
    ),
  },

  {
    icon: Database,
    title: "13. Données personnelles",
    content: (
      <>
        <p>
          <strong>Données du client :</strong> Jess Tech traite les données de ses clients (nom, coordonnées, échanges, factures) pour gérer les devis, la prestation, la facturation et ses obligations comptables. Les détails (durées de conservation, droits d'accès, de rectification et d'effacement) figurent dans la <strong>politique de confidentialité</strong> : jesstech.fr/politique-de-confidentialite.
        </p>
        <p>
          <strong>Données du site du client :</strong> quand Jess Tech crée, héberge ou maintient un site qui recueille des données (formulaire de contact, inscriptions, comptes), <strong>le client reste responsable de ces données</strong> et Jess Tech agit comme <strong>sous-traitant</strong> (<em>article 28 du RGPD</em>). Jess Tech s'engage alors à :
        </p>
        <p>
          • ne traiter ces données <strong>que pour la prestation et sur les instructions du client</strong> ;<br/>• en garantir la <strong>confidentialité</strong> et prendre des <strong>mesures de sécurité adaptées</strong> ;<br/>• informer le client des prestataires techniques utilisés (hébergeur, outils) ;<br/>• l'aider à répondre aux demandes des personnes concernées et le <strong>prévenir sans tarder de toute violation de données</strong> ;<br/>• <strong>supprimer ou restituer ces données à la fin de la prestation</strong>, au choix du client.
        </p>
        <p>Le client reste chargé de <strong>ses propres obligations</strong> (mentions légales, politique de confidentialité et bandeau cookies de son site). Jess Tech peut l'y aider dans le cadre d'un devis.</p>
      </>
    ),
  },

  {
    icon: FileText,
    title: "14. Références",
    content: (
      <>
        <p>
          Jess Tech peut <strong>présenter le site réalisé comme référence</strong> (nom du client, captures d'écran, lien) sur son site et ses réseaux professionnels. Le client peut <strong>s'y opposer par écrit avant la livraison</strong>, ou <strong>demander le retrait d'une référence à tout moment</strong>.
        </p>
      </>
    ),
  },

  {
    icon: Clock,
    title: "15. Prestations gratuites",
    content: (
      <>
        <p>
          Une prestation réalisée <strong>à titre gratuit</strong> (bénévolat, partenariat, lot offert) fait l'objet d'une <strong>convention écrite propre</strong>, qui précise son contenu, sa durée, la valeur de la prestation et les droits cédés. <strong>Cette convention prévaut sur les présentes CGV</strong>, qui s'appliquent pour tout ce qu'elle ne prévoit pas.
        </p>
      </>
    ),
  },

  {
    icon: Shield,
    title: "16. Responsabilité",
    content: (
      <>
        <p>
          Jess Tech est tenue d'une <em>obligation de moyens</em> : elle met en œuvre tout son savoir-faire pour réaliser la prestation, <strong>sans pouvoir garantir un résultat commercial</strong> (trafic, position dans les moteurs de recherche, chiffre d'affaires).
        </p>
        <p>
          Elle <strong>n'est pas responsable</strong> des dommages causés par les contenus du client, par une utilisation non conforme du site, par une intervention du client ou d'un tiers, ni par les défaillances des prestataires tiers (hébergeur, registraire, extensions).
        </p>
        <p>Avec un client professionnel, la responsabilité de Jess Tech est <strong>limitée aux dommages directs et plafonnée au montant payé pour la prestation concernée</strong>. Avec un client particulier, ces limitations s'appliquent dans les limites permises par le <em>Code de la consommation</em>.</p>
      </>
    ),
  },

  {
    icon: Users,
    title: "17. Suspension et résiliation",
    content: (
      <>
        <p>
          <strong>Suspension :</strong> si le client ne répond pas ou ne transmet pas les éléments demandés <strong>pendant plus de 30 jours malgré une relance écrite</strong>, le projet est suspendu. Sa reprise dépend des disponibilités de Jess Tech et peut nécessiter un nouveau calendrier, voire un <strong>devis actualisé après 3 mois de suspension</strong>.
        </p>
        <p><strong>Arrêt à la demande du client :</strong> le client peut mettre fin à la prestation par écrit. Il <strong>paie alors les travaux réalisés</strong> jusqu'à la date de sa demande, au prorata du devis. <strong>L'acompte versé s'impute sur ce montant</strong> ; le trop-perçu éventuel lui est remboursé dans les 30 jours. Les droits de l'article 10 <strong>ne sont cédés que sur les éléments payés</strong>.</p>
        <p><strong>Manquement grave :</strong> si l'une des parties ne respecte pas une obligation essentielle (paiement, transmission des contenus, réalisation de la prestation), l'autre peut <strong>résilier le contrat</strong> par lettre recommandée ou e-mail avec accusé de réception, <strong>15 jours après une mise en demeure restée sans effet</strong>.</p>
      </>
    ),
  },

  {
    icon: Shield,
    title: "18. Abandon du projet",
    content: (
      <>
        <p>
          <strong>Sans aucune nouvelle du client pendant 6 mois après la suspension</strong>, le projet est <strong>considéré comme abandonné</strong>. Les travaux réalisés sont facturés dans les conditions de l'article 17.
        </p>
      </>
    ),
  },

  {
    icon: Mail,
    title: "19. Force majeure",
    content: (
      <>
        <p>Aucune des parties n'est responsable d'un retard ou d'une inexécution causés par un événement de <em>force majeure</em> au sens de l'<em>article 1218 du Code civil</em> (événement imprévisible, irrésistible et extérieur). Les obligations sont <strong>suspendues pendant sa durée</strong>. <strong>Au-delà de 60 jours, chaque partie peut mettre fin au contrat</strong>, les travaux réalisés restant dus.</p>
      </>
    ),
  },

  {
    icon: Mail,
    title: "20. Réclamations et médiation de la consommation",
    content: (
      <>
        <p>Toute réclamation est <strong>d'abord adressée par écrit à contact@jesstech.fr</strong>. Jess Tech s'engage à y répondre et à rechercher une solution amiable.</p>
        {/* À décommenter après l'adhésion à la SMP (30 € TTC pour 3 ans), avant le premier devis à un particulier.
            Penser aussi à ajouter le médiateur dans les mentions légales.
        <p><strong>Client particulier :</strong> en cas d'échec de cette démarche, le client peut <strong>recourir gratuitement au médiateur de la consommation</strong> dont relève Jess Tech, <strong>dans un délai d'un an à compter de sa réclamation écrite</strong> :</p>
        <p>• <strong>Médiateur :</strong> La Médiation Professionnelle – Médiateur de la consommation (SMP)<br/>• <strong>Adresse :</strong> 5 rue Salvaing, 12000 Rodez<br/>• <strong>Site internet :</strong> www.mediateur-consommation-smp.fr (demande en ligne : rubrique « Demander une médiation »)</p>
        */}
      </>
    ),
  },

  {
    icon: Mail,
    title: "21. Droit applicable et litiges",
    content: (
      <>
        <p>Les présentes CGV sont soumises au <strong>droit français</strong>. À défaut d'accord amiable, le litige est porté devant les juridictions compétentes. <strong>Avec un client professionnel, le tribunal compétent est celui du ressort du domicile professionnel de Jess Tech.</strong></p>
      </>
    ),
  },

  {
    icon: Mail,
    title: "Annexe. Formulaire de rétractation",
    content: (
      <>
        <p><em>À compléter et renvoyer uniquement si vous souhaitez vous rétracter (article 6).</em></p>
        <p>À l'attention de <strong>Jess Tech, Jessica Roussy, 3 rue de la gare, 02160 Beaurieux</strong>, contact@jesstech.fr :</p>
        <p>Je vous notifie par la présente <strong>ma rétractation du contrat</strong> portant sur la prestation de services ci-dessous :</p>
        <p>• Devis n° … signé le …<br/>• Nom du client : …<br/>• Adresse du client : …<br/>• Date : …<br/>• Signature (en cas d'envoi sur papier) : …</p>
      </>
    ),
  },
];

return (
  <main className="relative overflow-hidden">
    {/* Hero */}
    <section className="bg-slate-950 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h1 className="text-4xl font-black text-white sm:text-5xl">
          Conditions Générales de Vente
        </h1>

        <p className="mt-6 text-sm text-slate-300">
          Accueil <span className="mx-2 text-slate-500">›</span>
          <span className="text-blue-400">CGV</span>
        </p>
      </div>
    </section>

    {/* Contenu */}
    <AvecVague cote="droite">
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-10">
          {sections.map((section, index) => {
            const Icon = section.icon;

            return (
              <div key={section.title}>
                <div className="grid gap-8 md:grid-cols-[80px_1fr]">
                  <div className="flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                      <Icon className="h-7 w-7 text-blue-600" />
                    </div>
                  </div>

                  <div>
                    <h2 className="mb-4 text-2xl font-bold text-slate-900">
                      {section.title}
                    </h2>

                    <div className="space-y-4 leading-8 text-slate-600">
                      {section.content}
                    </div>
                  </div>
                </div>

                {index !== sections.length - 1 && (
                  <hr className="mt-10 border-slate-200" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
    </AvecVague>
  </main>
);

}

