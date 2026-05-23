import "./style.css";

document.querySelector("#app").innerHTML = `
  <main class="site-shell">
    <nav class="nav">
      <a class="nav-brand" href="#top">
        <span>SK</span>
        Shamseddin Kerit
      </a>

      <div class="nav-links">
        <a href="#profile">Profil</a>
        <a href="#work">Terrain</a>
        <a href="#education">Formation</a>
        <a href="#languages">Langues</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>

    <header class="hero" id="top">
      <div class="hero-main">
        <p class="kicker">Affaires internationales · Opérations import-export · Développement export</p>

        <h1>
          International par la formation,
          <span>opérationnel par le terrain.</span>
        </h1>

        <p class="hero-lead">
          Je construis un profil à la croisée du commerce international, de la logistique
          import-export, de la relation client B2B et de la gestion de partenaires.
        </p>

        <p class="hero-text">
          Mon expérience chez AGS International Movers m’a donné une exposition concrète
          aux opérations import : documents, douane, flux maritimes, livraisons, paiements,
          coûts additionnels et coordination entre plusieurs interlocuteurs. Mais mon objectif
          n’est pas de rester dans une logique d’exécution : je veux évoluer vers des fonctions
          où il faut comprendre les opérations, structurer les échanges, négocier, piloter les
          partenaires et contribuer au développement international d’une entreprise.
        </p>

        <div class="hero-actions">
          <a class="btn btn-primary" href="mailto:Kerit.Shamseddin@gmail.com">Me contacter</a>
          <a class="btn btn-secondary" href="/cv/cv.pdf" download="CV-Shamseddin-Kerit.pdf">Télécharger le CV</a>
        </div>
      </div>

      <aside class="hero-panel">
        <p class="panel-label">Positionnement</p>

        <div class="panel-title">
          <span class="dot"></span>
          Opérations internationales & développement export
        </div>

        <div class="panel-grid">
          <div>
            <span>Formation</span>
            <strong>Master Affaires Internationales — PME Export</strong>
          </div>

          <div>
            <span>Langues</span>
            <strong>Anglais C2 · TOEIC 990 · Arabe C2 · Allemand B1</strong>
          </div>

          <div>
            <span>Terrain</span>
            <strong>Import maritime · Douane · Clients · Coûts · Délais</strong>
          </div>

          <div>
            <span>Évolution</span>
            <strong>Procurement · Export · Partenaires · Business international</strong>
          </div>
        </div>
      </aside>
    </header>

    <section class="proof-strip">
      <article>
        <strong>TOEIC 990</strong>
        <span>Anglais professionnel certifié</span>
      </article>

      <article>
        <strong>M2 PME Export</strong>
        <span>Stratégie export, négociation, international</span>
      </article>

      <article>
        <strong>Import terrain</strong>
        <span>Dossiers, douane, livraisons, paiements</span>
      </article>

      <article>
        <strong>Multi-acteurs</strong>
        <span>Clients, agents, transitaires, comptabilité</span>
      </article>
    </section>

    <section class="section profile-section" id="profile">
      <div class="section-heading">
        <p class="kicker">Profil</p>
        <h2>Un profil qui comprend la chaîne et pilote les dossiers.</h2>
      </div>

      <div class="profile-layout">
        <div class="profile-copy">
          <p>
            Je relie la réalité du terrain, les exigences opérationnelles et les besoins des
            clients B2B pour faire avancer des dossiers import-export complexes.
          </p>

          <p>
            Un dossier international n’est pas seulement une liste de tâches : il faut aussi
            coordonner des partenaires, maîtriser les coûts, anticiper les risques et garder
            la logique business en ligne de mire.
          </p>

          <p>
            Je ne veux pas seulement suivre des opérations internationales ; je veux comprendre
            ce qui les rend efficaces, rentables et fiables.
          </p>
        </div>

        <div class="quote-card">
          <p>
            “Je ne suis pas là pour faire circuler des informations. Je cherche à aligner les
            acteurs, à faire avancer le dossier et à garder le bon équilibre entre délais,
            coûts et qualité de service.”
          </p>
        </div>
      </div>
    </section>

    <section class="section capability-section">
      <div class="section-heading wide">
        <p class="kicker">Capacités</p>
        <h2>Ce que je sais piloter.</h2>
      </div>

      <div class="bento-grid">
        <article class="bento-card large">
          <span class="card-number">01</span>
          <h3>Piloter un dossier international</h3>
          <p>
            Assurer la cohérence entre documents, logistique, douane, paiements et livraison
            pour faire avancer un dossier import-export.
          </p>
        </article>

        <article class="bento-card">
          <span class="card-number">02</span>
          <h3>Coordonner les parties prenantes</h3>
          <p>
            Mettre en relation clients, transitaires, agences, transporteurs et services internes
            pour que chacun sache ce qu’il doit faire et quand.
          </p>
        </article>

        <article class="bento-card dark">
          <span class="card-number">03</span>
          <h3>Sécuriser l’information</h3>
          <p>
            Vérifier les dossiers, clarifier les exigences, anticiper les points de blocage et
            réduire les risques liés aux documents et aux échanges.
          </p>
        </article>

        <article class="bento-card">
          <span class="card-number">04</span>
          <h3>Suivre les coûts et les risques</h3>
          <p>
            Identifier les frais, valider les devis, mesurer les impacts et alerter avant que
            les tensions financières ne deviennent des problèmes.
          </p>
        </article>

        <article class="bento-card accent">
          <span class="card-number">05</span>
          <h3>Maintenir la relation client</h3>
          <p>
            Communiquer avec clarté, rester fiable, gérer les attentes et créer une confiance
            constructive avec les interlocuteurs B2B.
          </p>
        </article>
      </div>
    </section>

    <section class="section work-section" id="work">
      <div class="section-heading">
        <p class="kicker">Expérience opérationnelle</p>
        <h2>Une expérience concrète des opérations import.</h2>
      </div>

      <div class="work-layout">
        <article class="work-card main-work">
          <div class="work-top">
            <div>
              <p class="work-type">Alternance · Marseille · 2025-2026</p>
              <h3>Coordinateur Import</h3>
              <p class="company">AGS International Movers</p>
            </div>
          </div>

          <p>
            Chez AGS International Movers, j’interviens sur des dossiers import internationaux
            où la coordination ne se limite pas au suivi d’une étape isolée. Il faut garder
            une vision complète du dossier : état du flux, documents, validations, coûts,
            interlocuteurs et livraison finale.
          </p>

          <p>
            Cette expérience couvre des dossiers effets personnels, véhicules, groupages,
            flux DOM-TOM et international. Je gère l’arrivée maritime, la collecte documentaire,
            le suivi douane, la disponibilité des lots, les paiements, la mise à disposition,
            la livraison et les situations sensibles comme les retards, les documents manquants
            ou les clients sous pression.
          </p>

          <div class="work-responsibilities">
            <p>Responsabilités clés</p>
            <ul>
              <li>Suivi de dossiers import internationaux depuis l’arrivée maritime jusqu’à la
              livraison ou la mise à disposition.</li>
              <li>Coordination avec clients, agences AGS, agents étrangers, transitaires,
              transporteurs, exploitation, comptabilité et direction.</li>
              <li>Collecte, vérification et relance des documents nécessaires au traitement
              douane et au suivi opérationnel.</li>
              <li>Organisation des livraisons, récupérations, transferts, disponibilités de lots
              et prestations complémentaires.</li>
              <li>Suivi des coûts, paiements, devis, frais additionnels, droits/taxes, stockage,
              stationnement et validations internes.</li>
              <li>Gestion des situations sensibles avec une communication factuelle, prudente et
              traçable.</li>
            </ul>
          </div>

          <div class="work-focus">
            <div>
              <span>Flux</span>
              <strong>Conteneurs, groupages, véhicules, flux DOM-TOM, livraisons</strong>
            </div>

            <div>
              <span>Documents</span>
              <strong>Justificatifs, transport, douane, facturation, pièces de suivi</strong>
            </div>

            <div>
              <span>Coûts</span>
              <strong>Frais additionnels, paiements, devis, validations, droits, taxes</strong>
            </div>

            <div>
              <span>Relation</span>
              <strong>Clients, agents, transitaires, exploitants, comptabilité, direction</strong>
            </div>
          </div>
        </article>

        <div class="work-side">
          <article class="mini-work">
            <p class="work-type">Stage · 2025</p>
            <h3>Coordinateur Import-Export</h3>
            <p class="company">AGS International Movers</p>
            <p>
              Ce stage m’a permis de découvrir l’import-export sous un angle à la fois
              opérationnel et commercial. J’ai travaillé sur des demandes clients, des devis,
              des échanges avec des agents étrangers et des prestations adaptées aux besoins
              de comptes B2B.
            </p>

            <p>
              J’ai compris les attentes clients professionnels : réactivité, clarté, suivi fiable
              et capacité à proposer des solutions cohérentes en termes de coût, délai et qualité.
            </p>

            <ul>
              <li>Préparation de devis et participation à la vente de prestations import/export.</li>
              <li>Échanges avec agents étrangers pour obtenir informations, tarifs et solutions
              adaptées.</li>
              <li>Négociation tarifaire pour améliorer la compétitivité des dossiers.</li>
              <li>Suivi de clients B2B comme CMA CGM, CEVA et STMicroelectronics.</li>
              <li>Coordination entre clients, partenaires et intervenants internationaux.</li>
            </ul>
          </article>

          <article class="mini-work">
            <p class="work-type">2021-2022</p>
            <h3>Télé-enquêteur bilingue</h3>
            <p class="company">Praxis</p>
            <p>
              Chez Praxis, j’ai renforcé mes compétences en communication professionnelle dans
              un contexte bilingue et international. J’ai échangé avec des dirigeants, posé des
              questions précises et reformulé clairement les retours.
            </p>

            <ul>
              <li>Enquêtes de satisfaction auprès de dirigeants d’entreprises.</li>
              <li>Communication professionnelle en contexte bilingue.</li>
              <li>Écoute active, reformulation et analyse des retours.</li>
              <li>Compréhension des attentes clients et de l’expérience client.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section education-section" id="education">
      <div class="section-heading wide">
        <p class="kicker">Formation internationale</p>
        <h2>La base académique qui structure mon profil.</h2>
      </div>

      <div class="education-timeline">
        <article class="education-item current">
          <span>2024 — 2026</span>
          <div>
            <h3>Master Affaires Internationales — PME Export</h3>
            <p class="school">Aix-Marseille Université</p>
            <p>
            Ce master structure ma compréhension du développement international des entreprises.
            Il relie stratégie export, prospection, négociation commerciale, logistique
            internationale, analyse de marché et accompagnement des PME dans leur croissance à
            l’étranger.
          </p>

          <p>
            Il complète mon expérience terrain en me donnant une vision globale : identifier un
            marché, adapter une offre, construire une relation commerciale, gérer les contraintes
            logistiques et intégrer les enjeux économiques d’une opération internationale.
          </p>

          <ul>
            <li>Stratégie export et développement international</li>
            <li>Prospection et analyse de marchés étrangers</li>
            <li>Négociation commerciale internationale</li>
            <li>Logistique import-export</li>
            <li>Relation client B2B et communication professionnelle</li>
            <li>Gestion de projet international</li>
          </ul>
          </div>
        </article>

        <article class="education-item">
          <span>2023</span>
          <div>
            <h3>Échange Erasmus</h3>
            <p class="school">University of Birmingham</p>
            <p>
            Mon échange Erasmus à Birmingham a renforcé mon profil international au-delà de la
            langue. Évoluer dans un environnement universitaire britannique m’a permis de
            développer mon autonomie, mon adaptabilité et ma capacité à travailler dans un cadre
            multiculturel.
          </p>

          <p>
            Cette expérience a aussi consolidé mon anglais académique et professionnel, utile dans
            les échanges internationaux, la compréhension de documents, la communication écrite
            et la prise de parole dans un contexte anglophone.
          </p>

          <ul>
            <li>Immersion académique anglophone</li>
            <li>Renforcement de l’anglais professionnel</li>
            <li>Adaptation à un environnement multiculturel</li>
            <li>Autonomie et ouverture internationale</li>
          </ul>
          </div>
        </article>

        <article class="education-item">
          <span>2020 — 2023</span>
          <div>
            <h3>Licence Langues Étrangères Appliquées</h3>
            <p class="school">Université Jean Moulin Lyon 3</p>
            <p>
            La Licence Langues Étrangères Appliquées constitue le socle de mon profil international.
            Elle m’a donné une base solide en langues, commerce international, droit des affaires,
            économie, gestion et communication professionnelle.
          </p>

          <p>
            Elle m’a appris à relier les langues au monde de l’entreprise : comprendre des
            environnements multiculturels, communiquer avec des interlocuteurs étrangers et
            analyser les échanges économiques dans un cadre international.
          </p>

          <ul>
            <li>Anglais et allemand appliqués au monde professionnel</li>
            <li>Commerce international</li>
            <li>Droit des affaires</li>
            <li>Économie et gestion</li>
            <li>Communication professionnelle</li>
          </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="section language-section" id="languages">
      <div class="language-hero">
        <div>
          <p class="kicker">Langues</p>
          <h2>Un avantage réel dans les environnements internationaux.</h2>
          <p>
            Les langues sont au centre de mon profil. Elles me permettent d’échanger avec des
            clients, partenaires, agents étrangers et interlocuteurs multiculturels avec plus
            de précision et de naturel.
          </p>
        </div>

        <div class="language-stack">
          <article>
            <span>Anglais</span>
            <strong>C2 · TOEIC 990/990</strong>
            <p>Communication professionnelle, documents, mails, appels et échanges internationaux.</p>
          </article>

          <article>
            <span>Arabe</span>
            <strong>C2 · Bilingue</strong>
            <p>Maîtrise linguistique et culturelle pour interagir avec des interlocuteurs arabophones.</p>
          </article>

          <article>
            <span>Allemand</span>
            <strong>B1 · Intermédiaire</strong>
            <p>Base professionnelle issue de mon parcours LEA, avec une volonté de progression.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section method-section">
      <div class="section-heading">
        <p class="kicker">Méthode</p>
        <h2>Ma manière de travailler.</h2>
      </div>

      <div class="method-grid">
        <article>
          <h3>Comprendre avant d’agir</h3>
          <p>
            Identifier le vrai blocage, distinguer ce qui dépend du client, de la douane,
            du transitaire, de l’agence ou de la comptabilité.
          </p>
        </article>

        <article>
          <h3>Communiquer sans flou</h3>
          <p>
            Répondre avec précision, éviter de surpromettre, garder une trace écrite claire
            et protéger le dossier.
          </p>
        </article>

        <article>
          <h3>Faire avancer le dossier</h3>
          <p>
            Relancer, organiser, demander validation, escalader quand nécessaire et maintenir
            le rythme opérationnel.
          </p>
        </article>

        <article>
          <h3>Penser business</h3>
          <p>
            Garder en tête les coûts, les délais, le niveau de service, la satisfaction client
            et la rentabilité.
          </p>
        </article>
      </div>
    </section>

    <section class="section trajectory-section">
      <div class="trajectory-card">
        <p class="kicker">Trajectoire</p>
        <h2>Vers l’export, le procurement et le business international.</h2>

        <p>
          Je souhaite évoluer vers des fonctions où je pourrai combiner gestion de dossiers,
          négociation, pilotage de partenaires, relation client et performance commerciale.
          Ce qui m’intéresse le plus, c’est la zone entre le terrain et la stratégie :
          comprendre les opérations, optimiser les coûts, structurer les échanges et contribuer
          au développement international d’une entreprise.
        </p>

        <div class="trajectory-tags">
          <span>Import-Export</span>
          <span>Procurement</span>
          <span>Développement export</span>
          <span>Gestion grands comptes</span>
          <span>Logistique internationale</span>
        </div>
      </div>
    </section>

    <section class="contact-section" id="contact">
      <p class="kicker">Contact</p>
      <h2>Échanger avec moi</h2>

      <p>
        Disponible pour échanger sur des opportunités en import-export, logistique internationale,
        développement export, procurement ou coordination de projets internationaux.
      </p>

      <div class="contact-links">
        <a href="mailto:Kerit.Shamseddin@gmail.com">Kerit.Shamseddin@gmail.com</a>
        <a href="tel:+33767064028">07.67.06.40.28</a>

        <a class="linkedin-link" href="https://www.linkedin.com/in/kerits" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
          </svg>
          LinkedIn
        </a>
      </div>

      <div class="hero-actions center">
        <a class="btn btn-primary" href="mailto:Kerit.Shamseddin@gmail.com">Envoyer un email</a>
        <a class="btn btn-secondary" href="/cv/cv.pdf" download="CV-Shamseddin-Kerit.pdf">Télécharger le CV</a>
      </div>
    </section>
  </main>
`;