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
