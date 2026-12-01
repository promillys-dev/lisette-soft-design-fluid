import { Blob } from "@/components/ui/blob";
import { Icon } from "@/components/ui/icones";
import { Lien } from "@/components/ui/lien";
import { actualites, revueDePresse } from "@/lib/content";
import type { Forme } from "@/lib/formes";
import { cn, vars } from "@/lib/utils";

const TACHES = ["a", "c", "b", "d"] as const;

/**
 * Bloc 10 · Actualités et revue de presse : le fil d'actualités à gauche, les parutions à droite.
 * Tant qu'aucune parution n'est saisie (lib/content.ts), le fil prend toute la largeur.
 */
export function Actualites({ forme }: { forme: Forme }) {
  return (
    <section className="actualites bande bande--ivoire" id="actualites">
      <Blob nom="brume" etat={1} className="actualites__nappe" parallaxe={-0.08} />
      <div className={cn("wrap actualites__grille", revueDePresse.length === 0 && "actualites__grille--seule")}>
        <div className="actualites__fil">
          <div className="reveal">
            <p className="surtitre">Au fil des semaines</p>
            <h2 className="h2">
              Actualités<span className="point">.</span>
            </h2>
            <p className="chapo">
              Inaugurations, rencontres institutionnelles, prises de parole, vie des usines. Suivez ce qui se
              construit, au fil des semaines.
            </p>
          </div>
          <ul className="fil">
            {actualites.map((actualite, i) => (
              <li className="reveal" key={actualite.titre} style={vars({ "--i": i })}>
                <div className="fil__date">
                  <Blob nom={TACHES[i]} etat={2} className="fil__tache" morph={forme === "fluide"} />
                  <b>{actualite.jour}</b>
                  <span>{actualite.periode}</span>
                </div>
                <div>
                  <span className={cn("etiquette", actualite.or && "etiquette--or")}>{actualite.etiquette}</span>
                  <h3>{actualite.titre}</h3>
                </div>
              </li>
            ))}
          </ul>
          <div className="suite suite--gauche reveal">
            <Lien forme={forme} vers={{ page: "salle-de-presse" }} className="btn">
              Entrer dans la Salle de presse
              <Icon name="arrow" />
            </Lien>
          </div>
        </div>

        {revueDePresse.length > 0 && (
          <div>
            <div className="reveal">
              <p className="surtitre">Revue de presse</p>
              <h2 className="h2">
                Ils en parlent<span className="point">.</span>
              </h2>
              <p className="chapo">
                La presse nationale et internationale suit notre aventure industrielle. Retrouvez ici les articles,
                reportages et émissions qui lui sont consacrés.
              </p>
            </div>
            <ul className="parutions">
              {revueDePresse.map((parution, i) => (
                <li className="reveal" key={parution.url} style={vars({ "--i": i })}>
                  <div>
                    <h3>
                      <Lien forme={forme} vers={{ url: parution.url }}>
                        {parution.titre}
                      </Lien>
                    </h3>
                    <p>{parution.source}</p>
                  </div>
                  <span className="etiquette etiquette--trait">{parution.type}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
