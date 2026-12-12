import Image from "next/image";
import Animations from "@/components/Animations";
import Footer from "@/components/Footer";
import NewsletterForm from "@/components/NewsletterForm";
import { AUTEURE, SITE_URL, aVenir, dims, extrait, extraitActif, publies, series } from "@/lib/books";

export default function Accueil() {
  const vedette = publies[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", name: AUTEURE.nom, url: SITE_URL, jobTitle: "Auteure", email: AUTEURE.email },
      ...publies.map((l) => ({
        "@type": "Book",
        name: l.titre,
        alternativeHeadline: l.sousTitre ?? undefined,
        author: { "@type": "Person", name: AUTEURE.nom },
        inLanguage: "fr",
        image: `${SITE_URL}${l.image}`,
        description: l.description,
      })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Animations />

      <header className="hero">
        <div className="wrap">
          <nav>
            <span className="nom">{AUTEURE.nom}</span>
            <span>
              <a href="#livre">Le livre</a>
              <a href="#venir">À venir</a>
              <a href="#auteure">L’auteure</a>
              <a href="#newsletter">Newsletter</a>
            </span>
          </nav>
          <div className="hero-grid">
            <div>
              <h1>Écrire pour regarder <em>autrement</em> ce que nous vivons</h1>
              <p className="sous">Une œuvre autour de l’observation, de la connaissance de soi et de la relation à l’autre.</p>
              <div className="btns">
                <a className="btn plein" href="#livre">Découvrir le livre</a>
                <a className="btn vide" href="#newsletter">Recevoir les nouveautés</a>
              </div>
            </div>
            {vedette && (
              <Image className="couv" src={vedette.image} {...dims(vedette)} priority
                sizes="(max-width: 860px) 260px, 340px" alt={`Couverture de « ${vedette.titre} »`} />
            )}
          </div>
        </div>
      </header>

      <main>
        <section>
          <div className="wrap intro">
            <h2 data-reveal>Observer, sans chercher à corriger</h2>
            <div data-reveal data-delay="1">
              <p>Pourquoi certaines émotions reviennent-elles ? Pourquoi reproduisons-nous parfois les mêmes réactions, alors même que nous voudrions agir autrement ?</p>
              <p>Les livres de Sandra Mondot partent de situations concrètes. Ils ne proposent pas de modèle à suivre, mais une invitation à découvrir par soi-même ce qui influence notre regard.</p>
            </div>
          </div>
        </section>

        <section className="livre" id="livre">
          {publies.map((l) => (
            <div className="wrap livre-grid" key={l.id} data-reveal>
              <Image className="couv" src={l.image} {...dims(l)}
                sizes="(max-width: 860px) 260px, 320px" alt={`Couverture de « ${l.titre} »`} />
              <div>
                <h2>{l.titre}</h2>
                {l.sousTitre && <p className="sub">{l.sousTitre}</p>}
                <p className="statut">Livre publié</p>
                <p>{l.description}</p>
                {l.id === "ce-qui-observe-sans-intervenir" && (
                  <ul className="apports">
                    <li>Mieux comprendre ses réactions et les émotions qui se répètent</li>
                    <li>Repérer les croyances et automatismes qui influencent le quotidien</li>
                    <li>Prendre du recul sur l’image que l’on a construite de soi</li>
                    <li>Aborder les relations et les événements avec un regard plus conscient</li>
                  </ul>
                )}
                {l.lienAchat && (
                  <p className="achat">
                    <a className="btn plein" href={l.lienAchat} target="_blank" rel="noopener noreferrer">Acheter le livre</a>
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>

        <section className="venir" id="venir">
          <div className="wrap">
            <h2>Deux projets en développement</h2>
            <p className="lead">Chacun se déploie en deux tomes. Aucune date de publication n’est fixée pour l’instant.</p>
            {series.map((s) => {
              const tomes = aVenir.filter((l) => l.serie === s.id);
              if (!tomes.length) return null;
              return (
                <div className="serie" key={s.id} data-reveal>
                  <div className="serie-tete">
                    <h3>{s.titre}</h3>
                    <p>{s.accroche}</p>
                  </div>
                  <div className="tomes">
                    {tomes.map((l, i) => (
                      <div className="tome" key={l.id} data-reveal data-delay={i % 2 ? "2" : "1"}>
                        <Image src={l.image} {...dims(l)} sizes="150px"
                          alt={`Couverture de « ${l.titre} », ${l.tome}`} />
                        <div>
                          <b>{l.tome}</b>
                          <span>{l.description}</span>
                          <span className="prep">En préparation</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="auteure" id="auteure">
          <div className="wrap">
            <div className="auteure-grid" data-reveal>
              <Image className="portrait" src="/images/sandra-mondot.jpg" width={900} height={900}
                sizes="(max-width: 860px) 320px, 380px" alt={`Portrait de ${AUTEURE.nom}`} />
              <div>
                <h2>À propos de l’auteure</h2>
                <p>Tailleure et sculptrice sur pierre pendant plus de vingt ans, Sandra Mondot a développé un rapport attentif à l’observation et à l’expérience.</p>
                <p>Son parcours l’a conduite à explorer l’hypnose, les croyances, les émotions et la manière dont chacun construit sa perception de la réalité. Son écriture privilégie les situations vécues et le questionnement.</p>
              </div>
            </div>
            <p className="citation" data-reveal data-delay="1">
              « Rien à atteindre. Rien à maintenir. Rien à réussir. Seulement regarder ce qui se vit, au moment où cela se vit. »
              <small>Extrait de « Ce qui observe sans intervenir »</small>
            </p>
          </div>
        </section>

        <section className="news" id="newsletter">
          <div className="wrap" data-reveal>
            <h2>Soyez informé de chaque nouveau livre</h2>
            <p className="lead">
              {extraitActif
                ? <>En vous abonnant, recevez gratuitement : {extrait.titre}. Vous serez ensuite prévenu(e) à chaque nouveau livre. Pas d’autre envoi.</>
                : <>Laissez votre adresse e-mail : vous recevrez un message dès qu’un livre est publié sur ce site. Pas d’autre envoi.</>}
            </p>
            <NewsletterForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
