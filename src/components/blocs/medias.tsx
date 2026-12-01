import { type B, Boutons, Section, Tete, Titre } from "@/components/blocs/base";
import { Blob } from "@/components/ui/blob";
import { Icon } from "@/components/ui/icones";
import { Illustration, Lecture } from "@/components/ui/lecture";
import { TuileVideo, Vignette } from "@/components/ui/tuile-video";
import { reperes } from "@/lib/lctv";
import { cn, vars } from "@/lib/utils";

/** LCTV · vidéo à la une : lecteur en grand format, titre, repères et résumé. La vignette lance la lecture. */
export function VideoUne({ bloc }: { bloc: B<"video-une"> }) {
  if (!bloc.video) return null;
  return (
    <Section id={bloc.id} fond={bloc.fond}>
      <div className="video-une">
        <TuileVideo video={bloc.video} vignette={false} className="une reveal" data-reveal="zoom">
          <span className="une__image">
            <Vignette video={bloc.video} />
          </span>
          <Lecture forme="fluide" />
          <span className="une__direct">{bloc.etiquette}</span>
        </TuileVideo>
        <div className="reveal">
          <p className="surtitre">{bloc.surtitre ?? bloc.etiquette}</p>
          <h2 className="h2">
            <Titre>{bloc.titre}</Titre>
          </h2>
          <p className="video-une__meta">{bloc.meta}</p>
          <p className="chapo une__resume">{bloc.resume}</p>
        </div>
      </div>
    </Section>
  );
}

/**
 * LCTV · programmes : une rangée de vidéos par programme. Un programme qui n'en a pas encore est
 * annoncé « à venir », avec ses thèmes, sans vignette à cliquer.
 */
export function Programmes({ bloc }: { bloc: B<"programmes"> }) {
  return (
    <Section id={bloc.id} fond={bloc.fond}>
      <Tete surtitre={bloc.surtitre} titre={bloc.titre} intro={bloc.intro} />
      {bloc.items.map((programme, i) => {
        const videos = programme.videos ?? [];
        return (
          <div className="programme reveal" key={programme.titre}>
            <div className="programme__tete">
              <div>
                <span className="programme__n">Programme {i + 1}</span>
                <h3>{programme.titre}</h3>
                <p>{programme.texte}</p>
              </div>
              {videos.length === 0 && <span className="etiquette etiquette--trait">À venir</span>}
            </div>
            {videos.length > 0 && (
              <div className="programme__rang" style={vars({ "--n": 4 })}>
                {/* Le titre passe sous la vignette : celles des chaînes portent souvent déjà du texte. */}
                {videos.map((video) => (
                  <div className="video-carte" key={video.id}>
                    <TuileVideo video={video} className="mini mini--photo">
                      <Lecture forme="fluide" />
                    </TuileVideo>
                    <p className="video-carte__titre">{video.titre}</p>
                    {reperes(video) && <p className="video-carte__reperes">{reperes(video)}</p>}
                  </div>
                ))}
              </div>
            )}
            {videos.length === 0 && programme.themes && (
              <ul className="programme__themes">
                {programme.themes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </Section>
  );
}

/** LCTV · les grands moments : mosaïque de dates. */
export function Mosaique({ bloc }: { bloc: B<"mosaique"> }) {
  return (
    <Section id={bloc.id} fond={bloc.fond}>
      <Tete surtitre={bloc.surtitre} titre={bloc.titre} intro={bloc.intro} />
      <div className="mosaique">
        {bloc.items.map((item, i) => (
          <div className={cn("moment reveal", item.image && "moment--photo")} key={item.date} style={vars({ "--i": i % 3 })}>
            <Illustration image={item.image} sizes="(max-width: 960px) 46vw, 620px" />
            {!item.image && <Blob nom="fond" etat={(i % 3) as 0 | 1 | 2} className="moment__nappe" />}
            <span className="moment__date">{item.date}</span>
            <strong>{item.texte}</strong>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Barre de recherche et de filtres, placée sous l'en-tête de page dont elle prolonge la bande. */
export function Filtres({ bloc }: { bloc: B<"filtres"> }) {
  return (
    <div className="filtres-barre bande bande--sable" id={bloc.id}>
      <div className="wrap filtres">
        {bloc.recherche && (
          <label className="recherche">
            <Icon name="search" />
            <span className="sr-only">{bloc.recherche}</span>
            <input type="search" placeholder={bloc.recherche} />
          </label>
        )}
        {bloc.filtres.map((filtre) => (
          <button className="puce" type="button" key={filtre}>
            {filtre}
            <Icon name="chev" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Tribunes · tribune à la une : grande carte en pleine largeur, citation en exergue sur un blob brun. */
export function TribuneUne({ bloc }: { bloc: B<"tribune-une"> }) {
  return (
    <Section id={bloc.id} fond={bloc.fond}>
      <article className="tribune-une reveal">
        <div className="tribune-une__texte">
          <span className="etiquette">{bloc.rubrique}</span>
          <h2 className="h2">{bloc.titre}</h2>
          <p className="tribune-une__signature">{bloc.signature}</p>
          <p className="tribune-une__chapo">{bloc.chapo}</p>
          {bloc.boutons && <Boutons boutons={bloc.boutons} anime={false} />}
        </div>
        <blockquote className="tribune-une__citation">
          <Blob nom="fond" className="tribune-une__nappe" morph />
          <Blob nom="anneau" etat={1} className="tribune-une__anneau" trait morph />
          «&nbsp;{bloc.citation}&nbsp;»
        </blockquote>
      </article>
    </Section>
  );
}
