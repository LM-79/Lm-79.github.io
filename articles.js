/*
  Liste des articles de veille.
  Pour ajouter un article : copier un bloc { ... } dans le bon thème,
  puis modifier les champs. Le site s'affiche tout seul, rien d'autre à toucher.

  Champs :
    titre   : titre de l'article
    source  : nom du site ou du média
    date    : date de publication (AAAA-MM-JJ)
    ajoute  : mois où tu l'ajoutes au portfolio (AAAA-MM), sert à regrouper l'affichage
    langue  : "FR" ou "EN"
    url     : lien vers l'article original
    resume  : ton résumé en 2-3 phrases, avec tes propres mots
*/

const ARTICLES = {

    cyber: [
        {
            titre: "Les réseaux sociaux sont-ils devenus la nouvelle boîte à arnaques ?",
            source: "Bitdefender (blog)",
            date: "2026-07-06",
            ajoute: "2026-09",
            langue: "FR",
            url: "https://www.bitdefender.com/fr-fr/blog/hotforsecurity/les-reseaux-sociaux-sont-il-devenus-la-nouvelle-boite-a-arnaques",
            resume: "S'appuyant sur le rapport mondial 2026 de Bitdefender, l'article montre que 36 % des utilisateurs exposés à des arnaques sur les réseaux sociaux ont interagi avec elles. Les arnaques liées au mode de vie y réussissent mieux que les arnaques financières classiques."
        },
        {
            titre: "Cameroun. « Mon compte a été vidé » : la cyberpiraterie prend le large",
            source: "Le360 Afrique",
            date: "2026-07-26",
            ajoute: "2026-09",
            langue: "FR",
            url: "https://afrique.le360.ma/societe/cameroun-mon-compte-a-ete-vide-la-cyberpiraterie-prend-le-large_ZDXCQHAIIZHJVDAFZBYUXY75WQ/",
            resume: "L'agence camerounaise des technologies de l'information a traité 32 500 plaintes l'an dernier, soit 30 % de plus. Les comptes Facebook, WhatsApp, Instagram et TikTok sont piratés tous les jours à Yaoundé, souvent suivis de fausses demandes d'aide envoyées aux proches de la victime."
        },
        {
            titre: "Facebook : les Tunisiens ciblés par une nouvelle technique de piratage, alerte l'ANCS",
            source: "Webdo.tn",
            date: "2026-08-14",
            ajoute: "2026-10",
            langue: "FR",
            url: "https://www.webdo.tn/fr/actualite/national/facebook-les-tunisiens-cibles-par-une-nouvelle-technique-de-piratage-alerte-lancs/402565/",
            resume: "L'agence tunisienne de cybersécurité alerte sur la hausse des piratages de comptes Facebook. L'arnaque repose sur une confusion : le code reçu par SMS paraît anodin alors qu'il sert à vérifier l'identité du titulaire du compte. L'agence conseille de vérifier les paramètres de sécurité, de changer le mot de passe et de contrôler les sessions et appareils connectés."
        },
        {
            titre: "Meta frappe fort contre les réseaux d'escrocs : 3,7 millions de comptes et pages ciblés",
            source: "Hespress FR",
            date: "2026-09-24",
            ajoute: "2026-10",
            langue: "FR",
            url: "https://fr.hespress.com/489534-meta-frappe-fort-contre-les-reseaux-descrocs-37-millions-de-comptes-et-pages-cibles.html",
            resume: "Meta a supprimé ou désactivé 3,7 millions de comptes, pages et contenus liés à des escroqueries, grâce notamment aux informations de la police de Singapour. Selon Meta, les fraudeurs utilisent l'IA pour créer rapidement de faux profils et des images trompeuses."
        },
        {
            titre: "PHP : deux failles critiques ont fuité avant l'heure, un correctif d'urgence arrive ce 21 octobre !",
            source: "IT-Connect (Florian Burnel)",
            date: "2026-10-21",
            ajoute: "2026-11",
            langue: "FR",
            url: "https://www.it-connect.fr/php-failles-critiques-rce-cve-2026-109618-cve-2026-109619/",
            resume: "Un message supprimé depuis sur Hacker News annonçait deux failles d'exécution de code à distance dans PHP, confirmées ensuite par la société watchTowr (CVE-2026-109618 et CVE-2026-109619). L'équipe de sécurité de PHP a alors annoncé un correctif pour le 21 octobre à 16 h, heure de Paris. D'après le CERT-EU, les versions corrigées sont PHP 8.5.12, 8.4.27, 8.3.36 et 8.2.35."
        },
        {
            titre: "Compte Instagram ou Facebook piraté, faux compte à votre nom : récupérer l'accès, faire effacer et obtenir réparation (2026)",
            source: "Kohen Avocats",
            date: "2026-10-14",
            ajoute: "2026-11",
            langue: "FR",
            url: "https://kohenavocats.fr/2026/10/14/compte-instagram-facebook-pirate-faux-compte-effacer-plainte-reparation-2026/",
            resume: "L'article propose une méthode pour récupérer l'accès à un compte sans détruire les preuves, exiger l'effacement d'un faux compte, déposer plainte et saisir la CNIL. Il distingue le piratage, qui relève de la sécurisation et de la récupération d'accès, de la création d'un faux compte, qui relève de l'usurpation d'identité. Blog d'un cabinet d'avocats : l'angle est juridique."
        },
        {
            titre: "Black Friday 2026 : le festival des fausses promotions et des arnaques est ouvert !",
            source: "FranceTransactions.com",
            date: "2026-11-22",
            ajoute: "2026-11",
            langue: "FR",
            url: "https://www.francetransactions.com/actus/actualites-socio-economiques/black-friday-2026-le-festival-des-fausses-promotions-et-des-arnaques-est-ouvert.html",
            resume: "L'article décrit les pièges du Black Friday : fausses réductions, faux sites, faux avis et faux SMS de livraison. Une partie est consacrée aux réseaux sociaux, où des publicités séduisantes renvoient vers des boutiques frauduleuses, parfois avec une adresse très proche de celle d'un vrai commerçant. Il rappelle qu'une publicité sur une grande plateforme ne prouve pas que le vendeur soit honnête et conseille de chercher le site officiel plutôt que de suivre le lien. Site d'information sur l'épargne : l'angle est celui du consommateur."
        },
        {
            titre: "L'OFCS alerte sur la hausse des fausses publicités IA pour le Black Friday",
            source: "Nouvelles du Monde",
            date: "2026-11-28",
            ajoute: "2026-11",
            langue: "FR",
            url: "https://www.nouvelles-du-monde.com/lofcs-alerte-sur-la-hausse-des-fausses-publicites-ia-pour-le-black-friday/",
            resume: "L'Office fédéral suisse de la cybersécurité a alerté début novembre sur la hausse des boutiques fictives alimentées par l'IA, dont les fausses publicités sur les réseaux sociaux atteignent un réalisme inédit. Certaines boutiques utilisent un nom de domaine en .ch et citent une localité suisse pour inspirer confiance. Pour la France, l'article rapporte que, selon McAfee, le nombre de personnes victimes de ces fausses publicités a plus que doublé en un an. Il reprend des informations de Blick et de franceinfo."
        },
        {
            titre: "Piratage Messenger : quand vos propres proches deviennent les complices involontaires des escrocs",
            source: "Planet.fr (Stéphane Leduc)",
            date: "2026-12-11",
            ajoute: "2026-12",
            langue: "FR",
            url: "https://www.planet.fr/piratage-messenger-quand-vos-propres-proches-deviennent-les-complices-involontaires-des-escrocs.3000819.817030.html",
            resume: "Une arnaque aux fausses cartes cadeaux de 100 euros, prétendument valables chez E.Leclerc ou Intermarché, se propage sur Facebook Messenger à partir des comptes piratés de proches. Plusieurs magasins ont alerté publiquement que leur identité était usurpée. L'article montre qu'un message venant d'un ami n'est pas forcément fiable : c'est parfois son compte qui a été piraté."
        },
        {
            titre: "Réseaux sociaux : sécuriser son compte et sa vie privée",
            source: "Cybero Plus",
            date: "2026-12-06",
            ajoute: "2026-12",
            langue: "FR",
            url: "https://www.cyberoplus.com/2026/12/reseaux-sociaux-securiser-compte-vie-privee.html",
            resume: "Ce guide propose un audit de ses comptes : mot de passe unique, double authentification, profil restreint, contrôle des appareils connectés, retrait des applications tierces et géolocalisation désactivée. Il liste les signes d'un compte piraté et la marche à suivre dans l'ordre : reprendre l'accès, changer le mot de passe, fermer les sessions, prévenir ses contacts, puis signaler et porter plainte si nécessaire. Blog grand public : les conseils restent généraux."
        }
    ],

    automatisation: [
        {
            titre: "RPA, IA ou hybride : quelle automatisation choisir pour vos processus métier en 2026 ?",
            source: "Techsy",
            date: "2026-07-21",
            ajoute: "2026-09",
            langue: "FR",
            url: "https://techsy.io/fr/blog/rpa-vs-ia-automatisation",
            resume: "L'article défend un modèle hybride : un agent IA décide et orchestre, tandis que des robots RPA exécutent les étapes qui suivent toujours les mêmes règles. Il cite une prévision de Gartner selon laquelle 40 % des applications d'entreprise intégreront des agents IA dédiés d'ici fin 2026, contre moins de 5 % en 2025. Blog d'un éditeur : l'angle est commercial."
        },
        {
            titre: "Computer use agents: From RPA to agentic process automation (APA)",
            source: "Citi Ventures",
            date: "2026-08-24",
            ajoute: "2026-10",
            langue: "EN",
            url: "https://www.citigroup.com/ventures/perspectives.html",
            resume: "Les agents capables d'utiliser un ordinateur comme le ferait une personne sont présentés comme une nouvelle approche de l'automatisation en entreprise, portée par un écosystème croissant de startups. Le lien pointe vers la page « Perspectives » de Citi Ventures, où se trouve l'article."
        },
        {
            titre: "GitHub Actions for developers who still deploy manually",
            source: "DEV Community",
            date: "2026-08-03",
            ajoute: "2026-09",
            langue: "EN",
            url: "https://dev.to/carlosjcastrog/github-actions-for-developers-who-still-deploy-manually-22he",
            resume: "L'article explique comment placer le pipeline CI/CD directement dans le dépôt, avec des workflows YAML déclenchés par les événements Git. Il détaille aussi les nouveautés de juillet-août 2026 : Copilot CLI utilisable dans un workflow sans jeton personnel, et version minimale imposée aux runners auto-hébergés."
        },
        {
            titre: "OpenTofu vs Terraform in 2026: which should you use for IaC?",
            source: "StackGuardian",
            date: "2026-08-21",
            ajoute: "2026-10",
            langue: "EN",
            url: "https://www.stackguardian.io/post/opentofu-vs-terraform",
            resume: "OpenTofu et Terraform ont réellement divergé en 2026 : licences et gouvernance différentes, et des fonctionnalités présentes dans l'un mais pas dans l'autre. À la mi-2026, OpenTofu était en version 1.12.2, avec plus de 3 900 fournisseurs dans son registre, contre Terraform 1.14.x. Site d'un éditeur d'outils : l'angle est commercial."
        },
        {
            titre: "n8n Agents : quand l'automatisation devient agentique",
            source: "L'AGENT X",
            date: "2026-10-02",
            ajoute: "2026-11",
            langue: "FR",
            url: "https://lagentx.com/n8n-agents-automatisation-agentique/",
            resume: "Le 25 septembre 2026, n8n a présenté un nouveau type d'agent qui reçoit un objectif, choisit lui-même ses outils et détermine les étapes à suivre. Selon l'article, l'intérêt principal est de faire travailler agents et workflows ensemble, avec des agents utilisables directement depuis Slack, Telegram, Linear ou Discord. Blog d'une agence spécialisée en IA : l'angle est commercial."
        },
        {
            titre: "Terraform in CI/CD: Plan/Apply Gates with GitHub Actions",
            source: "DEV Community (manojkagitha)",
            date: "2026-10-26",
            ajoute: "2026-11",
            langue: "EN",
            url: "https://dev.to/manojkagitha/terraform-in-cicd-planapply-gates-with-github-actions-1onn",
            resume: "Les modifications d'infrastructure passent par un plan sur la pull request, une relecture, puis un apply lancé depuis la CI avec des identifiants à courte durée de vie. L'authentification OIDC remplace les clés d'accès stockées dans GitHub Secrets, et la promotion se fait de staging vers prod, jamais en parallèle."
        },
        {
            titre: "Ansible in 2026: Why It Remains the Backbone of Modern Infrastructure Automation",
            source: "Medium (Itcharlie Mj)",
            date: "2026-11-06",
            ajoute: "2026-11",
            langue: "EN",
            url: "https://medium.com/@itcharlie.mj2/ansible-in-2026-why-it-remains-the-backbone-of-modern-infrastructure-automation-371dd280af4a",
            resume: "L'auteur présente Ansible comme le maillon qui relie les autres outils DevOps : Terraform crée l'infrastructure, Ansible configure les systèmes et déploie les applications, et Jenkins ou GitHub Actions orchestrent le pipeline. Selon lui, Ansible ne remplace ni Terraform, ni Kubernetes, ni les outils de CI/CD. Il l'inscrit aussi dans une démarche GitOps, où l'automatisation est versionnée et exécutée par les pipelines."
        },
        {
            titre: "AI Agents in 2026: How Autonomous Workflows Are Replacing Repetitive Office Tasks",
            source: "DEV Community (NextGenTechPulse)",
            date: "2026-11-26",
            ajoute: "2026-11",
            langue: "EN",
            url: "https://dev.to/nextgentechpulse/ai-agents-in-2026-how-autonomous-workflows-are-replacing-repetitive-office-tasks-h4m",
            resume: "Un agent IA reçoit un objectif et non un script : il décompose la tâche, choisit ses outils et vérifie son propre résultat. Les premiers usages fiables concernent des tâches répétitives et encadrées (finance, support, RH, assistance informatique comme les réinitialisations de mots de passe). L'article met en garde contre les erreurs de l'IA, les droits d'accès trop larges et les workflows fragiles, et conseille de commencer petit avec une validation humaine avant de laisser l'agent agir seul."
        },
        {
            titre: "pull_request_target enforcement begins December 2",
            source: "GitHub Changelog",
            date: "2026-12-02",
            ajoute: "2026-12",
            langue: "EN",
            url: "https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/",
            resume: "Depuis le 2 décembre 2026, GitHub Actions bloque par défaut les workflows déclenchés par pull_request_target dans les dépôts publics concernés, sauf si une politique d'événements l'autorise. Ces workflows s'exécutent dans le contexte du dépôt de base et peuvent accéder à ses secrets, d'où ce changement de sécurité. GitHub conseille de consulter « Policy insights » pour repérer les exécutions bloquées et de passer à un événement plus sûr comme pull_request. Source officielle de GitHub."
        },
        {
            titre: "GitHub Can Now Flag Secrets in Actions Logs, but There's More to Turn On",
            source: "eWEEK",
            date: "2026-12-08",
            ajoute: "2026-12",
            langue: "EN",
            url: "https://www.eweek.com/news/github-actions-secret-scanning/",
            resume: "GitHub a rendu disponible la détection de secrets dans les journaux d'exécution de GitHub Actions. Elle est réservée aux clients GitHub Enterprise Cloud disposant de Secret Protection ou d'Advanced Security, et s'active dans les règles de sécurité de l'entreprise. L'analyse se fait une fois le workflow terminé. eWEEK précise qu'elle couvre moins de types d'identifiants que l'analyse des dépôts : une liste d'alertes vide peut donc cacher des failles."
        }
    ]

};
