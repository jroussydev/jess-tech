import { Link } from "react-router";

type Variant = "header" | "footer-compact" | "footer" | "banniere";

type BanniereProps = {
  variant?: Variant;
};

/* Tailles de chaque élément selon la variante */
const tailles: Record<
  Variant,
  { logo: string; titre: string; trait: string; sousTitre: string }
> = {
  // Barre de navigation
  header: {
    logo: "h-12 w-12",
    titre: "text-xl",
    trait: "my-1 w-20",
    sousTitre: "text-xs leading-tight text-white/80",
  },
  // Pied de page : même identité que le header, un cran plus grande
  "footer-compact": {
    logo: "h-16 w-16",
    titre: "text-2xl",
    trait: "my-1.5 w-24",
    sousTitre: "text-sm leading-tight text-white/80",
  },
  footer: {
    logo: "h-20 w-20",
    titre: "text-3xl",
    trait: "my-4 h-0.5 w-36",
    sousTitre: "text-lg font-semibold text-white",
  },
  banniere: {
    logo: "h-56 w-56",
    titre: "text-7xl",
    trait: "my-4 h-0.5 w-36",
    sousTitre: "text-lg font-semibold text-white",
  },
};

export default function Banniere({ variant = "header" }: BanniereProps) {
  const t = tailles[variant];
  const isBanniere = variant === "banniere";
  const avecServices = variant === "footer" || isBanniere;

  const contenu = (
    <div className="flex items-center gap-4">
      <img src="/logo/logo_jesstech.webp" alt="" className={t.logo} />

      <div>
        {isBanniere && (
          <p className="mb-2 text-sm font-semibold tracking-[0.32em] text-[#E9C46A]">
            JESSTECH.FR
          </p>
        )}

        <p className={`font-titre font-title italic leading-none text-white ${t.titre}`}>
          Jess <span className="text-[#2E7BFF]">Tech</span>
        </p>

        <div
          aria-hidden="true"
          className={`h-px bg-[linear-gradient(90deg,#9A6B22,#F3D58A_40%,#D4A24C_70%,transparent)] shadow-[0_0_6px_#D4A24C88] ${t.trait}`}
        />

        <p className={t.sousTitre}>
          Développeuse web <span className="text-[#E9C46A]">&amp;</span> assistante technique
        </p>

        {avecServices && (
          <p className="mt-2 text-sm tracking-wide text-[#B9C6E4]">
            Sites vitrines · Refonte · Maintenance · Assistance
          </p>
        )}
      </div>
    </div>
  );

  // Header et footer : tout le bloc est un lien vers l'accueil
  if (isBanniere) return contenu;
  return (
    <Link to="/" aria-label="Jess Tech, retour à l'accueil">
      {contenu}
    </Link>
  );
}
