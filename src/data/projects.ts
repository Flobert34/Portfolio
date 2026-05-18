export interface Project {
    id: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    context: string;
    learnings: string[];
    methods?: string[];
    contributions?: string[];
    features?: string[];
    gallery?: string[];
    video?: string;
    tags: string[];
    image?: string;
    links?: {
        github?: string;
        live?: string;
    };
    date: string;
    duration: string;
    team?: string;
}

export const projects: Project[] = [
  {
    id: "sae-web-s3",
    title: "Projet Développement Web",
    shortDescription: "Application web permettant la mise en place d’un système de vote en ligne sécurisé, développée en équipe dans le cadre du BUT Informatique.",
    fullDescription: "Ce projet consistait à concevoir et développer une application web complète intégrant un système de vote en ligne." +
        "L’objectif était de permettre à des utilisateurs de participer à des votes de manière sécurisée et structurée," +
        "avec une gestion des sessions, des résultats et des données associées." +
        "Le projet couvrait l’ensemble du cycle de développement : analyse du besoin, conception de la base de données," +
        "développement du front-end et du back-end, ainsi que les phases de tests et de validation." +
        "Une attention particulière a été portée à l’ergonomie de l’interface, à la cohérence des données" +
        "et au respect des bonnes pratiques de développement web.",
    context: "Projet réalisé dans le cadre du BUT Informatique, en équipe de quatre personnes." +
        "Le projet répondait à une commande académique formulée par un enseignant jouant le rôle de client," +
        "avec un besoin fonctionnel précis et des attentes à respecter." +
        "Le développement s’est appuyé sur la méthode Agile Scrum, avec une organisation en sprints," +
        "un suivi régulier de l’avancement et des ajustements en fonction des retours du client." +
        "Le projet était contraint par un calendrier imposé et par des exigences techniques," +
        "notamment en matière de structuration du code, de gestion des données et de collaboration en équipe.",
    learnings: [
        "Conception d’une application web complète",
        "Gestion et sécurisation des données en base de données",
        "Travail en équipe avec Git et gestion de versions",
        "Respect d’un cahier des charges et de délais imposés",
        "Meilleure compréhension du fonctionnement client / serveur",
        "Application de la méthode Agile Scrum"
    ],
    tags: ["PHP", "MySQL", "HTML/CSS", "JavaScript", "Git"],
    date: "2025-2026",
    duration: "4 mois",
    team: "4 personnes",
      image: "/sae-s3-vote/sae-vote.png",
      contributions: ["Participation à la conception globale de l’architecture de l’application",
          "Conception et développement de la logique de vote (algorithmes)",
          "Création des formulaires de création et de modification des votes (front-end et back-end)",
          "Correction de bugs et amélioration de la stabilité du projet",
          "Collaboration avec l’équipe pour livrer une application fonctionnelle"
      ],
      methods: ["Organisation du projet selon la méthode Agile Scrum",
          "Découpage du travail en sprints avec définition des objectifs",
          "Utilisation d’un backlog pour prioriser les fonctionnalités",
          "Réunions régulières pour suivre l’avancement et ajuster le travail",
          "Collaboration via Git et GitHub pour le versioning et les revues de code"
      ],
      links: {
        github: "https://gitlabinfo.iutmontp.univ-montp2.fr/sae3a/projets/aubertf-prudhommet-guibalf-brossarde/sae3a-base",
      },
      gallery: ["/sae-s3-vote/creationQuestion.png", "/sae-s3-vote/detailQuestion.png", "/sae-s3-vote/resultatQuestion.png"],
  },
  {
    id: "code-game-jam-2025",
    title: "Code Game Jam 2025",
    shortDescription: "Création d'un jeu vidéo en 24h lors d'une compétition de développement.",
    fullDescription: "Ce projet a été réalisé lors d’une Code Game Jam, un événement de développement intensif durant lequel " +
        "une équipe doit concevoir un jeu vidéo complet en un temps très limité." +
        "À partir d’un thème imposé, notre objectif était de produire un jeu fonctionnel intégrant des mécaniques de gameplay cohérentes et une expérience jouable." +
        "Le projet s’est concentré sur la mise en œuvre rapide des mécaniques de jeu, la gestion des interactions," +
        "et l’assemblage des différentes composantes du jeu (logique, graphismes et sons), tout en respectant une contrainte de temps forte.",
    context: "Projet réalisé lors d’une Code Game Jam, en équipe de cinq personnes, sur une durée de 24 heures." +
        "Le thème du jeu était révélé au début de l’événement, imposant une phase de conception très courte suivie d’un développement intensif." +
        "Le projet s’est déroulé dans un contexte de forte contrainte temporelle," +
        "nécessitant des choix techniques rapides, une bonne répartition des rôles et une communication efficace entre les membres de l’équipe.",
    learnings: [
      "Gestion du temps et priorisation des features",
      "Développement rapide de prototypes",
      "Utilisation d'un moteur de jeu (GameMaker)",
      "Travail sous pression et prise de décisions rapides",
      "Game design et expérience utilisateur"
    ],
    tags: ["GameMaker", "GML", "Game Design", "Teamwork"],
    date: "2025",
    duration: "24 heures",
    team: "5 personnes",
      links: {
        live: "https://oxirus.itch.io/melo-knight",
      },
      methods: [
          "Répartition rapide des rôles au sein de l’équipe",
          "Définition des mécaniques principales dès le début du projet",
          "Intégration continue des fonctionnalités dans le projet global",
          "Communication constante pour ajuster les choix techniques"
      ],
      contributions: [
          "Développement de la logique principale du jeu",
          "Implémentation des systèmes de jeu côté code",
          "Optimisation et correction du code pour assurer un gameplay fluide",
          "Support technique à l’équipe pour l’intégration des éléments graphiques et sonores"
      ],
      image: "/cgj25/jeu-CGJ.png",
      gallery: ["/cgj25/meloKnight.png"],
      video: "/cgj25/CGJ.mp4",
  },
  {
    id: "nuit-info-2025",
    title: "Nuit de l'Info  2025",
      shortDescription: "Application web développée en une nuit lors de la Nuit de l’Info, visant à sensibiliser au numérique libre, " +
          "responsable et durable à travers une approche pédagogique et interactive.",
      fullDescription: "Ce projet a été réalisé dans le cadre de la Nuit de l’Info, un hackathon national réunissant des étudiants en informatique autour d’un sujet imposé. " +
          "En une nuit, notre équipe a conçu et développé une application web visant à sensibiliser les utilisateurs aux enjeux de la dépendance aux Big Tech " +
          "et à promouvoir des alternatives numériques libres, responsables et durables.\n\n" +
          "L’application prend la forme d’un site web interactif permettant de découvrir la démarche NIRD (Numérique Inclusif, Responsable et Durable), " +
          "d’expliquer ses principes et de montrer comment un établissement scolaire peut progressivement réduire sa dépendance aux solutions propriétaires. " +
          "Le projet met l’accent sur la pédagogie, l’accessibilité et l’engagement des utilisateurs, malgré des contraintes fortes de temps.",
      context: "La Nuit de l’Info est un événement national annuel durant lequel des équipes d’étudiants disposent d’une seule nuit pour " +
          "développer une application web fonctionnelle autour d’un sujet imposé. L’édition à laquelle nous avons participé portait sur la démarche NIRD " +
          "(Numérique Inclusif, Responsable et Durable), qui vise à aider les établissements scolaires à réduire leur dépendance aux Big Tech, " +
          "à lutter contre l’obsolescence programmée et à promouvoir les logiciels libres.\n\nLe projet devait impérativement être mis en ligne à la fin de la nuit, " +
          "utiliser des ressources libres de droit et être diffusé sous licence libre. Le travail s’est déroulé en équipe, dans un contexte de forte contrainte temporelle, " +
          "nécessitant une organisation efficace, une priorisation rapide des fonctionnalités et une collaboration intensive.",
      learnings: [
      "Développement rapide et efficace",
      "Collaboration intensive en équipe",
      "Intégration d'APIs externes",
      "Gestion du stress et de la fatigue"
    ],
    tags: ["HTML/CSS", "Javascript", "Git", "Hackathon"],
    date: "2025",
    duration: "16 heures",
    team: "5 personnes",
      image: "/ndi25/ndi.png",
      links: {
          github: "https://github.com/guibalf/NuitInfo",
          live: "https://webinfo.iutmontp.univ-montp2.fr/~guibalf/nuitinfo/",
      },
      contributions: ["Participation à la conception de l’architecture du site",
          "Développement du mémo pour apprendre en jouant",
          "Collaboration avec l’équipe pour finaliser une version fonctionnelle avant la deadline"],
      methods: ["Répartition rapide des rôles au sein de l’équipe",
          "Priorisation des fonctionnalités essentielles",
          "Développement sous forte contrainte de temps",
          "Utilisation de Git pour le travail collaboratif",
          "Communication permanente"],
      gallery: ["/ndi25/memo-NDI.png", "/ndi25/laserGame-NDI.png", "/ndi25/rpg-NDI.png", "/ndi25/snake-NDI.png"],
      /*features?: string[];
      video?: string;*/
  },

  {
    id: "code-game-jam-2026",
    title: "Code Game Jam 2026",
    shortDescription: "Clicker web développé en 24h lors de la Code Game Jam 2026 autour du thème « Fête des clics ».",
    fullDescription: "Participation à la Code Game Jam 2026, compétition de création de jeux web en 24 heures autour d’un thème imposé. " +
        "Pour cette édition, le thème était « Fête des clics », ce qui nous a inspiré un jeu de type clicker totalement jouable depuis un navigateur. " +
        "Le développement s’est concentré sur l’implémentation des mécaniques de clics, la gestion des scores et l’animation interactive des éléments du jeu. " +
        "L’objectif était d’offrir une expérience fluide et engageante malgré la forte contrainte de temps.",
    context: "Événement Code Game Jam 2026, en équipe de 4 personnes, avec une durée limitée à 24 heures. " +
        "Le thème « Fête des clics » a été dévoilé au début de l’événement et notre équipe a décidé de créer un clicker web en HTML/CSS/JavaScript. " +
        "L’accent a été mis sur la rapidité d’implémentation, la cohérence des mécaniques de jeu et la fluidité de l’expérience utilisateur.",
    learnings: [
        "Travail sous forte contrainte temporelle",
        "Développement rapide de prototypes",
        "Gestion d’événements et interactions utilisateur en JavaScript",
        "Collaboration efficace en équipe",
        "Compréhension des boucles de jeu et des mécaniques dynamiques"
    ],
      tags: ["HTML/CSS", "Javascript", "Game", "Clicker", "Teamwork"],
      date: "2026",
      duration: "24 heures",
      team: "4 personnes",
      links: {
          live: "https://webinfo.iutmontp.univ-montp2.fr/~guibalf/cliquer/",
          github: "https://github.com/guibalf/cliquer",
      },
      methods: [
          "Répartition rapide des tâches dès le lancement de la jam",
          "Découpage des mécaniques de jeu prioritaires",
          "Tests fréquents pour valider l’interactivité",
          "Itérations rapides pour ajuster la jouabilité",
          "Communication continue entre les membres de l’équipe"
      ],
      contributions: [
          "Développement de la logique principale du clicker (gestion des clics et du score)",
          "Création des interactions utilisateur (animations, réactions aux clics)",
          "Optimisation du code pour garantir une expérience fluide",
          "Tests fonctionnels et corrections de bugs durant l’événement"
      ],
      image: "/cgj26/cliker.png",
      gallery: ["/cgj26/cliker2.png"],
  },
    {
        id: "sae-web-s4",
        title: "Projet Développement Web",
        shortDescription: "Refactoring et sécurisation d’un site web existant dans le cadre d’une SAE académique, " +
            "avec correction des erreurs de base de données, amélioration de la qualité du code et renforcement des aspects de sécurité.",
        fullDescription: "Ce projet consistait à analyser et refondre un site web existant comportant de nombreuses erreurs techniques, " +
            "des problèmes de logique de base de données, ainsi que des failles potentielles en matière de sécurité. " +
            "L’objectif était d’améliorer la qualité globale du code, de corriger les erreurs de fonctionnement " +
            "et de mettre en œuvre des bonnes pratiques vues en cours pour rendre le site plus robuste, maintenable et sécurisé." +
        "Les principaux axes de travail comprenaient la correction des requêtes SQL, la restructuration des schémas de base de données, " +
            "la refactorisation du code serveur, et l’ajout de mécanismes de sécurité (validation, sanitation, gestion des sessions, etc.).",
        context: "Projet SAE réalisé seul ou en binôme (choisis selon ton cas) dans le cadre du BUT Informatique. " +
            "Le professeur a fourni un site existant avec des erreurs de base de données, une architecture de code fragile, et des risques de sécurité évidents. " +
            "La mission consistait à analyser le site, à identifier les défauts, puis à appliquer les corrections " +
            "et améliorations nécessaires en utilisant les connaissances acquises en base de données, en développement web et en sécurité.",
        learnings: [
            "Analyse critique d’un code existant",
            "Amélioration de la qualité logicielle",
            "Bonne pratique SQL et normalisation des données",
            "Sécurité web (validation, sanitation, gestion des entrées)",
            "Capacité à corriger et optimiser un projet existant"
        ],
        tags: ["PHP", "SQL", "Refactor", "Security", "CodeQuality", "Git"],
        date: "2026",
        duration: "2 mois",
        team: "4 personnes",
        image: "/sae-s4-noodle/accueil-noodle.png",
        contributions: [
            "Analyse et diagnostic des problèmes de la base de données",
            "Refonte des requêtes SQL et optimisation des tables",
            "Refactorisation du code serveur pour améliorer la qualité",
            "Ajout de protections contre les injections et failles XSS/CSRF",
            "Création de tests pour s’assurer de la stabilité des corrections"
        ],
        methods: [
            "Audit du code existant et repérage des erreurs",
            "Analyse du modèle de base de données",
            "Refactorisation progressive du code pour améliorer la lisibilité",
            "Application de bonnes pratiques de sécurité (validation et sanitation)",
            "Tests approfondis pour valider les corrections appliquées"
        ],
        links: {
            github: "https://gitlabinfo.iutmontp.univ-montp2.fr/s4.a.01/projets/aubert-prudhommet-guibalf-brossarde/noodle-code-de-base",
        },
        gallery: ["/sae-s4-noodle/sondage-noodle.png", "/sae-s4-noodle/creation-sondage-noodle.png"],
    },
    {
        id: "stage-iem-2026",
        title: "Stage — Application météo IEM",
        shortDescription: "Développement d'une application web de visualisation en temps réel des données d'une station météo Davis, " +
            "dans le cadre d'un stage de 11 semaines à l'Institut Européen des Membranes.",
        fullDescription: "Ce stage consistait à concevoir et développer from scratch une application web complète pour afficher les données d'une station météo Davis en temps réel. " +
            "L'application récupère les mesures via l'API de la station toutes les 15 secondes, les stocke en base de données MariaDB, et les affiche sous forme de graphiques interactifs. " +
            "Le projet couvre l'ensemble du cycle : modélisation de la base de données, développement du back-end en PHP orienté objet avec une architecture MVC maison, " +
            "création d'un worker PHP tournant en arrière-plan en continu, et développement du front-end en JavaScript vanilla avec Plotly.js. " +
            "L'application intègre un dashboard live avec mise à jour automatique, des graphiques historiques filtrables par jour, semaine, mois, année ou période personnalisée, " +
            "une rose des vents interactive, ainsi que des conversions automatiques des unités américaines de la station (°F, mph, inHg, clics) vers les unités métriques.",
        context: "Stage de 11 semaines réalisé seul à l'Institut Européen des Membranes (IEM) de Montpellier, du 13 avril au 26 juin 2026. " +
            "L'IEM est un laboratoire de recherche universitaire disposant d'une station météo Davis dont les données n'étaient pas exploitées de manière accessible. " +
            "La mission consistait à rendre ces données consultables en temps réel via une interface web, déployée en interne et accessible depuis l'intranet du laboratoire. " +
            "Le projet était encadré par le maître de stage, avec une large autonomie sur les choix techniques et architecturaux.",
        learnings: [
            "Conception et développement d'une architecture MVC PHP maison avec autoloader PSR-4",
            "Mise en place d'un worker PHP en boucle infinie pour la collecte de données en temps réel",
            "Modélisation d'une base de données multi-tables avec clés étrangères et index",
            "Orchestration de services avec Docker Compose (app, worker, BDD, phpMyAdmin)",
            "Intégration d'une API externe et conversion des données à la volée",
            "Visualisation de données avec Plotly.js (graphiques, rose des vents, jauges)",
            "Programmation réactive en JavaScript vanilla (Proxy, applyAndRegister, trigger)",
        ],
        tags: ["PHP", "MySQL", "Docker", "JavaScript", "Plotly.js", "API", "MVC"],
        date: "Avril - Juin 2026",
        duration: "11 semaines",
        image: "/stage-iem/dashboard.png",
        contributions: [
            "Conception complète de l'architecture MVC et du schéma de base de données",
            "Développement du worker PHP collectant les données toutes les 15 secondes",
            "Développement des repositories et services (PDO, requêtes agrégées, conversions d'unités)",
            "Développement du front-end live avec mise à jour automatique toutes les 15 secondes",
            "Développement des graphiques historiques avec filtres par période et graduation",
            "Mise en place de l'environnement Docker Compose complet",
        ],
        methods: [
            "Analyse du besoin et modélisation du schéma de base de données avant tout développement",
            "Architecture en couches : Controleur → Service → Repository → BDD",
            "Développement itératif : dashboard live d'abord, puis graphiques historiques",
            "Utilisation de Docker pour isoler l'environnement et garantir la reproductibilité",
            "Versioning Git avec repository privé à la demande du maître de stage",
        ],
        gallery: [
            "/stage-iem/formulaire.png",
            "/stage-iem/graphique.png",
        ],
    },
];
