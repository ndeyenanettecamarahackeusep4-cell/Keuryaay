import communityImage from "../community.png";
import pregnancyImage from "../pregnant.png";

const navItems = [
  { label: "Nos Valeurs", href: "#vision" },
  { label: "Health Hub", href: "#features" },
  { label: "Communaute", href: "#community" },
  { label: "Prestataires", href: "#urgences" },
];

const ecosystemItems = [
  {
    icon: "⌂",
    title: "Plateforme Web Integree",
    text: "Accedez a des articles approfondis, telechargez vos bilans medicaux et gerez votre profil familial sur grand ecran.",
  },
  {
    icon: <img src="/Image/connexionsagefemme.png" alt="Icone" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />,
    title: "Connexion Sage-Femme - Patient",
    text: "Un pont numerique direct entre vous et les professionnels de sante certifies au Senegal.",
  },
];

const featureCards = [
  {
    type: "wide",
    theme: "coral",
    title: "Suivi de Grossesse",
    text: "Une evolution semaine apres semaine, avec des reperes concrets, des alertes utiles et des explications faciles a comprendre.",
    action: "Commencer",
    visual: pregnancyImage,
    visualClass: "feature-visual feature-visual--image",
  },
  {
    type: "default",
    theme: "purple",
    eyebrow: "Carnet sante",
    title: "Carnet de Vaccination",
    text: "Gardez chaque rappel sous controle avec une timeline lisible et des notifications adaptees a l'age du bebe.",
    extra: "timeline",
  },
  {
    type: "default",
    theme: "purple",
    eyebrow: "Mes docs",
    title: "Dossier Medical",
    text: "Centralisez echographies, analyses et ordonnances dans un espace unique a partager quand vous en avez besoin.",
    extra: "files",
  },
  {
    type: "wide",
    theme: "coral-soft",
    title: "Conseils Sante",
    text: "Nutrition, bien-etre, allaitement et post-partum: des contenus clairs, valides et adaptes a votre quotidien.",
    tags: ["Nutrition", "Bien-etre"],
    visual: "/fruit.png",
    visualClass: "feature-visual feature-visual--image",
  },
];

const stats = [
  {
    value: "98%",
    title: "Mamans satisfaites",
    text: "Une experience chaleureuse, pensee pour inspirer confiance du premier clic au premier sourire.",
  },
  {
    value: "50k+",
    title: "Bebes suivis",
    text: "Une nouvelle generation accompagnee avec des outils simples et un suivi plus serein.",
  },
  {
    value: "24/7",
    title: "Support ecoute",
    text: "Une presence rassurante pour obtenir rapidement les bonnes informations au bon moment.",
  },
];

