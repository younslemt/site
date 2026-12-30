# Repositionnement commercial AML — revue du 29 décembre 2026

## Audit de l'existant
- Site statique sous `site/` : accueil FR, services, fiduciaires, contact, cinq pages de sprint, cinq diagnostics chaînés, synthèse et espace client historique. Les parcours existants restent en place.
- Accueil orienté conseil/diagnostics ; navigation limitée ; auto-évaluation et réservation préexistantes ; plusieurs appels à l'action concurrents, pop-up et témoignages. La nouvelle version privilégie un parcours de découverte et de demande de démo.
- Métadonnées de l'accueil historique mêlaient plusieurs offres et reposaient sur une image OG et un logo absents dans les chemins indiqués. Les nouveaux écrans ont titres, descriptions, URLs canoniques, hreflang, données structurées WebPage et images sociales réellement présentes. Sitemap des pages publiques utiles ; espace client historique exclu du sitemap et du crawl via robots (ceci n'est pas une protection d'accès).
- Les pages services, fiduciaires et contact historiques demeurent accessibles avec une indication vers la nouvelle offre. Les diagnostics, synthèse, formulaires, calendrier et lien Sprint Master existant ne sont pas remplacés.
- Les nouveaux écrans ne reprennent pas les anciens scripts de suivi chargés sans interface de consentement. Les autres pages ne sont pas refondues sur ce point. À décider avant publication : configuration analytique respectueuse des choix de consentement, audit des mentions/confidentialité et des pages héritées.
- Page de demande de démo : agenda existant (30 min) et email prérempli explicitement non envoyé automatiquement ; aucun stockage ni traitement de données depuis ces nouvelles pages. Le compte hérité reste distinct de la future suite SaaS. Pas de demande de pièces ou de données clients.
- L'interface illustrative est entièrement fictive. Les neuf modules et les connecteurs sont décrits comme feuille de route, sans affirmation de disponibilité, connexion ou certification. Aucun changement de SaaS/Supabase.

## Périmètre linguistique
Nouvelles pages d'accueil et de demande de démo complètes FR/NL, bascule réciproque, pages historiques FR conservées et indiquées comme telles dans les liens NL.

## Vérifications avant publication
Confirmer les créneaux de l'agenda et la stratégie de domaine canonique (www ↔ non-www), valider les statuts des fonctionnalités avec le chantier SaaS, vérifier sur téléphone et ordinateur, et approuver la PR avant fusion sur main. La PR n'autorise pas de déploiement production.

## Révision commerciale du 30 décembre 2026

- Accroche FR/NL centrée sur la préparation à un contrôle AML, date d'application générale AMLR (10 juillet 2027) et obligations en vigueur. Sources CTIF, ITAA, EUR-Lex.
- Auto-évaluation indicative de cinq points côté navigateur, sans collecte ni envoi de réponses ; accès au rendez-vous et au mail existants.
- Illustrations originales sur données fictives, parcours comptabilité → KYC → analyse → décision, neuf usages regroupés et périmètre à confirmer en démonstration ; aucune promesse de conformité ou disponibilité générale.
- Présentation de MYM et de la méthode sprint, ressources institutionnelles/professionnelles, donnée sectorielle ITAA référencée. Pas de témoignages non attestés ni de données réelles.
- Pages FR/NL et deux pages de rendez-vous revues, anciennes routes conservées. Pas de changement SaaS/Supabase.

## Navigation multipage FR/NL

- Accueil concis, pages dédiées aux obligations AML, plateforme, auto-évaluation, accompagnement, témoignages, ressources et démo ; menu mobile natif, navigation bilingue associée.
- Témoignages de l’ancien site reproduits avec les initiales et la fonction, sans photos non vérifiées ; authenticité et autorisation confirmées par le propriétaire le 30 décembre. Traductions NL identifiées.
- Accompagnement en Belgique, Paris et Luxembourg sans affirmation de bureaux physiques. Nom personnel du propriétaire absent des pages publiques ; données fictives conservées pour les visuels de produit.

## Refonte UX et ergonomie

- Vraie couverture commerciale plus compacte, navigation principale Accueil / Plateforme / Diagnostics / Missions / Sprints / Contact, menu mobile et pied de page cohérent. Témoignages et accompagnement géographique restent visibles.
- Hubs dédiés FR/NL : diagnostics (cinq questionnaires historiques FR + auto-évaluation AML FR/NL), missions (cinq pôles et livrables), sprints (méthode et détail de chaque sprint), contact (calendrier existant, courriel prérempli sans envoi automatique ni collecte).
- Les pages historiques des diagnostics et des sprints gardent leur fonctionnement et disposent d'une navigation de retour. Aucun changement de logique des questionnaires. L'image d'accompagnement existante est une illustration, non une photo de l'équipe.
- Pages FR/NL, référencement canonique et sitemap vérifiés statiquement ; contrôle de navigation et visuel en aperçu avant publication.