function Header() {
  return (
    <header className="site-header container">
      <a href="#top" className="brand" aria-label="KeurYaay accueil">
        <img src="/LOGO.png" alt="KeurYaay Logo" style={{ height: '40px' }} />
      </a>

      <nav className="main-nav" aria-label="Navigation principale">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a href="#cta" className="btn btn-primary btn-small">
        Nous rejoindre
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <div className="eyebrow-pill">Le premier cocon digital de la maman</div>
        <h1>
          Votre <span>sanctuaire numerique</span> pour une maternite sereine
        </h1>
        <p>
          KeurYaay accompagne les futures mamans et les jeunes parents avec un
          parcours doux, rassurant et moderne, entre conseils experts,
          communaute bienveillante et suivi medical.
        </p>
        <div className="hero-actions">
          <a href="#cta" className="btn btn-primary">
            Rejoindre l'aventure
          </a>
          <a href="#vision" className="btn btn-outline">
            Decouvrir la plateforme
          </a>
        </div>
        </div>

      <div className="hero-media">
        <div className="hero-frame">
          <img src="/mamanbb.png" alt="Maman avec son bebe" />
        </div>
        <div className="hero-floating-card">
          <div className="floating-heart">+</div>
          <div>
            <strong>Sante bebe</strong>
            <span>Suivi en temps reel</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ecosystem() {
  return (
    <section className="ecosystem" id="vision">
      <div className="container">
        <div className="section-intro section-intro--center">
          <h2>Un Ecosysteme Bienveillant</h2>
          <p>
            Plus qu'une application, KeurYaay vous suit sur mobile et sur le
            web pour garder vos reperes, vos informations et votre tranquilite
            toujours a portee de main.
          </p>
        </div>

        <div className="ecosystem-grid">
          <article className="app-card">
            <h3>L'App Mobile KeurYaay</h3>
            <p>
              Suivez vos rendez-vous, recevez des notifications pour les
              vaccins et discutez avec la communaute en un geste.
            </p>
            <ul className="check-list">
              <li>Notifications de sante personnalisees</li>
              <li>Mode hors-ligne pour les zones rurales</li>
            </ul>

            <div className="phone-showcase" aria-label="Apercu de l'application">
              <img src="/telephone.png" alt="Apercu KeurYaay" />
            </div>
          </article>

          <div className="ecosystem-side">
            {ecosystemItems.map((item) => (
              <article key={item.title} className="info-row">
                <div className="info-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Onboarding() {
  return (
    <section className="split-panel">
      <div className="container split-panel-grid">
        <div className="split-image-card">
          <img src={communityImage} alt="Mamans en communaute" />
        </div>

        <div className="signup-card">
          <span className="section-kicker">Rejoignez notre communaute</span>
          <h2>Creez votre cocon digital aujourd'hui</h2>
          <p>
            Demarrez en quelques minutes et rejoignez un espace pense pour vous
            accompagner avec douceur.
          </p>

          <form className="signup-form" onSubmit={(event) => event.preventDefault()}>
            <div className="signup-form-row">
              <input type="text" placeholder="Prenom" />
              <input type="text" placeholder="Nom" />
            </div>
            <input type="email" placeholder="Email" />
            <button type="submit" className="btn btn-primary form-button">
              Commencer mon inscription
            </button>
          </form>

          <small>
            En vous inscrivant, vous acceptez nos conditions d'utilisation.
          </small>
        </div>
      </div>
    </section>
  );
}

function FeatureExtra({ kind }) {
  if (kind === "timeline") {
    return (
      <div className="timeline-box">
        <div className="timeline-track">
          <span className="timeline-fill" />
        </div>
        <div className="timeline-meta">
          <span>Prochain: BCG</span>
          <span>Dans 2 jours</span>
        </div>
      </div>
    );
  }

  if (kind === "files") {
    return (
      <div className="file-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    );
  }

  return null;
}

function Features() {
  return (
    <section className="container features" id="features">
      <div className="section-intro">
        <h2>Fonctionnalites Cles</h2>
        <p>
          Tout ce qu'il faut pour suivre la grossesse, proteger la sante et
          accompagner les premiers mois du bebe.
        </p>
      </div>

      <div className="feature-grid">
        {featureCards.map((card) => (
          <article
            key={card.title}
            className={`feature-card feature-card--${card.theme} ${
              card.type === "wide" ? "feature-card--wide" : ""
            }`}
          >
            <div className="feature-copy">
              {card.eyebrow ? <span className="mini-kicker">{card.eyebrow}</span> : null}
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.action ? <button className="btn btn-soft">{card.action}</button> : null}
              {card.tags ? (
                <div className="tag-row">
                  {card.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
              {card.extra ? <FeatureExtra kind={card.extra} /> : null}
            </div>
            {card.visual ? (
              <div
                className={card.visualClass}
                style={{ backgroundImage: `linear-gradient(180deg, rgba(109, 61, 41, 0.06), rgba(109, 61, 41, 0.22)), url(${card.visual})` }}
                aria-hidden="true"
              />
            ) : null}
            {!card.visual && card.visualClass ? (
              <div className={card.visualClass} aria-hidden="true" />
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="community-band" id="community">
      <div className="container community-grid">
        <div className="community-visuals">
          <div className="community-thumb">
            <img src={communityImage} alt="Mamans qui echangent" />
          </div>
          <div
            className="community-thumb community-thumb--hands"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(40, 23, 17, 0.08), rgba(40, 23, 17, 0.24)), url(${pregnancyImage})`,
            }}
          />
        </div>

        <div className="community-copy">
          <h2>Le Cercle des Mamans</h2>
          <p>
            Rejoignez un espace de partage chaleureux pour poser vos questions,
            trouver du soutien et avancer avec d'autres femmes qui vivent les
            memes etapes.
          </p>

          <div className="community-list">
            <div className="community-list-item">Forums thematiques moderes</div>
            <div className="community-list-item">Rencontres locales et ateliers</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Growth() {
  return (
    <section className="growth-panel">
      <div className="container growth-grid">
        <div className="growth-visual">
          <img src="/MONpetittrésor.png" alt="Mon Petit Tresor" style={{ width: '100%', borderRadius: '24px', objectFit: 'cover' }} />
        </div>

        <div className="growth-copy">
          <h2>Mon Petit Tresor</h2>
          <p>
            Suivez le poids, la taille et les jalons de developpement dans une
            vue simple et encourageante pour observer chaque progression.
          </p>

          <div className="growth-chart-card">
            <strong>Moussa, 6 mois</strong>
            <span>Courbe de croissance</span>
            <div className="growth-bars" aria-hidden="true">
              <div style={{ height: "38%" }} />
              <div style={{ height: "56%" }} />
              <div style={{ height: "72%" }} />
              <div className="is-accent" style={{ height: "88%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Emergency() {
  return (
    <section className="container emergency-card" id="urgences">
      <span className="section-kicker section-kicker--light">Securite medicale</span>
      <h2>Annuaire & Urgences</h2>
      <p>
        Retrouvez rapidement les numeros d'urgence, les structures de sante et
        les contacts utiles autour de vous depuis une interface claire.
      </p>
      <a href="#cta" className="btn btn-white">
        Trouver de l'aide maintenant
      </a>
    </section>
  );
}

function Stats() {
  return (
    <section className="container stats-row">
      {stats.map((stat) => (
        <article key={stat.title} className="stat-card">
          <strong>{stat.value}</strong>
          <h3>{stat.title}</h3>
          <p>{stat.text}</p>
        </article>
      ))}
    </section>
  );
}

function FinalCta() {
  return (
    <section className="container final-cta" id="cta">
      <h2>Prete a vivre une maternite epanouie ?</h2>
      <p>
        Rejoignez KeurYaay des aujourd'hui et offrez-vous un accompagnement
        moderne, humain et accessible.
      </p>
      <div className="final-cta-actions">
        <a href="#top" className="btn btn-white">
          Commencer gratuitement
        </a>
        <a href="#community" className="btn btn-outline-light">
          Parler a un conseiller
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a href="#top" className="brand brand--footer">
            <img src="/LOGO.png" alt="KeurYaay Logo" style={{ height: '40px' }} />
          </a>
          <p>
            Prendre soin de la vie, avec une interface chaleureuse et des outils
            utiles a chaque etape.
          </p>
        </div>

        <div className="footer-links">
          <a href="#vision">Vision</a>
          <a href="#features">Fonctionnalites</a>
          <a href="#community">Communaute</a>
          <a href="#urgences">Urgences</a>
        </div>

        <div className="footer-note">2026 KeurYaay. Construit pour une demo web prete a presenter.</div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ecosystem />
        <Onboarding />
        <Features />
        <Community />
        <Growth />
        <Emergency />
        <Stats />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
