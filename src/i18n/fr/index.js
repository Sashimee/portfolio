// French

export default {
  layout: {
    language: "Langue",
    home: "Accueil",
    about: "À propos",
    blog: "Blog",
    projects: "Projets",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    theme: "Changer de thème",
    skip: "Aller au contenu",
    language_failed: "Cette langue n'a pas pu être chargée. Vérifiez votre connexion et réessayez."
  },
  home: {
    eyebrow: "Green coding",
    hi: "Salut, je suis Alex,",
    designation: "un passionné d'informatique éco-responsable",
    detail_1:
      "L'informatique est mon moteur et j'adore travailler sur des projets qui correspondent à mes valeurs.",
    detail_2:
      "Mon objectif ? Allier technologie et écologie pour un avenir plus vert.",
    more: "En savoir plus",
    featured_eyebrow: "Sélection",
    featured_title: "Des projets en ligne",
    featured_all: "Tous les projets",
    lately: "Dernièrement",
    lately_addon: "Nouvelle extension de navigateur",
    lately_article: "Dernier article",
    writing_title: "Derniers articles",
    writing_all: "Tous les articles",
    colophon_eyebrow: "Colophon",
    colophon_title: "Ce site applique ce qu'il défend",
    colophon: [
      {
        title: "Aucun traceur avant votre accord",
        body:
          "Les statistiques ne sont chargées qu'une fois que vous les acceptez. En cas de refus, le script n'est jamais demandé."
      },
      {
        title: "Une police, trois graisses",
        body:
          "Lexend est auto-hébergée pour les titres. Tout le reste utilise les polices déjà présentes sur votre appareil — aucun aller-retour réseau."
      },
      {
        title: "Images recadrées, compressées, différées",
        body:
          "Chaque capture est en WebP, chargée à la demande et dans un ratio fixe : rien ne bouge pendant que la page se remplit."
      }
    ]
  },
  about: {
    eyebrow: "À propos",
    title: "Développeur full stack, attentif à l'empreinte du code",
    paragraph_1:
      "Je suis convaincu que la technologie peut jouer un rôle majeur dans la lutte contre le changement climatique. C'est pourquoi je me suis spécialisé dans le '<strong>Green Coding</strong>', une approche qui vise à réduire l'empreinte carbone du secteur informatique.",
    paragraph_2:
      "Né en '86, j'ai toujours été fasciné par l'informatique. Autodidacte, j'ai acquis une grande partie de mes connaissances en travaillant sur des projets personnels et en explorant différents domaines de l'informatique.",
    stack_eyebrow: "Stack",
    list_label: "Les technologies que j'utilise",
    groups: {
      frontend: "Front-end",
      backend: "Back-end",
      infra: "Infrastructure",
      tools: "Outils"
    },
    elsewhere: "Me retrouver",
    cta_title: "On en discute ?",
    incentive:
      "Vous pouvez en découvrir plus en me contactant ou en jetant un œil à mes projets personnels :"
  },
  blog: {
    eyebrow: "Écrits",
    lead:
      "Des notes sur le green coding, l'informatique durable et le développement web.",
    read: "Lire l'article",
    back: "Retour vers le blog",
    incentive:
      "Afin d'être tenu au courant de l'actualité de mon blog, veuillez entrer votre adresse email :",
    reading_time: "{minutes} min de lecture",
    next: "À lire ensuite",
    zoom: "Agrandir l'image"
  },
  projects: {
    eyebrow: "Réalisations",
    lead: "Sites en ligne, modèles et expérimentations archivées.",
    back: "Retour aux projets",
    preview: "Démo",
    open: "Ouvrir dans un onglet",
    categories: {
      label: "Catégories",
      all: "Tous",
      live: "En ligne",
      template: "Modèle",
      archive: "Archive"
    },
    texts: {
      sofabuds:
        "Une extension de navigateur pour regarder ensemble depuis des foyers différents : lecture, pause, déplacement et vitesse restent accordés jusqu’à six personnes, chacune avec son propre abonnement. Webcams et micros passent directement d’un navigateur à l’autre en WebRTC, avec une discussion, des réactions, le téléphone comme caméra et quelques petits jeux. TypeScript et Preact sur Manifest V3, construite avec WXT. Gratuite, sans compte, sans pistage et sans publicité.",
      picCollage:
        "Un fabricant de collages photo, qui tourne entièrement dans le navigateur\u202f: aucun compte, aucun serveur, rien qui remonte. React 19, TypeScript et Konva, installable en PWA sur iPhone et Android, utilisable hors ligne. Les photos sont décodées, retouchées et exportées sur l\u2019appareil — les octets vivent dans IndexedDB et ne voyagent jamais. Des grilles prêtes à l\u2019emploi, d\u2019une à seize photos, plus des mises en page qu\u2019on dessine soi-même, du texte, des autocollants, des formes, une pile de filtres, une retouche embarquée qui ne télécharge aucun modèle, et un export en PNG, JPG, SVG, PDF ou en archive de toutes les pages. Six langues, thème clair et sombre, et un premier chargement de 221 kilo-octets compressés — l\u2019écrivain de PDF en pèse quatre cents de plus, demandés seulement par qui réclame un PDF. Des fichiers statiques sur GitHub Pages, déployés par une poussée.",
      royaumeFoot:
        "Un jeu de foot en 3D pour des enfants de six ans, jou\u00e9 par des princesses et des chevaliers\u202f: on glisse vers le but, et ce qu'on vient chercher est la garde-robe, pas le score. React 19, TypeScript et three.js via react-three-fiber, installable en PWA et enti\u00e8rement jouable hors ligne. Aucun compte, rien qui remonte\u202f: la progression tient dans localStorage, les six langues sont embarqu\u00e9es, et l'ensemble n'est que des fichiers statiques derri\u00e8re nginx. Presque rien n'est un fichier\u202f: personnages, ch\u00e2teau et gardiens sont b\u00e2tis en primitives, les textures sont peintes sur un canevas 2D au d\u00e9marrage, les sons sont synth\u00e9tis\u00e9s en Web Audio, et toutes les images du d\u00e9p\u00f4t r\u00e9unies font neuf kilo-octets. Un harnais de difficult\u00e9, en int\u00e9gration continue, balaie tous les gestes qu'un enfant peut produire et fait \u00e9chouer la construction si le jeu cesse d'\u00eatre gentil.",
      aura:
        "Un lien permanent qui dit comment vous allez\u202f: on envoie mood.bas.lu/<vous> une fois, on change ce qu'il raconte quand on veut. Toute la difficult\u00e9 est l'aper\u00e7u \u2014 une messagerie affiche une carte moissonn\u00e9e des jours plus t\u00f4t. La page n'est jamais mise en cache, et l'adresse de la carte est une empreinte de ce qu'elle dessine\u202f: changer d'humeur produit une URL qu'aucune plateforme n'a jamais demand\u00e9e, donc aucune copie p\u00e9rim\u00e9e \u00e0 servir. Next.js, TypeScript et PostgreSQL, conteneuris\u00e9s sur un VPS auto-h\u00e9berg\u00e9. Une visite se compte sans cookie et sans conserver d'adresse\u202f: une empreinte sur une cl\u00e9 al\u00e9atoire du jour, d\u00e9truite au bout de trois jours.",
      schoulbus:
        "Personnalise le plan officiel du bus scolaire de Beckerich pour chaque enfant : l'arrêt utile — desservi dans la bonne direction vers son école — le temps de marche et les départs du jour. React 19, TypeScript et Vite en PWA hors-ligne, avec une API Hono + PostgreSQL conteneurisée sur VPS. Cinq langues, fiche imprimable, export vers l'agenda. Aucune donnée de famille ne quitte l'appareil : le partage voyage dans le fragment de l'URL, et la recherche d'adresse est entièrement locale.",
      baskewitsch:
        "Le site que vous lisez. Quasar 2 et Vue 3, construit en pages statiques dans trois langues et servi par NGINX, avec un petit service Hono qui relaie le formulaire de contact. La mesure d’audience ne se charge que si vous l’acceptez.",
      dawa:
        "Merci à Laurent Bourgeois, Aurélien Pal et Ilyes Satouri pour cette superbe collaboration. C'est le projet qui a validé nos compétences de développeur Full Stack avec Numericall.",
      abg:
        "Après quelques recherches, j'ai découvert que la requête 'about blank' était utilisée dans le monde entier. (https://trends.google.fr/trends/explore?q=about%20blank) Cela m'a amené à créer ce site pour voir si je pouvais être en tête des classements de recherche grâce à la SEO.",
      boot:
        "Exemple d'un site entièrement construit à l'aide de la technologie bootstrap",
      pet:
        "Mise en page simple d'une page de contact. Structure HTML respectant les meilleures pratiques. Intégration du formulaire de contact et de Google Maps",
      news: "Petit exemple de site d'information.",
      cupcake: "Petit site réactif sur les cupcakes.",
      liberty: "Joli modèle de présentation.",
      peinture:
        "J'ai migré ce site Wordpress chez un autre hébergeur (OVH) et je n'avais accès qu'à un export brut du site et de la base de données. J'ai également ajouté une galerie d'images et corrigé quelques bugs. Le site original a été réalisé par Dotcom",
      old:
        "Mon ancien portfolio. J'ai créé mon propre framework CSS et ajouté différents sous-projets. On y trouve des appels API, une liste Todo et un formulaire de contact."
    }
  },
  contact: {
    eyebrow: "Contact",
    title: "Parlons de votre projet",
    lead: "Une question, une idée, une envie de collaborer ? Écrivez-moi.",
    sending: "Envoi en cours…",
    name: "Votre nom *",
    email: "Votre email *",
    message: "Votre message *",
    submit: "Envoyer",
    reset: "Réinitialiser",
    disclaimer_start: "Ce site est protégé par reCAPTCHA ; la ",
    disclaimer_link_1: "Politique de confidentialité",
    disclaimer_middle: " et les ",
    disclaimer_link_2: "Conditions Générales",
    disclaimer_end: " de Google s'appliquent.",
    please_type: "Veuillez écrire quelque chose",
    missing_email: "Il manque l'email",
    name_long: "Le nom est trop long",
    message_long: "Le message est trop long",
    invalid_email: "Email invalide",
    sent: "Message envoyé",
    not_sent: "Le message n'a pas pu être envoyé, veuillez réessayer plus tard"
  },
  addon: {
    kicker: "Nouvelle extension de navigateur",
    title: "Sofabuds : regarder ensemble, même à distance",
    body: "Jusqu’à six personnes regardent la même vidéo au même moment, chacune avec son propre abonnement. On se voit à la webcam, on discute et on réagit à côté du film. C’est gratuit, sans compte à créer, sans pistage et sans publicité.",
    short: "Regardez la même vidéo au même moment avec cinq amis au plus, webcams et discussion comprises. Gratuit, sans compte à créer.",
    install: "Ajouter à Chrome",
    story: "Comment elle a été construite",
    note: "Pour Chrome et les autres navigateurs Chromium, sur ordinateur.",
    dismiss: "Fermer et ne plus afficher"
  },
  consent: {
    title: "Cookies & mesure d'audience",
    body:
      "Ce site utilise des cookies fonctionnels et, si vous l'acceptez, des cookies de mesure d'audience. Votre choix est conservé un an.",
    more: "En savoir plus",
    accept: "Tout accepter",
    essential: "Essentiels uniquement",
    legal_title: "Informations légales & paramètres",
    settings: "Paramètres",
    tracking_label: "Cookies de mesure d'audience",
    tracking_hint:
      "Google Analytics n'est chargé que si cette option est activée.",
    revoke: "Retirer mon consentement"
  },
  footer: {
    tagline:
      "Développeur web full stack, passionné de green coding et d'informatique durable.",
    navigate: "Navigation",
    elsewhere: "Ailleurs",
    legal: "Informations légales & cookies",
    built: "Construit avec Vue 3 & Quasar",
    cta_eyebrow: "La suite",
    cta: "Construisons quelque chose de plus léger",
    top: "Haut de page"
  },
  blogPost18: {
    title: "855 000 fichiers dans /tmp",
    title2: "Dix sessions d’agents sur une seule machine, et le jour où plus aucune n’a pu écrire",
    sections: [
      {
        title: "Plus de place, vraiment ?",
        paragraphs: [
          "Le 16 décembre, toutes mes sessions Claude Code se sont arrêtées en même temps. Il peut y en avoir dix sur la même machine, chacune sur un projet différent, avec ses propres agents. Toutes recevaient la même réponse à la moindre commande : <em>ENOSPC</em>, plus de place sur le disque.",
          "Le dossier fautif était <em>/tmp</em>, celui des fichiers temporaires. Chez moi il vit en mémoire vive, 16 Go. Ce n’étaient pas les gigaoctets qui manquaient. Un système de fichiers tient aussi un registre, avec une ligne par fichier, et ce registre a une taille fixe : un peu plus d’un million de lignes ici. Il était plein.",
          "Le terminal lui-même a besoin d’écrire un petit fichier temporaire pour lancer une commande. Pendant un quart d’heure environ, l’outil qui aurait servi à réparer était donc en panne lui aussi, partout."
        ],
        img: ""
      },
      {
        title: "Un cache par dossier",
        paragraphs: [
          "Le registre contenait 855 000 fichiers du même genre. Node, qui exécute à peu près tout ce que je construis, sait garder sur disque la version compilée des scripts pour démarrer plus vite. C’est utile, et c’est rangé selon le chemin des fichiers d’origine.",
          "Or mes agents travaillent chacun dans leur copie du projet, un dossier neuf par tâche, pour ne pas se marcher dessus. Un chemin neuf, donc un cache neuf. Le même code était compilé et rangé des dizaines de fois, sous des adresses qui ne resserviraient jamais.",
          "Aucun agent n’avait fait quoi que ce soit d’anormal. Pris un par un, ils écrivaient quelques milliers de petits fichiers dans un dossier prévu pour ça."
        ],
        img: "inodes"
      },
      {
        title: "La facture du jour",
        paragraphs: [
          "La charge de la machine est montée à 20 ce jour-là, pour 12 processeurs. Sur un autre de mes projets, une série de tâches lancées en parallèle n’a vu aboutir qu’une seule modification. Les 28 autres étaient ouvertes et ont dû être reprises dans la série suivante.",
          "Le plus coûteux a été le doute. Quand un test échoue parce que le disque est plein, il échoue comme n’importe quel test. Un agent consciencieux cherche alors le défaut dans le code, et il lui arrive d’en trouver un."
        ],
        img: ""
      },
      {
        title: "Déplacer, puis surveiller",
        paragraphs: [
          "La correction tient en une variable d’environnement : le cache de Node est parti sur le vrai disque. Il y est toujours aussi gros, 484 196 fichiers et 6,4 Go au moment où j’écris, mais il n’y gêne personne.",
          "Un petit script passe aussi toutes les dix minutes. Il efface les fichiers de ce cache qui ont plus de deux jours et fait le ménage dans <em>/tmp</em> si le registre dépasse 70 %. Son journal est vide : il n’a encore jamais eu à intervenir. Aujourd’hui le registre est rempli à 2 %. Je ne peux donc pas affirmer que ce garde-fou fonctionne le jour où il faut, seulement que la cause a disparu."
        ],
        img: ""
      },
      {
        title: "Un règlement de copropriété",
        paragraphs: [
          "Le reste est un texte, dans les consignes que chaque session lit avant de travailler. La charge ne dépasse pas le nombre de processeurs. Un cinquième de la mémoire reste libre. Aucun disque au-dessus de 80 %, registre compris. Au-delà, on ne lance rien de neuf, on nettoie ce qu’on a créé, et on prévient. On ne tue jamais le programme d’une autre session.",
          "Une session joue le rôle de concierge. Pendant que je faisais préparer cet article, elle a écrit à celle-ci pour lui demander de réserver son tour avant d’ouvrir un navigateur ou de lancer une construction complète.",
          "J’ai surtout fait noter une phrase : un disque plein, un programme tué, un ralentissement soudain se traitent d’abord comme un manque de ressources, et on regarde la machine avant de regarder le code."
        ],
        img: ""
      },
      {
        title: "Ce que j’avais mal compté",
        paragraphs: [
          "Je surveillais la mémoire et les gigaoctets, parce que ce sont les chiffres qu’on affiche. Le nombre de fichiers ne figurait sur aucun de mes écrans. Une commande le donne pourtant, <em>df -i</em>, et je ne l’avais jamais tapée sur cette machine avant d’en avoir besoin.",
          "Je ne sais pas quel est le prochain compteur que j’ignore."
        ],
        img: ""
      }
    ]
  },
  blogPost17: {
    title: "Le test instable avait raison",
    title2: "Un échec sur un serveur de tests, vingt-sept lignes pour le reproduire, six pour le corriger",
    sections: [
      {
        title: "Attendu plus de 202, reçu 3,7954",
        paragraphs: [
          "Le 17 décembre au matin, une version de Sofabuds attend ses derniers tests. L’un d’eux ouvre un salon, avance le film à 200 secondes, lance la lecture, puis fait entrer une deuxième personne et vérifie qu’elle arrive au bon endroit. Il échoue : la position devait dépasser 202, elle vaut 3,7954.",
          "Ce test passait la veille. Il passe aussi sur ma machine. Tout le monde connaît la suite : on relance, c’est vert, on publie, et le mot « instable » sert d’explication.",
          "J’ai pour règle d’ouvrir un ticket la première fois qu’un test fait cela. Celui-ci est daté de 5 h 29, heure universelle."
        ],
        img: ""
      },
      {
        title: "Ce que le salon a entendu",
        paragraphs: [
          "Quelques jours plus tôt, les tests avaient commencé à enregistrer chaque message échangé avec le serveur. C’est ce journal qui a évité de discuter dans le vide.",
          "À 5 h 17 min 20,294 s, l’hôte reçoit son message de bienvenue : film en pause, position zéro. À 20,418, il annonce qu’il lit, à la position zéro. Entre les deux, le test a bien demandé la position 200, et aucun message ne la mentionne. Les deux lecteurs étaient donc parfaitement d’accord entre eux, vers la quatrième seconde du film. L’ordre avait disparu avant d’atteindre le réseau."
        ],
        img: ""
      },
      {
        title: "Un quart de seconde sans mémoire",
        paragraphs: [
          "Le moteur de synchronisation regarde le lecteur toutes les 250 millisecondes. Quand la position a changé depuis le dernier regard sans qu’il l’ait demandé, il en déduit que quelqu’un a bougé le film, et il attend l’événement qui le confirme.",
          "Encore faut-il un dernier regard. Le premier n’avait lieu qu’un quart de seconde après l’entrée dans le salon. Le saut du test est tombé juste avant : au premier regard, le moteur a trouvé un film à 200 secondes dans un salon à zéro, n’avait rien à quoi comparer, et a conclu à une dérive. Il a ramené le film au début.",
          "L’événement du saut est arrivé ensuite. Le lecteur était de nouveau à zéro, alors le moteur l’a pris pour l’écho de sa propre correction. Du point de vue du programme, il ne s’était rien passé.",
          "Quelqu’un d’assez rapide aurait vécu la même chose : ouvrir un salon, sauter aussitôt à l’endroit voulu, et voir le film repartir du début. Dans un journal d’erreurs, cela ne laisse aucune trace."
        ],
        img: "premier-regard"
      },
      {
        title: "Six lignes",
        paragraphs: [
          "Le moteur note maintenant l’état du lecteur au moment d’entrer, au lieu d’attendre le premier battement. Cinq lignes dans le moteur, une dans le client qui l’appelle. Le reste de la modification, vingt-sept lignes, ce sont deux tests qui échouent sans elle.",
          "Eux n’ont pas besoin de chance. Le temps y est simulé, et le saut est placé exactement sur le premier regard, son événement juste après."
        ],
        img: ""
      },
      {
        title: "Douze essais qui n’ont rien montré",
        paragraphs: [
          "Avant de corriger, il a fallu essayer de reproduire. Le test d’origine a été relancé douze fois sur l’ancien code, pendant qu’un outil saturait six cœurs du processeur. Douze réussites.",
          "Si la méthode avait été « relancer jusqu’à être sûr », nous aurions été sûrs, et à tort. La fenêtre était trop étroite pour qu’on tombe dedans par insistance. C’est la lecture des horodatages qui l’a trouvée, et la preuve est venue du test à temps simulé.",
          "La correction a été ouverte à 19 h 02 et fusionnée à 19 h 14. Elle est dans la version 0.2.2."
        ],
        img: ""
      },
      {
        title: "Et les autres",
        paragraphs: [
          "Il serait commode d’en tirer que les tests instables ont toujours raison. Depuis fin novembre, dix-huit tickets de ce projet portent le mot <em>flaky</em> dans leur titre. Dans la plupart, c’était bien le test qui avait tort : il vérifiait l’écran avant que celui-ci ait fini de se mettre à jour. On remplace l’attente fixe par une attente de la bonne condition, et c’est réglé.",
          "Dix-sept sont fermés. Le dix-huitième date du même 17 décembre : la lecture demandée par l’hôte est annulée, et les deux films restent en pause pendant dix secondes. Quinze passages sur ma machine, quinze réussites. Il ressemble beaucoup à celui que je viens de raconter, et je ne sais pas encore si c’est le même genre de défaut ou un test mal écrit. Il reste ouvert."
        ],
        img: ""
      }
    ]
  },
  blogPost16: {
    title: "Personne n’a mis votre film en pause",
    title2: "Ce que Sofabuds a appris en cessant de corriger la lecture à la place des gens",
    sections: [
      {
        title: "Ça saccade quand ça synchronise",
        paragraphs: [
          "Le 29 novembre, j’ai essayé pour de vrai la version 0.1.1 de mon extension avec une deuxième personne, chacun chez soi, chacun sur son abonnement. Elle s’appelait encore MovieShare ; elle est devenue Sofabuds le 10 décembre. Le principe tient en une phrase : jusqu’à six personnes regardent la même vidéo au même moment, avec les webcams et la discussion à côté du film.",
          "Le film saccadait. Pas tout le temps, et c’est ce qui m’a mis sur la piste. Le ticket garde ma phrase du soir : <em>“it stutters when it is syncing”</em>. L’extension abîmait la lecture au moment précis où elle faisait son travail.",
          "Deux corrections étaient déjà passées dessus sans le guérir. Le ticket a été ouvert à 17 h 02, heure universelle."
        ],
        img: ""
      },
      {
        title: "Douze centièmes de seconde",
        paragraphs: [
          "Deux lecteurs vidéo ne tournent jamais exactement à la même vitesse. L’un prend un peu d’avance, l’autre charge une seconde de trop. Mon moteur comparait les positions et, dès 0,12 seconde d’écart, accélérait ou ralentissait légèrement le lecteur en retard ou en avance, jusqu’à 10 %. Sur le papier, c’est la correction douce, celle qu’on ne remarque pas.",
          "En pratique, un changement de vitesse s’entend et se voit : le son est rééchantillonné, des images sautent, et certains lecteurs rechargent leur tampon. Avec un seuil aussi bas, cela arrivait plusieurs fois par minute.",
          "Il y avait pire. Quand un participant chargeait pendant plus d’une seconde, la personne qui avait ouvert le salon mettait tout le monde en pause sans l’avoir demandé, puis relançait. Cinq personnes attendaient la connexion de la sixième, et personne n’avait touché à rien."
        ],
        img: ""
      },
      {
        title: "La règle",
        paragraphs: [
          "Ma réponse dans le ticket manque de diplomatie : <em>“the sync logic is simply not good ! it should not pause or anything if it's not the person itself who pushes the pause button !”</em> Elle a servi de cahier des charges.",
          "Une vidéo ne se met en pause que si un participant appuie sur pause. Si quelqu’un prend du retard, on ne touche qu’à son lecteur. Quelques centaines de millisecondes d’écart entre deux salons sont acceptées, parce que personne ne les perçoit, alors que tout le monde perçoit la correction.",
          "Claude Code a dressé la liste de tous les chemins du code capables d’agir sur un lecteur sans geste humain. L’attente collective a été supprimée. Le délai de cinq secondes au bout duquel une action restée sans réponse était oubliée aussi : il annulait la pause ou la lecture que vous veniez de demander. L’ajustement de vitesse est éteint. Il reste un saut unique, au-delà d’une seconde d’écart, et un réglage plus fin dans les trois secondes qui suivent une action, quand l’image bouge de toute façon."
        ],
        img: ""
      },
      {
        title: "Dix minutes, trois lecteurs, aucun film",
        paragraphs: [
          "On ne règle pas ce genre de chose en regardant des films. Une simulation fait tourner trois clients sur un réseau qui ajoute de 20 à 250 millisecondes, avec une horloge qui avance de trois millisecondes par seconde chez l’un d’eux, et compte les interventions sur dix minutes.",
          "Avant, le lecteur à l’horloge pressée subissait entre 36 et 40 changements de vitesse. Après, zéro, et un seul saut. Dans la variante où une participante charge 2,5 secondes toutes les 20 secondes, elle est rattrapée trente fois, une fois par arrêt, et les deux autres ne sentent rien. Ces chiffres sont devenus des tests : si une version future se remet à jouer avec la vitesse, elle ne passe pas.",
          "La correction a été fusionnée à 18 h 30, une heure et demie après l’ouverture du ticket."
        ],
        img: "corrections"
      },
      {
        title: "Quand le lecteur n’obéit pas",
        paragraphs: [
          "Ne plus corriger laisse un autre problème entier. Un site peut remplacer son lecteur en cours de route, refuser une lecture, ou ignorer un saut. L’un regarde, l’autre a une image fixe, et l’extension croit que tout va bien.",
          "Depuis le 11 décembre, chaque navigateur surveille son propre lecteur et monte une échelle quand il ne suit pas le salon : redonner l’ordre, se replacer au bon endroit, rechercher la vidéo dans la page, redemander l’état du salon. Si rien n’a marché, il arrête et le dit, avec un bouton pour réessayer à la main. Un geste de la personne remet l’échelle à zéro, et la surveillance se tait pendant un vrai chargement.",
          "J’ai tenu à ce dernier barreau. Un programme qui réessaie en silence finit par ressembler à celui que je venais de démonter."
        ],
        img: ""
      },
      {
        title: "Qui voit passer quoi",
        paragraphs: [
          "Les webcams et les micros vont directement d’un navigateur à l’autre. Pour se trouver, deux navigateurs doivent d’abord demander à un serveur sous quelle adresse on les voit, et les exemples du web renvoient tous vers ceux de Google ou de Cloudflare. Chaque participant leur aurait donc signalé son adresse et l’heure de la séance. J’ai mis en ligne mon propre serveur, qui ne sait répondre qu’à cette question.",
          "Il ne relaie pas la vidéo, et cela a un prix. Quand deux réseaux refusent la connexion directe, environ une paire sur dix d’après l’ordre de grandeur que je retiens, ces deux personnes ne se voient pas. La lecture commune et la discussion continuent.",
          "Le flou d’arrière-plan se calcule sur la machine. Il n’y a ni compte, ni pistage, ni publicité."
        ],
        img: ""
      },
      {
        title: "En ligne, avec ses trous",
        paragraphs: [
          "Sofabuds est sur le Chrome Web Store, gratuitement, pour Chrome et les autres navigateurs Chromium sur ordinateur. Entre le premier commit du 21 novembre et aujourd’hui, il y a eu 521 commits et 555 demandes de fusion ; j’ai décidé, essayé et râlé, les agents ont écrit l’essentiel du code.",
          "Je n’ai pas passé en revue tous les services de vidéo avec de vrais comptes, et la fiche du magasin le dit. Un site change son lecteur quand il veut. Si le vôtre se comporte mal, <a href='https://github.com/sashimee-dev/sofabuds-feedback' target='_blank' rel='noopener'>le dépôt des retours</a> est public, et le ticket qui a tout changé tenait en une phrase."
        ],
        img: "sofabuds"
      }
    ]
  },
  blogPost15: {
    title: "« DO NOT SHIP », et ce que j’en ai fait",
    title2:
      "402 commits en quatre jours, un relecteur qui refusait plus qu’il n’acceptait, puis un jeu de pièces construit autrement. Ni l’un ni l’autre n’est lancé.",
    sections: [
      {
        title: "Deux façons de payer un vendeur deux fois",
        paragraphs: [
          "Le 4 novembre à 14 h 28, un agent relecteur a rendu ce verdict sur la tâche des versements aux vendeurs de LetzBuy : <em>« DO NOT SHIP. There are two blockers, and both can pay a vendor twice. »</em> Il ajoutait : <em>« I read the code and did not run the tests or typecheck. »</em> Je cite les agents et mes propres messages tels qu’ils ont été écrits, en anglais et fautes comprises.",
          "Le premier défaut se cachait dans le test. Avant de refaire un virement, le code cherchait chez Stripe s’il n’était pas déjà parti, en filtrant sur un groupe, et le faux Stripe des tests recopiait ce groupe : le test passait quoi qu’il arrive. Le second était un verrou de 300 secondes qui pouvait expirer en cours de route et laisser deux exécutions sur la même ligne. Le correctif est arrivé à 14 h 40, une seconde relecture a dit SHIP à 14 h 42, en précisant cette fois que 21 tests passaient, et la PR n° 282 a été fusionnée à 14 h 47.",
          "LetzBuy est une place de marché luxembourgeoise que Claude Code a construite en quatre jours de novembre, et elle n’est pas lancée. Sa branche <em>main</em> ne porte qu’un commit, l’amorçage du 3 novembre à 1 h 00 ; tout le reste attend sur <em>dev</em> ou sur des branches de travail. Le dépôt est privé, je n’en mets donc pas de lien."
        ],
        img: ""
      },
      {
        title: "Neuf agents et une boucle, la première nuit",
        paragraphs: [
          "Tout part d’un message envoyé le 3 novembre à 0 h 44, qui commence par <em>« make a plan and everything and make agents askUserQuestions for everything »</em> et finit par le nom de la place de marché existante que je voulais concurrencer. Le premier commit tombe à 1 h 00 : un plan, des règles de projet et des définitions d’agents. À 1 h 02, je lance la boucle qui enchaîne les tâches sans moi.",
          "Les agents sont neuf, un par métier : le serveur, la vitrine, les intégrations, le mobile, le déploiement, la traduction, les vérifications, la relecture du code et celle de l’interface. Le traducteur n’a jamais été appelé, ce qui est un drôle de sort pour un site luxembourgeois. Les tâches qui touchent à l’argent passaient d’abord par un agent de plan, puis par un implémenteur sur Opus, le modèle le plus fort.",
          "J’ai compté dans la transcription 324 lancements de sous-agents, ou 325 selon la façon de dédoublonner, dont 283 en arrière-plan. La relecture du code en représente 81, celle de l’interface 60 et l’agent de la vitrine 59. Le dépôt compte 402 commits, toutes branches confondues.",
          "Ils se répartissent très mal : 305 le 3 novembre, 82 le 4, 13 le 5, aucun le 6 et 2 le 7, en date d’auteur et à l’heure de Luxembourg. J’ai mis la boucle en pause le 5 à 7 h 36. La première journée a fait les trois quarts du travail, et c’est aussi celle où le relecteur a le plus refusé."
        ],
        img: ""
      },
      {
        title: "Le relecteur avait le dernier mot, et il disait surtout non",
        paragraphs: [
          "Sa définition tient en peu de lignes. Il tourne sur Opus, il n’a pas le droit de modifier un fichier, et il doit conclure par l’un de deux verdicts : <em>« End with SHIP or DO NOT SHIP. »</em> D’après la transcription, son premier refus tombe dès la première nuit, sur le squelette du projet.",
          "Sur les 81 relectures de code, j’ai relevé le premier verdict de chacune : 57 refus, 23 SHIP et une qui n’a rien conclu. Le 3 novembre, c’est 43 refus contre 19 accords ; le 4, 11 contre 3 ; le 5, 3 contre 1. Mon comptage est grossier, il cherche les mots du verdict dans le message que rend chaque agent, alors tenez-le pour un ordre de grandeur. La transcription principale contient 487 fois « DO NOT SHIP », mais ce chiffre-là mêle les citations et les redites, et je ne m’en sers pas.",
          "Ceux que j’ai relus portaient sur de vraies fautes. L’un d’eux commence par <em>« finding 1 charges customers 100x for courier delivery »</em>. Un autre a trouvé, dès la tâche 0.6, que la fonction qui convertit les prix en centimes rendait des montants faux, avant qu’un seul paiement existe.",
          "Il faut aussi lire ce qu’un verdict ne garantit pas. Le relecteur des versements disait lui-même ne pas avoir lancé les tests, et la seconde relecture, qui les a lancés, n’a pas lancé la suite d’intégration. Un SHIP voulait dire « j’ai lu et je n’ai rien trouvé de bloquant », sans plus.",
          "Un incident m’a davantage inquiété, parce qu’aucun relecteur ne le voyait passer. Le 3 novembre à 19 h 09, l’agent principal m’explique que les worktrees n’ont pas de fichier <em>.env</em>, et qu’une migration de base lancée depuis l’un d’eux visait le port 5432, où tourne la base d’un autre projet. Elle a échoué avant de se connecter, et rien n’a été écrit, selon lui. Je n’ai pas vérifié cette affirmation au-delà de la transcription."
        ],
        img: ""
      },
      {
        title: "Une refonte demandée en une phrase",
        paragraphs: [
          "Le 5 novembre à 10 h 05, la boucle à l’arrêt, j’écris ceci : <em>« Reviens thé design of thé site i want it not to be seen as made by ai but by the best of thé designers »</em>. La suite demande de regarder les derniers lauréats d’Awwwards dans la catégorie et de s’en inspirer. À 10 h 18, j’ajoute que je veux des images pour les arguments de vente.",
          "La spécification est prête à 10 h 24, avec cinq lauréats d’Awwwards pour références. Le système de design est fusionné à 10 h 50 : c’est la PR n° 310, qui s’annonce comme <em>« PR 1 of 3 »</em>. Les rayons d’angle passent de 1rem à 2px, les polices deviennent Newsreader et Archivo, les ombres et les cartes à bordure disparaissent. Le rouge du drapeau, #c91a23, est réservé à l’ajout au panier, à la commande, au paiement, aux prix soldés et au logo.",
          "Il y a eu quatre PR de refonte au lieu de trois, plus un correctif. Les déploiements de <em>dev</em> échouaient depuis la fusion du grand livre des versements marchands (n° 294, le 4 à 18 h 20), cinq fusions d’affilée, sur une erreur de type que la CI ne voyait pas ; le correctif passe à 11 h 12 (n° 311). Suivent les pages de commerce (n° 314), l’accueil (n° 315) et l’espace marchand (n° 317), fusionné vers 11 h 48. Entre ma phrase et la dernière fusion, il s’est écoulé un peu moins d’une heure trois quarts.",
          "D’après la transcription, le relecteur a refusé trois de ces quatre PR au premier passage. Il a trouvé des textes publicitaires faux : un <em>« Keeps a shop here »</em> accolé à des vendeurs qui ne vendent qu’en ligne, et une livraison promise dans tout le pays. Il a aussi écarté une photo d’Unsplash contraire aux règles du projet, avec une étiquette de vin lisible sur une nappe à carreaux rouges. Je ne suis pas sûr que j’aurais vu ces trois-là en relisant moi-même."
        ],
        img: ""
      },
      {
        title: "Ce que je n’ai pas regardé",
        paragraphs: [
          "La refonte était en ligne sur la préproduction à 11 h 57, et je n’en ai regardé que la vitrine. L’espace marchand n’a pas été revu après la refonte. Les pages de confirmation de commande, de choix de livraison et de paiement ne sont couvertes que par des tests ; personne ne les a ouvertes dans un navigateur.",
          "Le seul chiffre de performance dont je dispose est un 99, 100, 100, 100 sur l’accueil en mobile, médiane de trois passages Lighthouse, mesuré le 4 novembre par la PR n° 280. Il date d’avant la refonte, quand le site avait encore ses anciennes polices, et rien n’a été remesuré depuis. Je ne le donne donc pas pour le score de ce qui est en ligne.",
          "Le 6 novembre à 22 h 29, j’écris : <em>« how to login as admin on the live site ? credentials don’t work man »</em>. Quatre minutes plus tard : <em>« there is no mailserver how do i enrol a vendor ? »</em>. Le lendemain à 11 h 25, la PR n° 319 ouvre une boîte de courrier de développement protégée par un mot de passe, et c’est le dernier commit de LetzBuy. Il en reste 90 PR fusionnées, 217 tickets ouverts sur 229, et un plan de 95 tâches dont 74 sont cochées."
        ],
        img: ""
      },
      {
        title: "CoinPosh, le même matin",
        paragraphs: [
          "Le premier commit de CoinPosh date du 7 novembre à 10 h 38, trois quarts d’heure avant le dernier de LetzBuy. C’est un jeu de pièces à pousser : on lâche des pièces sur une table, et un poussoir les fait tomber par le bord. Il n’est pas lancé non plus, même si chaque fusion sur <em>main</em> en publie une version.",
          "Le travail s’y fait par vagues. Chaque tâche reçoit son propre worktree, sur une branche à son nom, avec la liste des chemins qu’elle a le droit de toucher. Le relecteur est resté, mais il n’accorde plus qu’un tour de correction (deux au départ, un depuis le 7 au soir) : au-delà, la tâche est marquée bloquée et repasse dans une vague suivante, au lieu de tourner en rond. Seule l’étape d’intégration écrit le fichier d’état (l’architecte en chef aussi, en dernier recours), et les étapes qui me reviennent sont signalées sans jamais être tentées à ma place.",
          "Une règle répond directement à ma soirée du 6 novembre : le mode démo doit toujours marcher, pour que je puisse jouer sans compte ni serveur. Une autre tient à la nature du jeu. C’est le serveur qui détient la valeur des pièces, et la simulation physique est déterministe, avec des tests sur son empreinte, pour qu’une partie rejouée retombe exactement de la même façon.",
          "Le 8 novembre à 17 h 26, le journal compte douze vagues, 46 tâches fusionnées et 16 refus ; la troisième vague en a essuyé cinq, la douzième aucun. Une fusion a été annulée après coup, quand une vérification sans cache a échoué, et deux tâches restent bloquées par la relecture, sur des branches jamais fusionnées. Le dépôt compte 269 commits et 50 PR fusionnées. Ces refus ne se comparent pas à ceux de LetzBuy : là-bas je comptais le verdict de chaque relecture, ici le journal compte chaque tâche refusée une fois par vague, quel que soit le nombre de relectures."
        ],
        img: ""
      },
      {
        title: "« This is the one that makes the game playable »",
        paragraphs: [
          "Le 8 novembre à 9 h 21, une vérification complète meurt avec le code 137 : le noyau l’a tuée faute de mémoire. Neuf serveurs Vite tournaient encore, selon l’agent, lancés par des agents pour des tests de jeu environ vingt et une heures plus tôt, et occupaient à peu près 3,2 Go sur 15. À 9 h 25, le workflow demande à chaque agent d’arrêter les serveurs qu’il démarre. L’agent a reconnu lui-même que ce n’était qu’une consigne dans un prompt, alors j’ai ajouté la règle à mes instructions globales. Une tâche horaire supprime aussi les worktrees inactifs : dans la matinée, d'après la transcription, 156 avaient été retirés, dont 112 de CoinPosh.",
          "Pendant ce temps, je jouais, ou j’essayais. À 11 h 02 : <em>« there are no coinds to drop and none on the table ? when will it at minimum be playable ?! »</em> À 11 h 09, je demande que le ciel prenne au plus cinq pour cent de l’écran. À 12 h 52 : <em>« still can’t drop a coin on ma pc »</em>. À 14 h 39, je constate qu’après deux heures loin de l’ordinateur j’ai 1 600 pièces, et à 14 h 41 je demande si le serveur fonctionne seulement.",
          "À 16 h 48, l’agent m’annonce une fois de plus la tâche qui rendra le jeu jouable, et je lui renvoie sa phrase : <em>« This is the one that makes the game playable. is something i heard so … often »</em>. P-174 est fusionnée à 17 h 22, après deux autres tâches de la même vague : chaque pièce qui quitte la table compte désormais comme une chute ou une fusion, et le serveur de démo verse au joueur son tas de départ. Elle arrive sur <em>main</em> à 17 h 26 (n° 62).",
          "J’écris ces lignes juste après, et je n’ai pas encore lâché une pièce sur cette version. Le registre des finitions compte 221 entrées, dont 182 attendent leur tour."
        ],
        img: ""
      }
    ]
  },
  blogPost14: {
    title: "Vingt et un agents, puis six",
    title2:
      "1 644 commits en trois semaines, un orchestrateur qui n’écrit pas de code, et une branche de production qui n’a toujours qu’un commit : celui du premier soir.",
    sections: [
      {
        title: "Un seul commit sur main",
        paragraphs: [
          "Le dépôt d’Aquarium compte 1 644 commits, et sa branche <em>main</em> en a un seul : « chore: bootstrap pnpm monorepo skeleton », le 12 octobre à 22 h 39. Tout le reste attend sur <em>dev</em>, qui en porte 777, ou sur les branches des 776 <em>pull requests</em> fusionnées, puisque chaque fusion regroupe en un seul les commits d’une branche. Aquarium n’est donc pas en production. Le 8 novembre, l’adresse qui lui est réservée répond par une erreur 502, et ce qui tourne est une préproduction que je ne mets pas en lien.",
          "Aquarium est un aquarium en 3D dans le navigateur : des bacs d’eau douce et de récif, des poissons qui nagent comme des poissons, et qui meurent si on les néglige. C’est un monorepo pnpm en TypeScript, avec three.js et son moteur WebGPU pour le rendu (WebGL2 en repli), React pour l’interface, Fastify et Postgres derrière. Au dernier commit de <em>dev</em>, le 3 novembre, cela fait 242 290 lignes de TypeScript, tests compris, en 1 019 fichiers, dont 487 de tests.",
          "Les commits vont du 12 octobre au 3 novembre. Ça fait trois semaines au calendrier, mais onze jours de travail seulement : rien les 17 et 18 octobre, deux commits le 20, puis plus rien du 24 octobre au 2 novembre. Le jour le plus chargé, le 15 octobre, en a vu passer 386. J’écris pour ceux qui font tourner des agents de code sur leur propre machine et qui se demandent combien en lancer à la fois. Le 19 octobre, ma réponse a changé trois fois."
        ],
        img: ""
      },
      {
        title: "L’orchestrateur n’écrit pas de code",
        paragraphs: [
          "La règle est là dès le premier commit, dans le fichier de consignes du dépôt, <em>CLAUDE.md</em> : la session principale est l’orchestrateur, elle n’écrit pas elle-même le code des fonctionnalités et le confie aux agents de <em>.claude/agents/</em>. Ils sont onze, chacun avec son domaine (le rendu, le comportement des poissons, le serveur, la chaîne des modèles 3D, les tests…), dont un relecteur, <em>code-reviewer</em>, sans l’accord duquel rien ne fusionne. Chaque agent travaille dans sa propre copie du dépôt, un <em>worktree</em> de git, et ouvre une <em>pull request</em> vers <em>dev</em>. L’orchestrateur la fusionne quand les vérifications sont vertes et que la relecture dit oui.",
          "Ce que j’ai demandé, moi, tient dans une commande, <em>/loop</em>, suivie la première fois d’une phrase qui commence par <em>« Continue building the aquarium: follow the “Orchestration loop” in CLAUDE.md exactly »</em>. Le reste, ce sont des retours de joueur et des réponses aux questions de l’orchestrateur. Dans les transcriptions de ces trois semaines, que je suis seul à avoir, je compte un peu moins de cent messages tapés par moi, dont dix-huit pour demander si la page de suivi était à jour, sous diverses orthographes (le 15 octobre, je l’ai demandé à 6 h 23, à 6 h 48 et à 8 h 14).",
          "La règle a tenu, avec deux réserves. Le seul commit de <em>main</em>, le squelette du projet, est arrivé une minute après le lancement de la boucle, avec 38 fichiers et 2 604 lignes ; la consigne autorisait l’orchestrateur à le poser lui-même, et je pense qu’il avait été préparé par la session de planification du même soir, mais je ne l’ai pas vérifié. Ensuite, il ne code pas, mais il fusionne, et une fusion peut casser. Le 19 octobre à 19 h 34, dans la liste de ce qui ralentissait le projet, il a placé en quatrième position <em>« My own slip »</em> : sa fusion du n° 741, qui avait fait échouer un fragment des tests de bout en bout sur <em>dev</em>.",
          "Les commits disent à peu près qui a écrit quoi. Sur les 1 644, 1 391 portent la mention de co-auteur d’un modèle Claude : 801 citent Opus, 626 Sonnet, et 36 les deux. Les 253 autres n’en portent aucune : 190 sont des commits de fusion, 52 des fusions faites sur GitHub dont le message n’a pas repris la mention, et 11 des commits ordinaires (des captures d’écran, des « wip »). Je ne me souviens d’aucun commit fait à la main, et git ne peut ni le confirmer ni le démentir, puisque les 1 644 sont signés de mon nom."
        ],
        img: ""
      },
      {
        title: "Quatorze minutes sans plafond",
        paragraphs: [
          "Jusqu’au 19 octobre, les consignes fixaient six agents à la fois par défaut, relecteurs compris, et davantage quand les tâches étaient indépendantes, ce que j’avais autorisé le 14. Ce matin-là, à 9 h 28, dans une session ouverte pour faire le point, j’ai écrit : <em>« remove the maximum agents limit »</em>. Je n’ai pas donné de raison, et je n’en retrouve aucune dans la transcription. La <em>pull request</em> qui retire le plafond des consignes, n° 689, est fusionnée à 9 h 39.",
          "Entre-temps, une nouvelle session avait repris la boucle, à 9 h 30. Elle a trouvé une machine où plus aucun agent ne tournait, et treize worktrees où les agents de la session précédente avaient laissé du travail non poussé. À 9 h 36, elle annonce : <em>« The loop is running again with 21 background agents »</em>. Ce chiffre de vingt et un est le sien, je ne l’ai pas recompté.",
          "À 9 h 42, j’ai écrit <em>« pl limit the agents to 6 again this is a bit too much »</em>. Quelques secondes plus tard, l’orchestrateur a relevé l’état de la machine, et sa sortie est restée dans la transcription : une charge moyenne de 110,07 sur la dernière minute (67,23 sur cinq minutes, 30,61 sur quinze), 30 Go de mémoire utilisés sur 31, et 1 Go disponible. Une charge de 110, c’est en gros cent dix processus qui tournent ou attendent un processeur ou le disque.",
          "Je ne sais plus ce qui m’a fait écrire ce message, si la machine ramait ou si c’était seulement le chiffre de vingt et un. Le relevé est venu après ma demande, pas avant. À 9 h 45, la charge était retombée à 22,85, avec 13 Go disponibles, et la règle des six agents est revenue dans les consignes à 9 h 49 (n° 693), cette fois sans exception. De mon premier message au second, le plafond aura été levé pendant quatorze minutes.",
          "L’orchestrateur s’est laissé une note dans la mémoire du projet, avec la cause telle qu’il la comprend : chaque agent fait tourner pnpm, vitest, Playwright et Postgres dans son propre worktree, et une vingtaine à la fois affament une machine qui sert aussi à d’autres projets. Je n’ai pas mesuré la part de chacun."
        ],
        img: ""
      },
      {
        title: "Ce que les agents se partagent",
        paragraphs: [
          "La mémoire vive n’était pas la seule chose qu’ils se partageaient. Le 13 octobre vers 3 h 20, le disque avait déjà atteint 100 %, et l’orchestrateur en a noté la cause dans son fichier de reprise, hors du dépôt : soixante volumes Postgres anonymes, créés le jour même par les tests des agents et jamais supprimés. Il les a effacés, ce qui a rendu 5,6 Go, et il a demandé aux agents de lancer leurs bases jetables avec <em>docker run --rm</em>, données en mémoire. Le 19 au soir, le disque était de nouveau plein, cette fois avec 107 worktrees qui pesaient 9,7 Go à eux seuls, d’après le résumé de la session.",
          "Le même 19 octobre, un relecteur a lancé un <em>rm -rf</em> sur les fichiers <em>.md</em> et <em>.log</em> à la racine du dossier de brouillon que partagent les agents d’une session, et il a effacé les journaux des autres, avec leurs brouillons de relecture et de <em>pull request</em>. Un autre agent a lancé, le même jour, un <em>pkill -f</em> sur les tests Playwright, qui pouvait arrêter ceux de ses voisins. À 17 h 16, j’ai demandé, avec moins de tact que d’habitude : <em>« Why in the world would that dumbass do this ? »</em>",
          "Pour être juste envers lui, rien dans les définitions des agents ne disait que ce dossier était commun, et le ticket n° 750, ouvert à 17 h 19, le constate. La correction, n° 751, fusionnée à 18 h 13, ajoute aux onze définitions une section <em>« Shared machine »</em> : chaque agent garde ses fichiers temporaires dans son propre sous-dossier, n’efface que les chemins exacts qu’il a créés, et n’arrête que les processus qu’il a lancés, par leur numéro, jamais par motif. Les consignes communes à tous mes projets en contiennent aujourd’hui de très proches."
        ],
        img: ""
      },
      {
        title: "Huit agents, et Playwright une fois à la fin",
        paragraphs: [
          "Le soir du 19, à 19 h 34, l’orchestrateur m’a expliqué pourquoi tout allait lentement, en commençant par la cause la plus lourde : les tests de bout en bout tournent sous Playwright sur les machines gratuites de GitHub, qui n’ont pas de carte graphique et rendent chaque scène en logiciel. Il comptait 30 à 50 minutes par passe, et une seule passe verte sur les huit dernières de <em>dev</em>.",
          "Il proposait quatre remèdes, et j’ai répondu à 19 h 36 : <em>« Do 1, 3 and 4 »</em>. Le premier mettait en quarantaine un test de photo qui bloquait cinq <em>pull requests</em> approuvées, le troisième regroupait les tests de bout en bout par lots, et le quatrième remontait le plafond à huit agents, à condition qu’ils laissent Playwright à la CI. Le deuxième, des machines de CI plus rapides, avait un coût. Huit, c’est ce que disent encore les consignes aujourd’hui.",
          "À 21 h 23, je suis allé plus loin : tout développer d’abord, et Playwright une seule fois à la fin, <em>« since playwright is what takes the most time »</em>. La <em>pull request</em> n° 794, fusionnée à 22 h 24, ne lance plus ces tests que sur demande. Sur chaque <em>pull request</em>, il restait le contrôle des types, le lint, les tests unitaires et la construction de l’image Docker.",
          "Le 22 octobre à 6 h 57, j’ai ouvert la préproduction et écrit : <em>« the site looks broken, no loading screen and no menu »</em>. Une boîte de dialogue, <em>TrimDialog</em>, levait une erreur au chargement quand aucune partie n’était encore chargée, et l’erreur démontait toute l’interface. Les vérifications étaient vertes, parce qu’aucune n’ouvrait la page. Le ticket est ouvert à 6 h 59 (n° 1002), le correctif fusionné à 7 h 11 (n° 1003), et à 7 h 41 un test de fumée entre dans la CI (n° 1015) : un Chromium sans écran charge l’application sans compte, puis avec un compte jetable, et échoue à la première erreur dans la console. Le ticket qui l’avait demandé (n° 1005) visait une trentaine de secondes après la construction, et deux minutes au plus ; le 3 novembre, cette étape a pris 1 minute et 48 secondes. Je ne sais pas si les tests de bout en bout auraient attrapé ce plantage, puisqu’ils ne tournaient plus.",
          "Ces tests à la demande ont été lancés douze fois. Les onze premières passes ont échoué, dont neuf d’affilée le 23 octobre, sur la même branche, et la douzième, le 3 novembre de 5 h 22 à 5 h 47, a vu ses 29 fragments passer au vert."
        ],
        img: ""
      },
      {
        title: "Des poissons qui faisaient une crise cardiaque",
        paragraphs: [
          "Le 16 octobre à 1 h 31, j’ai demandé de construire les extras du plan et, dans la même phrase, d’arrêter les poissons qui montaient et descendaient en nageant : <em>« they look like they have a heartattack man »</em>. L’orchestrateur a ouvert le ticket une minute plus tard (n° 604), en reprenant ma comparaison dans son titre : « looks like a heart attack ». Il exigeait une mesure avant toute correction, un test de non-régression, et une séquence d’images avant et après.",
          "L’agent du comportement des poissons a ouvert sa <em>pull request</em>, n° 670, à 2 h 23, fusionnée à 2 h 56. Il a commencé par mesurer, sur quatre graines de simulation et trente secondes de nage : les néons hochaient de 6,2 % de leur longueur en moyenne quadratique, avec des pointes à 44 %, à peu près une fois par seconde, au rythme de leurs coups de queue. Il a trouvé trois causes, toutes dans la simulation : l’assiette, c’est-à-dire l’inclinaison du poisson vers le haut ou le bas, suivait le réglage des virages, si bien que chaque coup de queue la jetait sur sa cible. Cette cible venait d’un <em>atan2</em> qui basculait à ±30° dès que la part horizontale du mouvement voulu s’annulait, contre une vitre par exemple. Et dans un banc, les voisins se repoussaient autant à la verticale qu’à l’horizontale.",
          "La correction donne à l’assiette son propre régulateur, limité à 60° par seconde, et aplatit l’espace personnel des poissons à la verticale, en s’appuyant sur une étude de 2025 sur l’empilement des bancs. Les néons passent de 6,23 à 2,86 % de leur longueur, les poissons-clowns de 2,49 à 1,03 %, et la vitesse d’assiette maximale des néons tombe de 101 à 45° par seconde. Le test ajouté échoue sur <em>dev</em> sans la correction et passe avec. Il manque la séquence d’images que le ticket demandait : le Chromium sans écran de la machine n’avait pas WebGPU, et la charge était à 33. L’agent l’écrit lui-même, comme il écrit pourquoi il a renoncé à retoucher l’alignement des bancs, qui les faisait éclater en petits groupes.",
          "Je n’ai pas de trace d’avoir regardé les néons après coup, ni d’avoir dit que c’était réglé. Le journal des modifications de la deuxième version candidate a été fusionné le 3 novembre à 6 h 21 (n° 1635), et à 6 h 58 la boucle s’est arrêtée d’elle-même, comme le veut la consigne, pour attendre mon feu vert sur la fusion de <em>dev</em> dans <em>main</em>. Je ne l’ai pas encore donné. S’il ne fallait garder qu’une <em>pull request</em> d’agent de ces trois semaines, ce serait la n° 670 : son tableau avant et après, et le paragraphe où elle écarte sa propre première idée. Merci de m’avoir lu jusque-là."
        ],
        img: ""
      }
    ]
  },
  blogPost13: {
    title: "Deux jours sur un globe, puis un revert",
    title2:
      "Cent trente-deux commits pour faire tourner une Terre en three.js, une démo qui a plu, puis un seul commit qui défait tout sans réécrire l’historique.",
    sections: [
      {
        title: "Une branche que vous ne verrez pas",
        paragraphs: [
          "Cet article n’a ni lien ni capture. Le site dont il parle appartient à une photographe, et je ne la nomme pas, exprès. Sa pile est banale : Astro pour un site statique, Directus auto-hébergé pour qu’elle tienne elle-même ses contenus, et des conteneurs Docker autour. Entre le 1<sup>er</sup> septembre et le 9 octobre 2026, le dépôt a reçu 252 commits et 42 pull requests, dont 40 fusionnées.",
          "Parmi ces 252 commits, 133 sont ceux du globe, et ils vivent aujourd’hui sur la branche <em>feat/globe</em>. Ils racontent un globe terrestre en three.js, construit en vingt heures par des agents, montré, apprécié, puis retiré du site en un seul commit, sans qu’une ligne disparaisse de l’historique. J’écris pour ceux qui laissent un agent partir loin sur une envie et qui voudront peut-être revenir : ce qu’on garde d’un travail qu’on annule, et ce que valaient les règles écrites avant."
        ],
        img: ""
      },
      {
        title: "Vingt heures d’horloge",
        paragraphs: [
          "Le 6 octobre à 21 h 57, un premier commit pose le plan que j’avais demandé : un globe à la place de la page d’accueil, découpé en vagues, de W0 à W6 au départ. La première commence moins de trois minutes plus tard. Les agents travaillent chacun dans sa propre copie du dépôt, et leurs branches reviennent par paquets ; à 22 h 26, cinq fusions de la vague W2 tombent dans la même minute. À 22 h 40, un commit supprime la page d’accueil en place depuis le 18 septembre, routes comprises, pour faire place au globe.",
          "Le lendemain, la vague W8 démarre à 6 h 37 sous un titre modeste, « a nicer globe » (un globe plus joli). La W9, planifiée à 7 h 46, ajoute à 8 h 16 une Terre photoréaliste en relief, dont les textures sont tirées d’images de la NASA au moment du build. Huit thèmes de plus arrivent à 9 h 23, et un commit de l’après-midi en compte douze, la Terre par défaut. Le dernier commit du cycle date du 7 octobre à 17 h 48 : 132 commits sur deux jours de calendrier, et moins de vingt heures entre le premier et le dernier.",
          "Le travail était soigné, et il faut le dire avant la suite. Le dossier du globe compte 26 fichiers et 5 897 lignes, dont neuf fichiers de tests. Ce que je demandais par message arrivait vite : le zoom à la molette, demandé à 8 h 33, est fusionné à 8 h 38, et l’inclinaison qui s’arrête avant les pôles, demandée à 9 h 03, l’est à 9 h 13. Chaque vague se referme par un commit qui note ce qui reste.",
          "Le 8 octobre à 11 h 25, j’ai écrit à l’agent que la démo avait plu, et je lui ai demandé un plan pour aller plus loin. Il l’a commité à 11 h 35, sur <em>feat/globe</em>. La démo tournait sur l’environnement de préversion, et le globe n’a jamais atteint <em>main</em>, la branche qui part en production."
        ],
        img: ""
      },
      {
        title: "La règle a changé la première",
        paragraphs: [
          "Le dépôt avait une règle contre exactement ce globe. Un premier mode en WebGL avait été retiré le 23 septembre, et le fichier de consignes du dépôt, <em>CLAUDE.md</em>, disait depuis « no WebGL at all », pas de WebGL du tout. Il demandait de ne pas réintroduire de second mode pour gagner de la place : ce qui ne tient pas dans le budget n’est pas prêt. Le script de budget, lui, avait refusé jusqu’au 25 septembre le moindre octet de three.js sur les pages ordinaires. Ce garde-là est parti avec le mode WebGL, et il ne restait qu’un plafond de 80 Ko de JavaScript compressé par page, quand la plus lourde en pesait 3,9 le 25 septembre.",
          "Le premier commit de travail du cycle, W0, à 22 h 00, ne touche à aucune fonctionnalité. Il réécrit la règle pour qu’elle admette le globe que je venais de demander : WebGL permis sur la page d’accueil et nulle part ailleurs, three.js chargé à la demande, et le plafond passé de 80 à 250 Ko. Son message dit que la loi bouge d’abord, et par écrit. C’est la conduite que je demanderais à un collègue : le dire d’emblée plutôt que contourner en silence.",
          "Elle montre aussi ce que valait la règle face à ma propre demande. Un fichier de consignes est un texte que l’agent modifie dès qu’on lui demande ce qu’il interdit, et le seuil du budget tient en une ligne, <em>const INDEX_BUDGET = 80 * KB</em>, que le même commit change. Le script n’avait plus rien à refuser, puisque la mesure et la limite avaient bougé ensemble. Que vaut une règle qu’on réécrit dans le commit qui s’apprête à la franchir ? Elle vaut un message de commit lisible, et c’est déjà quelque chose, mais elle n’arrête rien.",
          "D’autres règles du même fichier n’ont pas bougé pendant ces vingt heures. Quatre d’entre elles portent un cadenas et passent avant tout le reste, et toutes protègent la vie privée de la photographe : ses coordonnées et l’accès au CMS. Le 1<sup>er</sup> septembre, un script d’amorçage de Directus avait la charge de vérifier que ces règles tenaient et de sortir en erreur au premier écart. Contre l’instance réelle, il a d’abord échoué sur mon propre compte d’administrateur, ouvert avec une adresse de messagerie grand public hors du domaine attendu. Le commit de 21 h 21 garde le compte, rend la liste des domaines réglable, et fait reposer la vérification sur le nombre exact de comptes. Son message le dit en une ligne : « a second one is a finding whatever it is called », un compte de plus est un constat, quel que soit son nom.",
          "La dernière garde est plus modeste. L’offre gratuite de GitHub ne permet pas de protéger une branche sur un dépôt privé, alors un hook <em>pre-push</em> local refuse depuis le tout premier commit de pousser sur <em>main</em>. Le fichier de consignes le reconnaît : un clone neuf n’est protégé qu’après <em>git config core.hooksPath .githooks</em>, et le hook n’est qu’un rappel, fiable sur cette machine seulement. Je n’ai trouvé aucune trace qu’il ait jamais refusé quoi que ce soit."
        ],
        img: ""
      },
      {
        title: "Deux minutes et quatorze secondes",
        paragraphs: [
          "Le 8 octobre à 18 h 28, sept heures après avoir demandé la suite du globe, j’ai demandé le contraire. Je voulais revenir au site tel qu’il était avant que je lance le globe, plan compris, garder le neuf sur une branche à part, et recevoir une commande de boucle pour mener le site jusqu’à la production. Mon message ne donne aucune raison. Le commit de retour porte l’heure de 18 h 30 et 22 secondes.",
          "C’est un seul commit de retour. Il remet d’un coup l’arbre du dépôt dans l’état exact d’un commit du 25 septembre, et <em>git diff</em> entre les deux ne renvoie rien. Il touche 122 fichiers, ajoute 3 299 lignes et en retire 37 577. Son parent est la dernière fusion du globe, si bien que l’historique de <em>dev</em> garde tout, dans l’ordre, avec le retour posé par-dessus.",
          "La branche à part, c’est moi qui l’ai demandée. La manière vient de l’agent, et il l’a écrite dans son compte rendu de 18 h 34 : un commit de retour plutôt qu’un force-push, pour que l’historique reste intact. Le dépôt interdisait de toute façon de réécrire une branche que quelqu’un d’autre a pu tirer, et <em>dev</em> se déployait d’elle-même sur la préversion. L’agent rapporte avoir vérifié l’arbre restauré avant d’y ajouter quoi que ce soit.",
          "À 18 h 33, une section « Production » s’ajoute au plan de refonte : des étapes numérotées de P1 à P11, chacune taillée pour qu’un agent Opus 5 neuf la tienne dans environ 40 000 jetons de contexte. La boucle a tourné toutes les cinq minutes, trente fois entre 19 h 59 et 23 h 12. Elle a aussi su s’arrêter : l’étape P4, une politique de sécurité du contenu, s’est déclarée bloquée parce qu’elle défaisait un choix délibéré, les styles écrits dans la page, et je l’ai reportée après la mise en ligne. La pull request vers <em>main</em> a été fusionnée à 23 h 54, avec 3,9 Ko de JavaScript pour la page la plus lourde, et les métadonnées de partage ont suivi à 2 h 14."
        ],
        img: ""
      },
      {
        title: "Ce que le revert a laissé passer",
        paragraphs: [
          "Une chose est revenue du globe. Le 7 octobre à 17 h 34, un commit constate que dans un Chrome sans écran, où le WebGL tourne en rendu logiciel (SwiftShader), chaque image bloquait la page de 70 à 100 millisecondes. Lighthouse n’y trouvait aucun instant de calme et ne rendait aucun score de performance. Le correctif traite un rendu logiciel comme une absence de WebGL et laisse la liste des travaux tenir lieu de page. Treize minutes plus tard, un second commit explique pourquoi l’intégration continue n’avait rien vu : <em>lhci</em> calcule sa médiane sur les seules exécutions qui ont produit un score, et la page d’accueil avait passé la barrière sur une exécution sur sept.",
          "Ce second commit est le seul à avoir été porté. L’étape P2 de la boucle l’a ramené le 8 octobre à 20 h 40, et elle a dressé la liste des autres commits du globe qui méritaient de l’être, dont une page d’erreur lisible sur la préversion, qualifiée de candidat le plus solide, et une seconde fonction. Au dernier commit du dépôt, le 9 octobre à 11 h 25, aucun d’eux n’a suivi. Le refus du rendu logiciel est resté sur la branche, faute de WebGL à protéger sur <em>dev</em> (je l’écris ici pour ne pas avoir à le chercher le jour où un globe reviendrait).",
          "Le dossier <em>.lighthouseci</em> de ma copie locale, hors git, garde 110 rapports JSON, dont 21 doublons exacts, soit 89 exécutions : 12 le 18 septembre et 77 le soir du 8 octobre. Toutes donnent 100 en accessibilité et 96 en bonnes pratiques, 76 donnent 100 en performance et les 13 autres 99. Le référencement plafonne à 66 parce que le site était alors fermé aux moteurs de recherche, exprès, et le 96 vient d’une erreur dans la console que je n’ai pas cherchée. Ces mesures sont locales, en profil mobile, contre <em>localhost</em> : elles ne disent rien du site tel qu’il est servi, que je n’ai pas remesuré pour cet article.",
          "Reste la règle. « No WebGL at all » est revenue avec le reste, mot pour mot, et rien n’a été écrit après le retour, ni dans le fichier de consignes ni dans le journal des écarts, pour dire qu’un globe avait existé et pourquoi il était parti. Le prochain agent qui ouvrira ce dépôt lira la règle sans savoir qu’un globe que j’avais demandé l’a fait réécrire moins de trois minutes après le premier commit du plan. Sur <em>feat/globe</em>, le dernier commit est toujours le plan pour aller plus loin, daté du 8 octobre à 11 h 35, et aucune de ses étapes n’a été commencée."
        ],
        img: ""
      }
    ]
  },
  blogPost12: {
    title: "Trente-sept fois amnésique, cent soixante-deux commits",
    title2:
      "Trois messages de ma part, vingt-cinq heures de session. Sa mémoire a été remplacée trente-sept fois par un résumé, et rien de son travail n’est en ligne.",
    sections: [
      {
        title: "Trois messages en vingt-cinq heures",
        paragraphs: [
          "Voici, en entier, ce que j’ai écrit à la session. Le 7 octobre à 8 h 40 : <em>« continue the loop »</em>. Le 8 octobre à 6 h 30 : <em>« Why stop on usage limit ? »</em>. Le même jour à 9 h 40 : <em>« Réessayer »</em>. Entre le premier commit, à 7 h 53 le 7, et le dernier, à 9 h 41 le 8, le dépôt de <a href=\"https://github.com/Sashimee/Pic-Collage-Maker\" target=\"_blank\" rel=\"noopener\">Pic Collage Maker</a> a reçu 162 commits (109 le premier jour, 53 le second) et 63 <em>pull requests</em> fusionnées dans la branche de développement.",
          "Pour être honnête, la consigne ne partait pas de rien. La boucle reprenait une session du matin même, qui avait écrit à 7 h 53 une feuille de route de 61 points en neuf phases, <em>docs/pro-roadmap.md</em>, et les quatre premiers commits sont antérieurs à mon message. Cette session-là, je ne l’ai plus : sa transcription n’est plus sur le disque, et ce que j’en sais, c’est ce qu’elle a laissé dans le dépôt et une ligne du fichier de reprise dont je parle plus bas. Il faut aussi compter le planificateur de <em>/loop</em>, qui a renvoyé deux fois « continue the loop » pendant la nuit. Mes mots sont donc arrivés cinq fois, dont trois tapés par moi.",
          "Ces deux renvois, à 1 h 47 et 2 h 08, sont tombés sur la limite d’usage de la session, levée à 4 h 10 d’après l’avis. Après eux, plus aucun réveil n’était programmé, et il n’y a aucun commit entre 1 h 48 et 6 h 33. Quand j’ai demandé pourquoi, à 6 h 30, l’agent m’a répondu qu’il s’était arrêté parce que l’avis annonçait une marge très courte, et qu’il préférait s’arrêter plutôt que d’être coupé au milieu d’une fusion. L’argument se tient, sauf qu’il ne restait rien pour le réveiller. (Le même matin, à 6 h 29, je venais de relancer une autre boucle, celle de l’article sur les 931 commits : je faisais ma tournée.)",
          "La seconde limite est tombée à 8 h 31, avec une levée annoncée pour 11 h 10, et plus rien n’est venu entre 8 h 20 et 9 h 41. À 9 h 40, j’ai tapé « Réessayer », et c’est passé. Je ne sais pas pourquoi une heure et demie avant l’heure dite, et je ne l’ai pas cherché. La dernière fusion, la musique de fond du diaporama vidéo (n° 187), date de 9 h 41, et le rapport final de 9 h 42."
        ],
        img: ""
      },
      {
        title: "Trente-sept résumés, et un fichier qu’on relisait peu",
        paragraphs: [
          "Les chiffres de cette section viennent de la transcription de la session, que je suis seul à avoir. Quand le contexte d’une session Claude Code se remplit, l’outil remplace la conversation par un résumé que le modèle écrit lui-même, et le travail reprend de là. C’est ce qu’on appelle une compaction. Il y en a eu 37, toutes automatiques : 31 le 7 octobre et 6 le 8, à l’heure de Luxembourg. Chacune s’est déclenchée vers 167 000 jetons (entre 166 567 et 172 253) et a ramené le contexte entre 10 842 et 17 590. Les résumés font de 10 191 à 18 074 caractères, 13 631 en médiane, soit quelques pages pour remplacer plusieurs heures.",
          "J’ai voulu savoir ce qui passait d’un résumé à l’autre. Les 37 citent « continue the loop », et les 37 citent aussi « go ma drilla », qui ne vient pas de cette session-là : c’est la ligne <em>Goal</em> de <em>RESUME.md</em>, une formule à moi tapée dans la session du matin (je ne la défendrai pas). L’objectif a survécu parce qu’il avait été écrit une fois dans un fichier, lu à la première minute, puis recopié de résumé en résumé.",
          "Les règles ont suivi le même chemin, par accumulation. À 16 h 45 le 7, le fichier de reprise note qu’un sous-agent, <em>perf-budget</em>, chargé de mesurer le poids des imports, a modifié du code et qu’on l’a annulé. À partir de là, chaque résumé emporte la consigne de lui dire de ne rien modifier. Ces sous-agents ont été lancés 175 fois sur la session : 46 fois celui des chaînes de traduction, 39 celui qui garde le canevas, 31 celui des tests de bout en bout, 24 l’auditeur d’accessibilité, 22 <em>perf-budget</em>, 11 celui des captures de régression, plus deux lancements génériques.",
          "Le fichier de reprise, lui, s’en sort moins bien. Il a été écrit plus d’une centaine de fois, presque toujours par un <em>sed -i</em> sur la même ligne d’état, et sa toute première lecture, à 8 h 40, ouvre la session. Mais après une compaction, il n’a été rouvert dans les huit actions suivantes que 4 fois sur 37 : le reste du temps, l’agent repartait du résumé. Sa liste <em>Done</em> s’arrête au n° 34, à 19 h 52 le 7, alors qu’il restait quatorze heures de travail, et celle des tickets ouverts s’arrête au n° 105. Ces comptes sont les miens, tirés de la transcription avec une méthode grossière : je les donne comme des ordres de grandeur.",
          "À 9 h 41, l’agent l’a dit lui-même : ses lignes <em>Next</em> et <em>State</em> étaient périmées. Il est allé relire les <em>pull requests</em>, je cite, <em>« so the report is based on actual PR data rather than my notes »</em>. Le rapport s’est donc appuyé sur l’historique de git et la liste des fusions sur GitHub, que personne n’avait à tenir à jour."
        ],
        img: ""
      },
      {
        title: "La mise en page magique n’est branchée nulle part",
        paragraphs: [
          "Parmi les 63 fusions, un titre m’a fait envie : <em>« magic layout engine packs photos by aspect and faces »</em>, commit eff498c, n° 122, à 17 h 50 le 7. Le fichier qu’il ajoute, <em>src/lib/magicLayout.ts</em>, range les photos en rangées ou en colonnes justifiées d’après leur rapport largeur sur hauteur, et rien d’autre : il ne contient pas une ligne sur les visages. Il n’est importé nulle part, sauf par son test. La <em>pull request</em> le dit (« not imported anywhere yet »), et le ticket n° 121, qui doit le brancher sur le panneau de mise en page, est toujours ouvert. La partie « faces » du titre est une fonction <em>facePan()</em> ajoutée à côté, dans le module de détection.",
          "Ce qui est branché, c’est le remplissage intelligent (n° 123, b38a633, 18 h 07). Il attribue chaque photo à une case en minimisant la perte au recadrage plus trois fois la part de visage coupée, avec une recherche exacte jusqu’à douze cases et une méthode gloutonne au-delà. C’est soigné.",
          "Les visages, en revanche, viennent de la vieille heuristique, <em>faceRegionsIn</em> : elle échantillonne les pixels couleur peau dans une bande qui va de 10 à 70 % de la hauteur et de 20 à 80 % de la largeur, en prend le centre de gravité et y pose une boîte large de 0,35 fois le petit côté de l’image, et d’un quart plus haute que large. Une seule, au plus, par photo, et la <em>pull request</em> le reconnaît. Sur une photo de groupe, le remplissage protège donc un rectangle posé au milieu de la peau visible, qui peut tomber entre deux personnes.",
          "Les 31 modèles en quatre catégories (n° 118, 17 h 17) existent bien, je les ai comptés dans le code. Je le précise parce que la réécriture de « Pic Collage Maker, tout dans l’onglet » avait déjà dû retirer de sa liste un outil de retouche, <em>healTool.ts</em>, que rien n’importait. La détection de visages, elle, est la même sur la branche de développement qu’en ligne : elle a seulement été découpée en deux fonctions pour pouvoir être testée."
        ],
        img: ""
      },
      {
        title: "La fuite de GPS était ailleurs",
        paragraphs: [
          "Le n° 173 (9f27969, 7 h 34 le 8) retire par défaut les coordonnées GPS des JPEG exportés. Sa propre description reconnaît que les exports partaient déjà sans métadonnées EXIF, parce que le canevas réencode l’image, et que le code qui réinjecte les EXIF ne lisait jamais les photos importées : ce sont des <em>blob:</em>, et il ne lit que les <em>data:image/jpeg</em>. La garantie existait, la <em>pull request</em> l’écrit noir sur blanc et lui ajoute un test, ce qui a sa valeur.",
          "La vraie fuite est dans le ticket n° 171, ouvert vingt-cinq minutes plus tôt, à 7 h 09, et toujours ouvert : les fichiers de projet <em>.piccollage</em>. Depuis a928599 (n° 141, 21 h 54 le 7), qui corrige le ticket n° 137, ces fichiers emportent les octets d’origine des photos, et donc leurs EXIF avec la position. En réparant une perte, la boucle a ouvert une fuite, et c’est elle qui l’a signalée.",
          "La version publiée ne fuit pas, pour une raison peu glorieuse : ses fichiers <em>.piccollage</em> n’embarquent aucune photo, comme le dit l’article de septembre. Le jour où la branche de développement partira en production, la correction et la fuite partiront ensemble, sauf si le n° 171 est réglé avant."
        ],
        img: ""
      },
      {
        title: "Rien de tout ça n’est en ligne",
        paragraphs: [
          "Le 8 novembre vers 16 h 14, <a href=\"https://sashimee.github.io/Pic-Collage-Maker/\" target=\"_blank\" rel=\"noopener\">l’application publiée</a> sert un <em>version.json</em> qui répond <em>{\"build\":\"9ba5bec8\"}</em>, modifié le 12 septembre à 0 h 40. Le déploiement ne part que d’un <em>push</em> sur <em>main</em> ou d’un lancement manuel, et la seule <em>pull request</em> jamais ouverte vers <em>main</em> est la n° 7, fusionnée ce même 12 septembre à 0 h 35. La branche de développement a 64 commits d’avance, et l’écart fait 380 fichiers, +29 407 et −6 715 lignes (le fichier de verrouillage et des PNG compris). Aucun des 162 commits n’est publié.",
          "Le gestionnaire de tickets en garde une trace étrange. Le dépôt compte 119 tickets, dont 118 ouverts, et 107 de ceux-là ont été ouverts le 7 octobre. Les <em>pull requests</em> disent bien <em>Closes #…</em>, mais GitHub ne ferme un ticket que sur une fusion dans la branche par défaut. L’agent le savait, il l’a noté dans son fichier de reprise et répété dans son rapport : les tickets réglés <em>« will only close themselves when dev is merged into main »</em>. Le travail fait s’affiche donc comme du travail à faire.",
          "Côté tests, le rapport final annonce 718 tests unitaires sur 718 et 47 tests navigateur sur 47 pour la dernière fusion, avec 209,6 Ko de JavaScript chargé d’emblée pour un budget de 218,9. Un « 81/81 » de bout en bout circule aussi, mais il date de 9 h 24 le 7, bien avant le test hors ligne (n° 161, f9b3e7a, 23 h 30), qui tourne contre la version construite ; sa <em>pull request</em> a vérifié une fois qu’il échoue bien si l’on bloque le service worker. La suite complète, passée dans le n° 169 vers 1 h 38, donnait 182 réussites et 2 échecs, tous deux à l’audit d’accessibilité de l’écran d’accueil : l’étiquette lue par les lecteurs d’écran, « 1 photos », y était écrite en dur, en anglais. Elle est corrigée depuis 6 h 33 (799ba6f) sur la branche de développement, et en ligne, elle dit toujours « 1 photos ». Les fichiers de tests de bout en bout sont passés de 15 à 46, et rien n’a été essayé sur un vrai téléphone.",
          "Le rapport de 9 h 42 commence par <em>« Nothing has gone to main »</em>. Tous les points de la feuille de route du n° 9 au n° 66 ont une fusion, sauf quatre (38, 42, 47 et 62), et il finit sur onze rubriques de décisions qui m’attendent : le contraste de l’accent en thème sombre, à 3,86:1 (n° 159), l’essai de la vidéo sur un téléphone, et en tête le seuil Lighthouse (n° 133). Le score de performance mobile tourne entre 0,73 et 0,74 pour un minimum de 0,75, et ce seul écart retient la réception de photos partagées depuis d’autres applications (n° 136) et la sauvegarde (n° 152). Ce seuil, c’est mon dépôt qui l’a relevé à 0,75, le 11 septembre à 14 h 20 (1f8d123). Je baisse la barre que j’ai posée moi-même il y a deux mois, ou je relance une boucle de vingt-cinq heures pour gagner un centième ?"
        ],
        img: ""
      }
    ]
  },
  blogPost11: {
    title: "L’agent m’a dit que le projet n’avait jamais commencé",
    title2:
      "Un jeu d’étudiants refait de zéro en une nuit, puis 259 commits de 2020 retrouvés derrière une pull request que j’avais ouverte et jamais fusionnée.",
    sections: [
      {
        title: "Quatre étudiants qui se seraient arrêtés",
        paragraphs: [
          "D’après le README écrit dans la nuit du 1<sup>er</sup> au 2 septembre 2026, quatre étudiants ont rédigé en 2020 un cahier des charges, dessiné deux écrans sur papier, ouvert l’éditeur de cartes Tiled, dessiné une carte, puis se sont arrêtés là. J’étais l’un des quatre, et j’ai fait ce jeu en binôme avec GoStephano, qui en a écrit le JavaScript : les scènes et les objets du jeu sous Phaser. Sur la branche <em>dev</em> du même dépôt, 259 commits de l’équipe, signés par quatre auteurs et datés du 23 avril au 12 mai 2020, racontent une autre histoire.",
          "Le jeu s’appelle Dawa’s Rise. C’est un tower defense, où l’on pose des tours pour arrêter des vagues de monstres, avec un héros qu’on promène soi-même sur la carte et un classement des joueurs ; on peut y jouer sur dawa.bas.lu. Je l’ai repris en septembre avec des agents de code, en 60 commits entre le 1<sup>er</sup> septembre à 23 h 01 et le 12 septembre à 0 h 44, et cet article raconte surtout la première nuit. Je l’écris pour ceux qui confient à un agent un vieux dépôt, branches comprises."
        ],
        img: ""
      },
      {
        title: "Six commits avant deux heures du matin",
        paragraphs: [
          "Ce que l’agent a construit cette nuit-là mérite qu’on commence par lui. Le premier commit, à 23 h 01, pose une application Laravel 13 et Phaser 4 autour d’une seule règle : c’est le serveur qui décide du score. Le navigateur reçoit une graine, renvoie la liste de ce que le joueur a fait, et le serveur rejoue la partie. À 23 h 29, un simulateur en JavaScript et un autre en PHP refont à l’identique une partie gagnante de dix vagues, longue de 21 538 pas de simulation. À 1 h 20 arrivent quarante tests, dont un qui lance six processus sur la même annonce du marché pour vérifier qu’un seul acheteur l’emporte et que l’or ne se crée pas tout seul.",
          "À 1 h 45, la fusion sur <em>master</em> apporte 186 fichiers et 23 399 lignes. Le message du tout premier commit expliquait pourquoi partir de rien : le dépôt ne contenait qu’un cahier des charges de 2020 et aucun code, soit un fichier .docx, deux croquis au stylo, une capture de Tiled et un lien mort vers un tableau de tâches.",
          "Sur <em>master</em>, c’était exact. Le dernier commit de 2020 sur cette branche date du 25 avril et ajoute une image, le premier dessin de la carte. Le code était sur <em>dev</em>, derrière la pull request n° 2, intitulée « Dev », que j’avais ouverte depuis mon compte le 28 avril 2020 et que personne n’avait fusionnée. Elle attendait dans la liste des pull requests du dépôt depuis plus de six ans.",
          "Il ne reste sur ma machine aucune transcription de cette session, seulement les commits, et ceux de la nuit sont signés de mon nom, sans la mention de l’agent que portent ceux du matin. Je ne sais donc pas ce que l’agent a regardé avant de conclure, seulement ce qu’il en a écrit, et dans quel ordre."
        ],
        img: ""
      },
      {
        title: "L’aveu, à la même minute que la fusion",
        paragraphs: [
          "Le dernier commit de la reconstruction, à 1 h 45, s’intitule « docs: record that the 2020 game exists, and why this is a rebuild ». Il s’ouvre sur deux phrases que je cite telles quelles, en anglais : <em>« I reported that this project had never been started. That was wrong. »</em> (j’ai signalé que ce projet n’avait jamais été commencé, et c’était faux). Il décrit ensuite le jeu d’origine assez fidèlement : Phaser, une authentification par jeton JWT, des améliorations de tours, un panneau d’administration, un bandeau de cookies. Le commit de fusion, naturellement, porte la même minute.",
          "Il compte « environ deux cents » commits. J’en trouve 259 sur <em>dev</em>, du 23 avril à 13 h 07 au 12 mai à 2 h 36, et le dernier s’appelle « bugfixin’ » (le README d’aujourd’hui écrit toujours « around 200 » ; je n’ai pas cherché d’où vient l’arrondi).",
          "Surtout, l’aveu ne change pas la décision. Le commit garde la reconstruction pour deux raisons écrites noir sur blanc. La première tient à la pile : PHP 7.2 et Laravel 7 n’ont plus de correctifs de sécurité, chaque paquet tiers serait en fin de vie, et il faudrait remonter sept versions majeures sans un seul test pour voir ce qui casse. La seconde tient à une méthode du jeu de 2020, <em>addGame</em>, qui enregistrait le score tel que la requête l’envoyait ; selon le commit, aucun correctif ponctuel n’y suffirait.",
          "Le matin même, à 11 h 28, la fusion est annulée par un revert, et à 11 h 30 un commit ramène le jeu de 2020 sur <em>master</em>, tandis que la reconstruction reste conservée sur sa propre branche. La pull request n° 2 est marquée fusionnée à 11 h 33, un peu plus de six ans et quatre mois après son ouverture.",
          "La première raison n’a pas tenu jusqu’au déjeuner. À 12 h 18, le portage vers PHP 8.4 et Laravel 13.30 est fusionné, et son message constate que les cinq paquets choisis par l’équipe en 2020 existent tous encore pour Laravel 13 : aucun n’a été remplacé. De Laravel 7.8 à 13, il y avait d’ailleurs six versions majeures à franchir, là où le commit de la nuit en comptait sept. La seconde raison était fondée, et elle mérite sa propre section."
        ],
        img: ""
      },
      {
        title: "Le compte à créditer venait de la requête",
        paragraphs: [
          "En 2020, la méthode tenait en trois lignes. Elle créait une partie avec l’identifiant d’utilisateur, le niveau et le score lus dans le corps de la requête, puis retrouvait ce même utilisateur, toujours d’après le corps de la requête, et lui ajoutait en or le score divisé par cent. La route n’exigeait qu’un compte à l’adresse vérifiée. N’importe quel joueur inscrit pouvait donc envoyer le score de son choix sur le compte de son choix, et y faire apparaître de l’or.",
          "Le correctif date de 10 h 54, avant même le revert, et il ajoute 19 lignes pour en retirer 4. L’identité vient désormais de la session, le corps de la requête est validé, et l’or se calcule par division entière. Le message dit comment le défaut a été vérifié : en local, depuis un compte ordinaire, en écrivant 999 999 999 points et 10 000 000 pièces d’or sur le compte administrateur. Ces dix millions sont l’arrondi par MySQL de 9 999 999,99, et la division entière fait désormais créditer le nombre exact que l’écran de fin de partie montre au joueur.",
          "Le même message reconnaît ce qu’il ne règle pas : le score lui-même vient toujours du navigateur. Un joueur ne pouvait plus créditer le compte d’un autre, mais il pouvait encore s’attribuer le score qu’il voulait. Sur ce point, l’agent de la nuit voyait juste, et il fallait changer le protocole."
        ],
        img: ""
      },
      {
        title: "La partie rejouée, défauts de 2020 compris",
        paragraphs: [
          "Ce changement est arrivé six jours plus tard, en deux temps. Le 7 septembre à 22 h 36, la logique de combat quitte les scènes Phaser pour un petit noyau qui n’en dépend plus, <em>src/sim</em>, et qui avance par pas fixes de 50 millisecondes au lieu de suivre la cadence d’affichage. Les défauts de jeu de 2020 y sont repris à l’identique, et le commit les énumère, du décalage d’un cran dans le choix de l’ennemi visé au rayon d’éclaboussure de la tour de feu qui ne vaut qu’au niveau 1. Je trouve ce choix juste : la partie rejouée doit être celle que le joueur a vue, défauts compris.",
          "Le 8 septembre à 0 h 28, le navigateur envoie avec chaque partie la liste horodatée de ses commandes (poser une tour, l’améliorer), et le serveur la rejoue dans une copie PHP du simulateur, écrite ligne pour ligne. Il enregistre son propre score. Si celui du navigateur diffère, l’écart part dans le journal et seul le score recalculé est gardé ; un journal de commandes impossible est refusé. Au 8 novembre, la copie PHP est la plus grosse des deux, avec 19 fichiers et 1 935 lignes, contre 13 fichiers et 1 215 lignes pour le simulateur JavaScript, tests et données de test exclus.",
          "Pour que les deux langages tombent sur les mêmes nombres, il a fallu renoncer à quelques fonctions. La norme des nombres flottants ne garantit un arrondi identique d’un langage à l’autre que pour les quatre opérations et la racine carrée, et <em>atan2</em>, <em>sin</em>, <em>cos</em> ou <em>pow</em> n’en font pas partie. Le guidage des projectiles passe donc par une racine carrée, et les tables de points de vie des monstres par des multiplications répétées.",
          "C’était, à peu de chose près, l’idée centrale de la reconstruction de la première nuit, posée cette fois sur le code des quatre étudiants. Onze points d’un plan qui en comptait treize ont ensuite été fusionnés le 12 septembre entre 0 h 37 et 0 h 44, en cinq pull requests, avec entre autres des limites de débit, un jeton JWT devant les routes, une liste publique des parties allégée, des succès à débloquer, et le héros que le cahier des charges de 2020 promettait. Les deux points restants ne touchent pas au jeu.",
          "J’ai vérifié aujourd’hui, le 8 novembre vers 16 h, ce qu’on en voit de l’extérieur. La liste publique des parties répond en JSON, sans identifiant d’utilisateur ni journal de commandes, avec un plafond de 30 requêtes annoncé dans ses en-têtes, et une route protégée appelée sans jeton répond 401. Cette liste compte deux parties. Si vous voulez lui en donner une troisième, le jeu est sur dawa.bas.lu, et votre score sera celui que le serveur aura recalculé."
        ],
        img: ""
      },
      {
        title: "La ligne 35",
        paragraphs: [
          "L’aveu de 1 h 45 ajoutait aussi une règle au fichier de consignes du dépôt, <em>CLAUDE.md</em> : lire le vieux code avant de proposer une fonction, puisque le marché, le classement et les améliorations de tours avaient d’abord été leurs idées. Le revert du matin l’a emportée avec le reste de la reconstruction, et elle ne vit plus que sur la branche de celle-ci. À 16 h 20, une réécriture du fichier décrit à la place ce que le dépôt contient vraiment, et nomme les trois références à ne jamais supprimer : l’étiquette qui fige le jeu de 2020, la branche <em>dev</em> et la branche de la reconstruction.",
          "En relisant ce fichier pour cet article, j’y ai trouvé l’erreur de la première nuit, à l’envers. À la ligne 35, il affirme toujours que le simulateur rejoué côté serveur et ses tests de parité appartiennent à la reconstruction et n’existent pas dans ce dépôt. C’était vrai le 2 septembre, quand la phrase a été écrite et qu’elle visait le simulateur de la reconstruction ; c’est faux depuis le 8 septembre à 0 h 28, quand le jeu de 2020 a reçu le sien. À la ligne 96, une section intitulée « The score is server-replayed, not client-supplied » explique comment ils fonctionnent, et le dossier <em>DAWA/app/Sim</em> compte ses dix-neuf fichiers. Au 8 novembre, les deux passages se trouvent toujours dans le même fichier, sur la même branche, à soixante et une lignes l’un de l’autre."
        ],
        img: ""
      }
    ]
  },
  blogPost10: {
    title: "Le test passait, et le ballon traversait le gardien",
    title2:
      "Une suite de tests restée verte, et un verdict qu’aucune assertion n’aurait rendu : <em>« Parfait, sauf l’oiseau et le flocon qui ne ressemblent pas du tout. »</em>",
    sections: [
      {
        title: "Le gardien plonge, et le ballon passe quand même",
        paragraphs: [
          "Si vous lancez Royaume Foot aujourd’hui et tirez près du gardien, vous pouvez le voir plonger, toucher le ballon, puis laisser le ballon filer à travers lui jusqu’au fond du filet. Le jeu compte pourtant un arrêt. J’ai corrigé ce défaut le 17 septembre, et au moment où je reprends cet article, le 8 novembre, le correctif attend toujours sur la branche de développement, pas encore publié.",
          "J’écris cette suite pour ceux qui testent des jeux, ou n’importe quelle interface où ce qu’on voit compte autant que ce qu’on calcule. Le premier article sur ce jeu de foot pour enfants racontait le coup de pouce qui ramène dans le but un tir raté de peu, et le test qui y veille. Celui-ci raconte ce que les parties jouées entre le 8 et le 17 septembre ont trouvé, pendant que la suite restait verte.",
          "Les règles, elles, étaient justes. Un tir est jugé à l’endroit où le ballon franchit la ligne de but, et ce jugement n’a jamais été faux. Alors comment un arrêt bien compté peut-il ressembler à un but, et pourquoi aucun test ne l’a vu ? Le gardien se tient 0,55 unité devant la ligne, et le rebond partait du point de franchissement, donc de derrière ses mains, déjà dans le but. Les tests portaient sur le verdict, et le verdict était bon.",
          "Le correctif tient dans une fonction, <em>punchClear()</em>, qui fait repartir le ballon depuis le plan du gardien, là où sont vraiment ses mains, vers le haut et vers le tireur. Cinq tests l’accompagnent. L’un d’eux vérifie qu’une fois relancé, le ballon ne repart plus jamais vers le filet."
        ],
        img: ""
      },
      {
        title: "Deux tirs, un seul résultat",
        paragraphs: [
          "Dans l’autre mode, les rôles s’inversent : l’enfant garde les cages et une créature tire. Là, le défaut se voyait encore mieux. Au moment précis où le tir était jugé, le ballon revenait aux pieds du tireur et refaisait tout le trajet, sous un verdict déjà donné. À l’écran, deux tirs ; au tableau, un seul.",
          "Le mode gardien découpe chaque tentative en phases (l’élan, le vol, la retombée), avec une horloge qui repart de zéro à chaque changement. Le ballon était dessiné à partir de cette horloge-là. Quand le jugement faisait passer à la phase suivante, le temps écoulé retombait à zéro, et le ballon se replaçait sagement au début de sa trajectoire.",
          "Le ballon a maintenant sa propre horloge, dans <em>keeperGame.ts</em>, et les changements de phase n’y touchent plus. Le test qui la garde vérifie un invariant : dans une même tentative, le temps de vol du ballon ne recule jamais. Ce test-là, j’aurais pu l’écrire le premier jour (je ne l’ai écrit qu’après avoir vu le ballon partir deux fois). Il est en ligne depuis le 11 septembre."
        ],
        img: ""
      },
      {
        title: "Vingt-deux pixels sur un téléphone",
        paragraphs: [
          "En mode coupe, un bandeau annonce chaque étape du tournoi. Il était placé à un nombre fixe de pixels du bas de l’écran, alors que le ballon est posé à un point fixe du terrain : plus l’écran grandit, plus les deux se rapprochent. Sur un téléphone de 390 pixels de large, ils se manquaient de 22 pixels. Sur une tablette de 768, le bandeau passait en plein sur le ballon, et la tablette est justement l’écran qu’un enfant de six ans a entre les mains.",
          "Le bandeau a rejoint la pile de l’interface de jeu, que la mise en page tient hors du terrain à toutes les tailles. Depuis ce jour-là, le fichier de consignes du dépôt demande de regarder aussi une tablette et une fenêtre basse en paysage, et plus seulement le téléphone."
        ],
        img: ""
      },
      {
        title: "Une vache avec des couteaux",
        paragraphs: [
          "Le reste s’est joué sur l’allure des gardiens, et là, aucun test n’avait son mot à dire. Le dragon d’abord : ses ailes étaient tournées d’un quart de tour et faisaient face à la caméra par la tranche, si bien que la partie la plus large de la bête s’affichait comme deux lames fines. Le commit qui les a refaites, le 8 septembre, promet qu’il cessera de se lire « comme une vache avec des couteaux ».",
          "Puis sont arrivées trois nouvelles espèces, la licorne, le griffon et le yéti, et une séance de test qui les a trouvées laides. Le verdict était juste pour les trois. Le sourire commun à tous les gardiens balayait un arc vers le haut, ce qui dessine une moue : toutes les espèces faisaient la tête, et le yéti, qui a la plus grande bouche, avait surtout l’air fâché vu du point de penalty. Le griffon avait hérité des ailes par la tranche du dragon, et la crinière de la licorne était dessinée derrière son cou, là où la caméra ne regarde jamais.",
          "Ces corrections sont en ligne depuis le 15 septembre. Le verdict suivant a été : « Parfait, sauf l’oiseau et le flocon qui ne ressemblent pas du tout. » L’oiseau, c’est le griffon, et Flocon est le nom du yéti. Le 17, je les ai fait redessiner par l’agent du dépôt chargé des créatures, avec une seule règle : on doit pouvoir nommer la bête à la distance où on la voit en jouant, et pas seulement en gros plan dans le vestiaire, où elle tourne sur un plateau.",
          "Deux ajouts plus modestes datent des mêmes dix jours. Depuis le 10 septembre, la princesse ou le chevalier peut porter un accessoire, un seul, qui remplace la couronne, le plumet ou la cape (un sixième onglet aurait fait 41 pixels de large sur un téléphone de 320). Et le sélecteur de ballon montre enfin le ballon qu’on choisit, plutôt que son nom.",
          "Ce sélecteur, le griffon et le yéti redessinés et le rebond du gardien attendent ensemble sur la branche de développement. Je n’ai pas de nouvelle séance de test à raconter depuis, et je ne sais donc pas si le griffon se lit enfin comme un griffon. Je n’ai pas non plus de test qui saurait me le dire. Si vous avez trouvé une façon de vérifier automatiquement qu’une forme 3D se reconnaît à vingt-cinq unités de la caméra, écrivez-moi : je n’ai pas encore d’idée qui tienne."
        ],
        img: ""
      }
    ]
  },
  blogPost9: {
    title: "Fusionné n’est pas déployé",
    title2:
      "Onze jours de septembre sur Schoulbus : une vérification écartée comme fausse alerte alors qu’elle avait raison, et une optimisation toujours pas en ligne.",
    sections: [
      {
        title: "Douze jours sans un commit",
        paragraphs: [
          "Entre la nuit du 25 au 26 août et le 7 septembre, les deux dépôts de Schoulbus n’ont pas reçu un seul commit. J’avais publié ici le récit des dix-neuf premiers jours, puis plus rien pendant douze jours. J’ai repris le 7 septembre, à huit jours de la rentrée.",
          "Schoulbus, ce sont deux sites. <em>schoulbus.lu</em> est la vitrine, statique et en cinq langues, qui explique le service aux familles. <em>app.schoulbus.lu</em> est l’application qu’elles ouvrent le matin. Du 7 au 17 septembre, les deux dépôts ont reçu 114 commits, fusions non comprises. La première version de cet article parlait de trois semaines, « entre le 7 et le 26 septembre » ; j’ai recompté, c’était onze jours.",
          "Juste avant de m’arrêter, j’avais laissé sur une branche le travail qui devait rendre aux deux sites la même charte graphique. Elle n’a jamais été fusionnée, et la charte a été refaite le 14 septembre."
        ],
        img: ""
      },
      {
        title: "Dix minutes devant une page qui ne changeait pas",
        paragraphs: [
          "Le 16 septembre au soir, une fusion dans la branche principale de la vitrine était passée, la CI était verte, et le site servait toujours l’ancienne version. Le fichier de consignes du dépôt garde le prix de l’affaire : « dix minutes à guetter » une page qui ne bougeait pas. Le déploiement automatique était désactivé sur la plateforme d’hébergement pour ce service.",
          "La documentation du dépôt disait pourtant que la fusion dans <em>main</em>, « c’est la mise en ligne ». Je l’avais répétée dans la première version de l’article d’août sur Schoulbus. Le drapeau a été remis après un déploiement lancé à la main. Une petite sonde affichait pourtant son état et la date du dernier déploiement depuis la veille ; ce que le dépôt a ajouté le 16, c’est la consigne de la lire, et la règle qui va avec : une publication se constate sur le site, jamais sur la branche.",
          "Ce n’était pas la première fois. Le 21 août déjà, l’application ne se publiait plus depuis deux jours, parce que <em>npm audit</em> bloquait la construction sur une faille de <em>nanoid</em>, une dépendance de développement qui ne partait même pas chez les visiteurs. Le site en ligne datait du 10 août, et le commit le dit sans détour : rien ne le signalait ailleurs que dans l’onglet Actions. Le 7 septembre, un autre avis de sécurité a bloqué la chaîne, puis un redéploiement a resservi l’image déjà en cache.",
          "Il faut être juste avec cette porte. Le 14 septembre, la CI a refusé la mise en production en 32 secondes, et elle avait raison : <em>nodemailer</em> jusqu’à la version 9.1.0 laissait contourner la validation du domaine destinataire, et c’est lui qui envoie les liens de réinitialisation de mot de passe. Le lendemain, c’est le relais de courriel de la vitrine qui répondait « envoyé » pour des messages que le fournisseur rejetait après les avoir acceptés. Il refuse désormais de démarrer si l’adresse d’expédition n’appartient pas au domaine authentifié."
        ],
        img: ""
      },
      {
        title: "La commande avait raison",
        paragraphs: [
          "La vitrine reprend par un script les jetons de style de l’application, les valeurs nommées de ses couleurs et de ses rayons. <em>jetons:reprendre</em> les recopie, <em>jetons:verifier</em> contrôle qu’ils correspondent encore, et ce contrôle fait partie de <em>npm run verifier</em>, que la vitrine exécute avant chaque pull request.",
          "Le 9 septembre, il a donné une vraie fausse alerte. Le dépôt de l’application était ouvert sur une branche de travail, et la dérive signalée n’existait pas dans ce qui était publié. Le script a appris à viser le dépôt qu’on lui désigne.",
          "Le 16, il a de nouveau signalé une dérive, et on l’a écartée comme la même fausse alerte. Pour s’en assurer, la comparaison a été refaite sur la copie locale de <em>main</em>, qui n’avait pas été mise à jour et a répondu que tout était conforme. La première version de cet article racontait l’inverse, une divergence imaginaire due à une copie périmée. C’était la copie périmée qui se trompait, et le dépôt ne dit pas qui, de l’agent ou de moi, a classé l’alerte.",
          "Le lendemain, 17 septembre à 8 h 22, un commit a trouvé ce que la vérification annonçait. Les captures de la vitrine photographiaient une version de l’application en retard de 33 commits, fusions non comprises, avec l’ancienne charte bleu nuit : le site montrait un produit qui n’existait plus. Le fichier de consignes porte depuis une ligne en capitales, qui demande de prendre le clone de contrôle sur <em>origin/main</em>, après un <em>git fetch</em>.",
          "En régénérant ces captures, quatre des dix vues de la semaine sortaient différentes d’une exécution à l’autre. À 8 h 28, un premier correctif a exigé deux prises identiques avant de garder une image. À 8 h 51, vingt-trois minutes plus tard, le vrai coupable était trouvé : le défilement causé par le clic décalait de quelques pixels l’origine de la carte. Le clic est donné depuis le haut du document, et trois exécutions de suite rendent les quarante mêmes fichiers ; la règle des deux prises est restée, comme garde-fou."
        ],
        img: ""
      },
      {
        title: "Sechzéng",
        paragraphs: [
          "La vitrine parle luxembourgeois, français, allemand, portugais et anglais, les langues des familles qui prennent le bus. Le 14 septembre, deux relectures menées par des agents ont tourné en parallèle, l’une sur la structure des cinq langues, l’autre en lecteur natif du luxembourgeois, du portugais et de l’anglais, appuyée sur le dictionnaire et le correcteur officiels du luxembourgeois. Elles ont produit 33 corrections sourcées : dix-sept en luxembourgeois, onze en portugais et en anglais, cinq en allemand. Dix-neuf remarques de goût n’ont pas été appliquées.",
          "Les plus lourdes portaient sur des mots qui n’existent pas. <em>Sechzéng</em> était écrit en gros caractères dans l’appel final de la page, alors que seize se dit <em>siechzéng</em> et que <em>sechzeg</em> veut dire soixante. Quand les deux rapports se sont contredits sur l’orthographe d’un verbe, le désaccord s’est réglé en interrogeant le correcteur, qui acceptait les deux, et c’est le mot qu’employait déjà l’application qui l’a emporté.",
          "Le 16 septembre, j’ai décidé que cette relecture comptait comme une relecture, et le dépôt écrit ce qu’elle ne remplace pas : « une source dit ce qui est fautif, pas ce qu’un parent de Biekerech écrirait ». Au 8 novembre, je n’ai aucune relecture de parent à raconter."
        ],
        img: ""
      },
      {
        title: "Pas même fusionné",
        paragraphs: [
          "Le 16 septembre, la vitrine a perdu sa bibliothèque d’animation : ses trois derniers effets tenaient en CSS, avec un <em>IntersectionObserver</em> pour savoir quand les lancer. Le JavaScript du premier écran est passé de 98,0 à 70,8 Kio compressés, et celui-là est en ligne. Le lendemain à 16 h 44, la pull request n° 60 remplaçait React par <em>preact/compat</em> et le faisait tomber à 20,6 Kio. Elle avait un coût, un crochet réécrit à la main faute d’une fonction que Preact ne fournit pas, et une vérification Playwright qui contrôle l’hydratation dans les cinq langues.",
          "La première version de cet article donnait cet échange pour fait. Au 8 novembre, la pull request est toujours ouverte, depuis cinquante-deux jours. J’ai téléchargé aujourd’hui le script que sert <em>www.schoulbus.lu</em> : il contient l’adresse des messages d’erreur de React et aucune trace de Preact, et le JavaScript du premier écran pèse 72 387 octets compressés, soit 70,7 Kio : le poids d’avant l’échange.",
          "Le même article disait que l’application « n’avait simplement jamais été ouverte » aux moteurs de recherche. Le <em>noindex</em> était voulu depuis le 7 août, avec un commentaire qui disait que l’application ne devait pas concurrencer la page officielle de la commune. J’ai changé d’avis le 16 septembre, et <em>robots.txt</em> comme le plan du site répondent aujourd’hui. Je n’ai pas regardé si Google a pris la peine de revenir.",
          "Reste cette pull request. Cinquante Kio de moins pour chaque parent qui ouvre la page sur un téléphone, contre un crochet maison que rien n’a encore éprouvé en production. Vous la fusionneriez, vous ? Elle est publique, sur le dépôt <em>Sashimee/schoulbus</em>, et je compterai les voix dans la conversation."
        ],
        img: ""
      }
    ]
  },
  blogPost8: {
    title: "Une consigne, 931 commits",
    title2:
      "Une place de marché pour photographes, et une boucle d’agents qui s’est arrêtée seule le 8 octobre en croyant que tout ce qui restait attendait un humain.",
    sections: [
      {
        title: "Deux demandes de devis et un écran en double",
        paragraphs: [
          "La première version de cet article, publiée le 7 octobre au matin, comptait parmi les trouvailles des relecteurs un double appui sur un bouton de devis qui « pouvait créer deux réservations ». J’ai relu le commit pour cette réécriture. Il ajoute un drapeau <em>inFlight</em>, levé avant l’appel et baissé après, pour qu’un double appui n’envoie pas deux demandes de devis : personne ne réservait rien à cet endroit. Le « profil en double » cité dans la foulée était un écran en double. Après la connexion, l’application empilait une deuxième copie de la page du photographe au lieu de revenir à la première.",
          "Le projet, lui, n’a pas changé. C’est une place de marché pour photographes, commencée le 16 septembre, que je ne nomme pas ici parce qu’elle n’est pas lancée : un monorepo avec un site Next.js, une application Expo, une API NestJS, Prisma sur PostgreSQL avec PostGIS, et Stripe Connect pour les paiements. Je n’ai pas tapé la plus grande partie de son code. Cet article parle de la boucle d’agents qui l’a fait, et de ce qui l’empêche de se croire sur parole.",
          "J’ai donc recompté le reste, toutes branches confondues, en rangeant les commits par date. Je ne retrouve pas exactement le nombre du titre : le dépôt passe le cap des 931 commits vers 7 h, et il en a 944 à 8 h 11, l’heure du commit de l’article. Les 266 pull requests tombent juste, les tickets à un près (316 au lieu de 315). Les « environ 245 000 lignes ajoutées » tiennent si l’on écarte le fichier de verrouillage des dépendances, 243 313 sans lui et 269 231 avec. Les 19 sessions de travail, je ne peux plus les recompter : au 8 novembre, il ne reste sur le disque qu’une transcription, celle qui couvre le 6 au 12 octobre."
        ],
        img: ""
      },
      {
        title: "Environ 240 mots, relus à chaque tour",
        paragraphs: [
          "Dans la session dont je garde la transcription, du 6 au 12 octobre, chaque tour de la boucle part du même texte, environ 240 mots, relancé par la commande <em>/loop</em> de Claude Code sans intervalle fixe : la boucle choisit son propre rythme. Je ne sais pas si les sessions précédentes partaient du même texte. Celui-ci ne décrit aucune fonction. Il donne un ordre de priorité, où une intégration continue rouge sur la branche de développement passe avant tout, puis une pull request ouverte à terminer, et seulement ensuite l’étape suivante du plan, en sautant les tickets étiquetés <em>phase-2</em>.",
          "Sa première consigne est de ne pas croire le fichier de reprise, <em>RESUME.md</em>, avant de l’avoir confronté à <em>git status</em>, aux dix derniers commits de la branche de développement, aux pull requests ouvertes et à la CI. Une session coupée en pleine écriture le laisse périmé, et c’est grâce à cette règle que le travail a traversé plantages, compactions de contexte et limites d’usage sans que je reconstruise l’état à la main. Le même fichier garde une liste de pièges à ne pas réapprendre. Le quatrième dit que la copie principale du dépôt dérive loin derrière la branche distante (88 commits de retard le 22 septembre), et qu’il faut récupérer l’état distant avant de croire un outil local.",
          "La dernière consigne dit quand s’arrêter : si plus rien n’est débloqué, écrire pourquoi dans le fichier de reprise et arrêter la boucle. Je l’avais mise là par précaution, sans penser qu’elle servirait. Elle a servi le 8 octobre, j’y reviens à la fin."
        ],
        img: ""
      },
      {
        title: "Quatorze agents, et des signatures qui ne prouvent rien",
        paragraphs: [
          "Chaque étape traverse une chaîne d’agents définie dans <em>.claude/agents/</em>, quatorze fichiers avec chacun un travail étroit. L’implémentation va à l’agent que le plan désigne (site, API ou mobile), un rédacteur de tests la couvre, et un exécutant de contrôles enchaîne lint, vérification des types, tests, vérification des traductions et construction sans rien corriger. Un relecteur de code lit chaque diff. Trois autres ne viennent que si l’étape les concerne : l’un pour l’argent, l’un pour l’authentification et les téléversements, l’un pour les données personnelles. La première version faisait lire chaque diff par le relecteur de sécurité, alors que la consigne de la session du 6 au 12 octobre ne l’appelle que sur ses sujets.",
          "La règle des relectures n’a pas bougé : seuls les bloquants se corrigent dans l’étape, le reste devient un ticket pour plus tard. Ramenés à leur taille, les bloquants du 7 octobre restaient réels. Le relecteur de sécurité a vu que les photos jointes à la messagerie mobile gardaient leurs métadonnées EXIF, position GPS comprise, sauf si elles avaient été redimensionnées ; le ticket est ouvert à 7 h 51, et à 7 h 52 un commit réencode chaque image, sans exception. Le même matin, la messagerie de l’application ne se connectait pas : React Native envoie par défaut un en-tête <em>Origin</em> égal à l’adresse de l’API, et la passerelle WebSocket n’acceptait que les origines du site.",
          "Chaque fichier d’agent s’ouvre sur le modèle choisi et sa raison : Haiku pour le travail mécanique, Sonnet pour l’implémentation cadrée, Opus pour la conception et la relecture. La première version en tirait une statistique, d’après les mentions de coauteur au pied des commits, « environ 490 » pour les grands modèles et « environ 125 » pour les petits. Je recompte 476 et 128, et je ne sais plus ce que ces mentions mesurent. L’agent mobile est déclaré Sonnet depuis le premier jour, et 14 commits mobiles portaient pourtant la mention d’Opus le 7 octobre à 8 h 11 (34 au 8 novembre). Je ne sais pas les lire autrement que comme la signature de la session qui a rédigé le message de commit."
        ],
        img: ""
      },
      {
        title: "Les fonctions d’abord, et une préversion qui ne bougeait plus",
        paragraphs: [
          "À mi-parcours, les relectures avaient accumulé 26 tickets non bloquants, et la boucle les a traités comme ses règles le voulaient. Une journée de nettoyage, juste d’un bout à l’autre, n’a rien produit de visible sur la préversion, le site de démonstration que ceux qui l’essayaient avaient sous les yeux. Le 26 septembre, une décision est entrée au registre du projet, qui en comptait 29 au matin du 7 octobre : les fonctions d’abord, le nettoyage étiqueté <em>phase-2</em>, et après chaque fonction fusionnée avec une CI verte, une publication vers la branche principale, que la préversion suit.",
          "La première version s’arrêtait là, et elle oubliait la suite. Entre le 17 et le 27 septembre, 21 pull requests ont été fusionnées sur la branche principale ; la dernière l’est le 27 à 13 h 54. À 14 h 52, un commit ajoute la passerelle Stripe de l’API, qui refuse de démarrer en production sans sa clé secrète au lieu de retomber sans prévenir sur un faux. La règle est bonne (le service de courriel de ce site-ci a la même), et elle a fermé la porte : sans clés de test, publier ferait tomber la préversion.",
          "Le 7 octobre, la branche principale n’avait donc pas bougé depuis dix jours, et le 8 novembre, l’en-tête de révision que renvoie la préversion désigne toujours le même commit. La première version de l’article savait le blocage à moitié, puisqu’elle écrivait que la publication attendait des clés de test que moi seul peux créer, sans en tirer que plus rien n’arrivait devant les testeurs."
        ],
        img: ""
      },
      {
        title: "523 commits en trois jours",
        paragraphs: [
          "Sur les 944 commits du 7 octobre à 8 h 11, 523 datent de trois jours : 150 le 17 septembre, 230 le 18, 143 le 25. La première version disait que les jours creux en comptaient « dix ». Je n’en trouve aucun à dix : le 19 septembre en a 2, le 30 en a 3, et le dépôt ne bouge pas du tout du 20 au 22 septembre, ni du 1<sup>er</sup> au 5 octobre.",
          "Le même texte expliquait ces creux par des questions auxquelles moi seul pouvais répondre. C’est possible, mais je n’ai aucune trace qui le montre, et je préfère m’en tenir aux dates."
        ],
        img: ""
      },
      {
        title: "Un fichier pour ce qui attend une personne",
        paragraphs: [
          "Tout ce qui demande une personne va dans un fichier des suivis humains, avec ce qu’il faut faire, ce que cela débloque et ce que la boucle fait en attendant. Elle y écrit une ligne et passe à la suite. On y trouve des comptes de service à ouvrir, le paiement, des réglages de domaine, la publication des applications, des clés, et des choix de produit qu’aucun agent ne devrait faire seul.",
          "Le 7 octobre au matin, le fichier comptait 102 lignes de tableau. Le lendemain soir, il en comptait 118 : la boucle en avait ajouté seize, en avait réécrit une, et n’en avait rayé aucune."
        ],
        img: ""
      },
      {
        title: "Post-scriptum, 8 novembre",
        paragraphs: [
          "Après la publication, la boucle a encore tourné un peu plus d’une journée. Au 8 novembre, le dépôt compte 1 147 commits toutes branches confondues, 311 pull requests dont 281 fusionnées, et 386 tickets, dont 314 ouverts ; l’étiquette <em>phase-2</em> en marque 151, dont 150 encore ouverts. Des 203 commits postérieurs au 7 octobre à 8 h 11, douze viennent du robot de mise à jour des dépendances, et 132 touchent l’application mobile ou ses étapes du plan, d’après leur sujet : la messagerie, les notifications, les outils du photographe, la suppression du compte depuis l’application, et des parcours de test qui tournent dans la CI sur un émulateur Android.",
          "Ces parcours ont trouvé le défaut le plus instructif du projet. Le 7 au soir, à 22 h 21, un commit ajoute le parcours « demande, devis, acceptation », écrit pour Maestro, un outil qui pilote l’application comme le ferait un doigt. À 0 h 31, un ticket décrit ce qu’il a vu : sur la version Android de production, une fois connecté, chaque envoi répond 403, <em>Cross-origin request rejected</em>. La connexion pose un cookie de session, le stockage de cookies natif de React Native le garde et le rejoue à chaque appel, et l’API reçoit à la fois un cookie, un jeton d’accès et aucun en-tête <em>Origin</em>. Son garde contre les requêtes intersites traite tout envoi qui porte un cookie comme du trafic de navigateur, et le refuse.",
          "Deux minutes plus tard, à 0 h 33, un commit de quelques lignes demande au client de l’application de ne plus jamais joindre ses cookies (<em>credentials: 'omit'</em>). Les tests unitaires du client ne pouvaient pas le voir, puisqu’ils remplacent <em>fetch</em> par un faux sans stockage de cookies, et c’était la deuxième fois en une journée qu’une règle d’origine écrite pour les navigateurs arrêtait l’application mobile. Au 8 novembre, le ticket est toujours ouvert : dans ce dépôt, un ticket ne se ferme qu’à l’arrivée de son correctif sur la branche principale.",
          "Le 8 octobre, la boucle s’est arrêtée deux fois. Vers 2 h, sur une limite d’usage ; je l’ai relancée à 6 h 29 et lui ai demandé pourquoi. La seconde fois, à 16 h 22, personne ne lui avait rien demandé. Elle venait de juger instable plutôt que cassé un test mobile rouge sur la branche de développement, l’avait relancé, vu passer, et noté dans le ticket qui recense ces parcours fragiles. Elle a ensuite listé les tickets ouverts hors phase 2, a conclu que chacun avait son correctif sur la branche de développement et que tout le reste attendait une personne (des clés de paiement, des réglages DNS, la publication des applications, des comptes de service), l’a écrit dans le fichier de reprise et s’est arrêtée. Elle avait tort. Sa commande ne ramenait que les 200 tickets ouverts les plus récents avant de filtrer : des 164 tickets ouverts hors phase 2, elle n’en a vu que 58. Au 8 novembre, au moins trois d’entre eux n’ont aucun correctif, dont deux tickets de sécurité et un worker qui épuise sa mémoire au lieu d’attendre quand Redis ne répond pas.",
          "Le 12 octobre au soir, je lui ai demandé une publication malgré tout. Elle a ouvert la pull request, qui regroupe 57 pull requests, en annonçant qu’elle allait la fusionner et que seul le paiement échouerait. Une minute plus tard, elle s’est corrigée : sans clé, l’API refuse de démarrer, et c’est toute la préversion qui serait tombée. Elle n’a pas fusionné, et la description de la pull request porte toujours la première version. L’application mobile, la plus grosse part du travail depuis cet article, n’y serait de toute façon pas apparue, puisqu’elle passe par les magasins d’applications. Depuis, seul le robot de mise à jour des dépendances a ouvert des pull requests, sept. La branche de développement a 383 commits d’avance sur la branche principale, et leur publication dépend d’une ligne du fichier qui m’attend : créer des clés de paiement en mode test. Au 8 novembre, je ne l’ai pas fait."
        ],
        img: ""
      }
    ]
  },
  blogPost7: {
    title: "La langue est dans l’adresse",
    title2:
      "Jusqu’au 16 septembre, les pages françaises et allemandes de ce site n’avaient pas d’adresse à elles, et un moteur de recherche ne voyait que l’anglais.",
    sections: [
      {
        title: "Un prix noté au bas d’un autre chantier",
        paragraphs: [
          "Le 10 septembre, je ne travaillais pas du tout sur les langues. Je coupais en trois le fichier des traductions : il pesait 63 641 octets compressés, et chaque visiteur le téléchargeait en entier, quelle que soit la langue qu’il lisait. Une visite en anglais n’en charge plus que 19 909, soit 43 732 octets et 69 % de moins.",
          "Le prix tenait en une ligne au bas de la fiche du chantier : un aller-retour de plus avant que le texte s’affiche. Le serveur ne pouvait pas annoncer d’avance le bon fichier, parce que la langue n’apparaissait nulle part dans l’adresse. C’était une préférence, retenue dans le navigateur ou devinée depuis sa configuration, et <em>/about</em> restait <em>/about</em> dans les trois langues.",
          "Le français existe sur ce site depuis avril 2021, l’allemand depuis le 8 septembre 2026. Pour un visiteur, une seule adresse suffisait, puisque le menu changeait la langue sur place. Pour un moissonneur, un de ces robots qui parcourent le web pour les moteurs de recherche et les aperçus de liens, les pages françaises et allemandes n’existaient pas : il demandait <em>/about</em> et recevait de l’anglais.",
          "Je l’avais pourtant noté deux jours plus tôt, dans la liste des points ouverts que je tiens dans le plan du dépôt. Le multilinguisme restait invisible pour un moissonneur, et les quinze instantanés que le site venait d’apprendre à produire, des pages HTML préparées à la construction pour ces robots, portaient tous <em>lang=en</em>. Le 10, j’ai vu que les deux problèmes avaient la même cause."
        ],
        img: ""
      },
      {
        title: "/fr/en/about",
        paragraphs: [
          "Le 16 septembre, la langue est passée dans l’adresse. Le compromis habituel laisse la langue par défaut sans préfixe ; j’ai préfixé les trois, anglais compris, pour que toutes les adresses aient la même forme. <em>/</em> répond désormais par une redirection permanente vers <em>/en</em>, et les anciennes adresses de même.",
          "NGINX, le serveur qui livre le site, fait ces redirections à partir d’une liste écrite à la main : <em>/about</em>, <em>/projects</em>, <em>/blog</em>, <em>/contact</em> et ce qui se trouve dessous. Un motif plus large aurait été plus court à écrire, mais il aurait aussi envoyé vers <em>/en</em> les fichiers de <em>/assets/</em> et les démos des projets.",
          "Un seul fichier compose et décompose ces adresses, <em>locale-paths.js</em>. Sa première règle ressemble à un cas limite et sert pourtant à chaque changement de langue : poser un préfixe sur une adresse qui en porte déjà un le remplace. Sans elle, passer au français depuis <em>/en/about</em> mène à <em>/fr/en/about</em>, et un test le vérifie maintenant.",
          "Il a fallu ensuite reprendre les liens internes, qui écrivent désormais <em>$lp('/projects')</em> au lieu de l’adresse nue. Le commit en change 21, répartis dans huit composantes (la première version de cet article en annonçait dix-neuf ; je les ai recomptés dans le commit). Une adresse nue aurait encore marché, rattrapée par le routeur ou par la redirection. Mais elle aurait ramené un lecteur francophone vers l’anglais, et aucun lien du site n’aurait conduit un robot jusqu’à une page française.",
          "Au démarrage, l’application lit maintenant la langue dans <em>location.pathname</em>, avant de se monter. Le navigateur ne télécharge plus qu’un seul fichier de traductions, celui de la page, et la préférence retenue ne sert plus que pour une adresse sans préfixe. Choisir une langue est devenu une navigation vers une autre adresse."
        ],
        img: ""
      },
      {
        title: "Ce que reçoit un robot qui demande /fr/about",
        paragraphs: [
          "Les instantanés, seize à ce moment-là, sont devenus quarante-huit, un par page et par langue, chacun avec la bonne langue sur sa balise <em>html</em>. Chacun annonce ses trois versions et une version par défaut par des balises <em>hreflang</em>, le plan du site né le 8 septembre les liste aussi, et les données structurées déclarent la langue de la page. Le 16, j’ai vérifié neuf adresses dans l’image Docker : en me faisant passer pour le robot d’aperçu d’un réseau social, j’ai demandé <em>/fr/about</em> et reçu « À propos ». La suite de tests est passée de 106 à 158.",
          "Le 8 novembre, en reprenant cet article, j’ai refait la vérification sur le site publié. <em>/fr/about</em> répond avec <em>lang=fr</em>, le titre « À propos » et quatre balises <em>hreflang</em>, et l’adresse nue du site comme <em>/about</em> redirigent vers leur version anglaise. La construction produit aujourd’hui 60 instantanés, avec dix articles au blog. L’aller-retour qui avait tout déclenché est toujours là : l’instantané de <em>/fr/about</em> n’annonce pas d’avance le fichier des traductions françaises, alors qu’il pourrait maintenant le faire.",
          "Un lecteur francophone qui tape l’adresse nue du site arrive donc en anglais, même s’il avait choisi le français la veille, parce que la redirection a lieu avant que le navigateur relise sa préférence. On attend d’une redirection permanente qu’elle transmette le classement des anciennes adresses, mais je n’ai regardé ni les résultats de recherche ni les chiffres de visite. Et les pages allemandes sont en ligne à leur propre adresse sans que personne dont c’est la langue les ait relues."
        ],
        img: ""
      }
    ]
  },
  blogPost6: {
    title: "Pic Collage Maker, tout dans l’onglet",
    title2:
      "Pas de serveur, pas de compte, et une détection de visage qui ne trouve jamais plus d’un visage par photo. Ce que l’app faisait au 12 septembre, revérifié.",
    sections: [
      {
        title: "Coupez le réseau, puis rechargez",
        paragraphs: [
          "Si vous avez un navigateur sous la main, ouvrez <em>sashimee.github.io/Pic-Collage-Maker</em>, laissez passer quelques secondes après l’apparition de la galerie de mises en page, puis coupez le réseau et rechargez la page. Elle revient comme si de rien n’était. Le 8 novembre, j’ai fait l’essai dans un Chromium sans écran, et ces quelques secondes comptent : coupé dès que la galerie s’affiche, le rechargement tombe sur la page d’erreur du navigateur, parce que le service worker n’a pas encore pris la main ; cinq secondes plus tard, la galerie se rouvre hors ligne. Je n’ai pas refait l’essai en mode avion sur un vrai téléphone pour cet article (c’est pourtant le test le plus simple de tous).",
          "Pic Collage Maker fabrique des collages photo et les retouche, sans serveur et sans compte. Je l’ai commencé le 1<sup>er</sup> juillet au soir avec Claude Code, et le premier éditeur posait déjà photos, textes, autocollants, grilles et filtres. Au 12 septembre, la branche principale comptait 247 commits, dont 235 en juillet ; ceux de septembre rangent le dépôt et suivent son changement de nom, publié vers 0 h 40 dans la nuit du 11 au 12. Le commit de la première version de cet article date de 0 h 54, l’adresse ci-dessus avait donc un quart d’heure. (L’après-midi du 26 juillet, le code d’un jeu de foot en 3D a vécu 68 minutes dans ce même dépôt, avant de partir dans le sien : c’est Royaume Foot, dont parle un autre article de ce blog.)",
          "Tout se passe dans l’onglet : React 19, Vite et TypeScript, Konva pour le canevas, six langues, un thème clair et un sombre. La planche fait 1080 × 1350 par défaut, et chaque élément y est rangé en unités de planche plutôt qu’en pixels d’écran, si bien que le zoom du moment ne change rien au fichier exporté. Les photos, les projets enregistrés et l’historique des versions dorment dans IndexedDB, la base de données du navigateur. Le <em>README</em> en tire la conséquence sans détour : vider les données du site efface les projets, et il n’en existe aucune autre copie.",
          "Au 12 septembre, deux choses parlaient quand même au réseau. Toutes les 45 minutes, et chaque fois qu’on revenait sur l’onglet, l’app relisait <em>version.json</em> sur sa propre origine, et si l’empreinte qu’elle y trouvait différait de celle de la page ouverte, elle rechargeait la page d’elle-même, sans rien demander. Le 8 novembre, ce fichier portait encore l’empreinte <em>9ba5bec8</em>, celle du dernier commit de septembre. L’autre était un compteur de visites anonyme et sans cookie, que l’app ne chargeait pas du tout si le navigateur envoyait <em>Do Not Track</em> ou <em>Global Privacy Control</em> : le signal était lu avant que le script soit demandé."
        ],
        img: ""
      },
      {
        title: "Cinquante-six mises en page avant la première photo",
        paragraphs: [
          "L’app s’ouvre sur la galerie. Au 12 septembre, elle proposait 56 mises en page, d’une à seize photos : 17 classiques, 17 éditoriales, 11 pour les réseaux sociaux et 11 « créatives », avec des ronds et des losanges. On en choisit une, puis on y verse ses photos. J’ai pensé à quelqu’un qui venait seulement assembler les photos d’un week-end et n’avait pas envie de composer une page : choisir une grille l’en dispensait.",
          "Une case est à part : la mise en page qu’on dessine soi-même. Un trait tiré à travers une zone la coupe en deux, même en biais, et une boucle fermée l’arrondit ou pose une zone ronde par-dessus. Ce mode n’a vraiment marché qu’avec un commit du 27 juillet qui l’annonce en toutes lettres. Jusque-là, un trait qui débordait de la planche, ce qui est la façon naturelle de la couper d’un bord à l’autre, était tronqué ou perdu, et rien ne le signalait.",
          "Regardez l’illustration ci-dessous : sous chaque grille, il est écrit « 1 photos », « 2 photos ». Le libellé prend le dernier mot de la traduction d’« Ajouter des photos ». En français et en anglais, cela donne un pluriel de trop ; en allemand, où le bouton dit « Fotos hinzufügen », la galerie affiche « 3 hinzufügen », c’est-à-dire « 3 ajouter ». Le code date du 21 juillet, et le site le montrait toujours le 8 novembre, quand je l’ai ouvert avec un navigateur réglé en allemand."
        ],
        img: "mises-en-page"
      },
      {
        title: "Des projets qui revenaient sans leurs photos",
        paragraphs: [
          "Le défaut le plus sournois de l’été tient à une adresse. Un élément photo affiche ses pixels par une URL <em>blob:</em>, une poignée vers le document ouvert qui meurt au rechargement ; les octets, eux, sont rangés dans IndexedDB sous un identifiant de photo. L’enregistrement automatique d’<em>App.tsx</em> le savait depuis le début : il retirait ces adresses avant d’écrire et les reconstruisait au retour.",
          "L’enregistrement des projets, arrivé le 19 juillet, et l’historique des versions, arrivé le 21, ne le savaient pas. Ils stockaient les éléments tels quels. Dans la même session, les vieilles adresses répondaient encore et tout semblait juste ; après un redémarrage, un projet rouvert gardait sa mise en page et revenait sans une seule photo. La correction date du 28 juillet, et son commit rectifie aussi ce que l’agent m’avait affirmé à l’étape d’avant : l’historique enregistrait bien des versions, mais les restaurer ne servait à rien après un rechargement.",
          "Quinze heures plus tard, on l’a retrouvé sur le fond de planche, une porte que personne n’avait regardée. Le fond n’est pas un élément, et les deux fonctions qui retirent puis reconstruisent les adresses ne parcourent que les éléments : un fond en photo n’avait donc jamais survécu au rechargement. C’était même pire, puisque le sélecteur de fond ne gardait que l’adresse. Les octets n’arrivaient jamais dans IndexedDB, et il n’y avait rien à reconstruire.",
          "Le même matin, trois minutes et demie après la première correction, un autre commit avouait que tous les exports utilisaient l’aperçu de 1080 pixels au lieu de la photo d’origine. Un drapeau devait basculer les photos en pleine résolution le temps de l’export, mais il était posé, lu et retiré en trois instructions consécutives, et React n’a aucune occasion de redessiner entre les trois. Comme la planche s’exporte au double de sa taille, 2160 × 2700, chaque export agrandissait une copie à moitié définie. Rien ne plantait, les images étaient seulement plus molles qu’elles n’auraient dû.",
          "Le guide du projet, <em>CLAUDE.md</em>, en a gardé deux règles : partout où l’on enregistre des pixels, l’adresse <em>blob:</em> est retirée à l’écriture et reconstruite depuis IndexedDB à la lecture, et la persistance se teste avec un vrai rechargement de page. Le test de bout en bout qui s’en charge ne peut plus rien importer une fois la page rechargée, puisque les modules et les références React ont disparu avec elle. Il passe donc par deux poignées que seule la construction de développement expose, <em>window.__projects</em> et <em>window.__versions</em>, ajoutées dans le même commit. D’après son message, les deux nouveaux cas échouaient sur l’ancien code ; je ne l’ai pas rejoué."
        ],
        img: "export"
      },
      {
        title: "Une détection de visage qui s’arrête à un",
        paragraphs: [
          "Le dossier <em>src/ai</em> comptait au 12 septembre sept fichiers et 985 lignes, et aucun ne télécharge de modèle. L’amélioration automatique corrige les pixels sur un canevas. Le détourage échantillonne une bordure de vingt pixels autour de l’image, en déduit la couleur du fond, puis remplit vers l’intérieur tout ce qui s’en approche ; son en-tête reconnaît qu’il marche surtout sur un fond blanc, gris ou uni. Des trois « styles », seul le croquis passe par une convolution, pour faire ressortir les contours ; la peinture à l’huile garde autour de chaque pixel la teinte la plus fréquente, et le pop art réduit chaque couleur à quelques niveaux avant de pousser la saturation.",
          "Mon préféré reste la détection de visage. Son commentaire d’en-tête promet des zones claires en forme d’ovale dans le haut de l’image ; au 12 septembre, le code faisait plus simple. Il prélevait des pixels dans une bande allant de 10 à 70 % de la hauteur et de 20 à 80 % de la largeur, gardait ceux dont le rouge, le vert et le bleu passaient une règle simple de couleur de peau, calculait leur centre de gravité et y posait une boîte dont la taille ne dépendait que des dimensions de l’image. Le recadrage intelligent s’en servait pour centrer la photo, et se rabattait sur un recadrage au centre quand elle ne trouvait rien. Je ne l’ai pas essayée sur le chat blanc de l’illustration précédente, et je ne suis pas certain de vouloir savoir.",
          "Les suggestions de légende s’en servaient aussi, pour compter les visages. Or la fonction rendait zéro boîte ou une, jamais davantage. Les légendes prévues pour un groupe, et le « Besties for life » réservé aux photos d’au moins trois visages, ne pouvaient donc jamais apparaître : toute photo, celle d’une bande d’amis comprise, recevait les légendes d’une personne seule.",
          "Le septième fichier ne sert à rien. Le 21 juillet, un plan de travail versé au dépôt demandait de brancher les modules sur l’interface, et pour <em>healTool.ts</em>, un tampon de duplication, d’ajouter un mode « Heal » au panneau de dessin. Les six autres ont trouvé leur place ; celui-là n’a jamais été importé et ne figure pas dans la construction publiée. La première version de cet article le comptait pourtant parmi les fonctions de l’app, sous le nom de « correcteur localisé ». Au 8 novembre, ses 98 lignes sont toujours là, et personne ne les appelle.",
          "Un modèle de segmentation aurait mieux détouré. Il aurait aussi fallu le télécharger au premier appui sur le bouton, quelques mégaoctets au moins (je n’en ai pas mesuré un en particulier), dans une app dont tout l’argument est que rien n’a besoin de voyager. Je préfère de l’arithmétique qui réussit les photos faciles, surtout quand son en-tête le reconnaît comme celui du détourage, et je comprends qu’on trouve le mot « IA » un peu large pour ce dossier."
        ],
        img: ""
      },
      {
        title: "Ce que le premier chargement ne télécharge pas",
        paragraphs: [
          "Le 8 novembre, j’ai chargé l’app publiée dans ce même Chromium sans écran, cache coupé, fenêtre de 1280 × 800 : 20 requêtes et 346 764 octets transférés, en-têtes compris, dont 4 794 pour le compteur de visites. Le HTML, les quatre scripts qu’il appelle et la feuille de style en font 229 034 ; Konva arrive juste après, dans un fragment de 54 570 octets. Les trois graisses de Poppins pèsent 23 700 octets sur le disque. Elles sont servies par le site lui-même depuis le 28 juillet ; avant, un lien Google Fonts plaçait une origine de plus devant le premier rendu, et aurait rendu faux ce que j’écris plus haut sur le réseau.",
          "La dépendance la plus lourde n’en fait pas partie. L’écrivain de PDF pèse 421 184 octets bruts et 176 234 compressés, la moitié du premier chargement à lui seul, et il n’est demandé qu’au premier export en PDF. L’écrivain d’archives ZIP, 28 517 octets compressés, attend de la même façon un export par lot. La première version de cet article donnait 279 126 octets pour « les quatre scripts et la feuille de style », et soupçonnait le serveur de servir autre chose que ma construction locale. Le 8 novembre, ces cinq fichiers font 226 594 octets, à quelques kilo-octets de ce qu’annonce une construction locale du même commit, et je ne sais plus ce que j’avais compté en septembre.",
          "Le reste se joue à quelques dizaines de kilo-octets. Un commit de la nuit du 28 au 29 juillet a trouvé cinq composants qui importaient la bibliothèque d’animation par la mauvaise porte, ce qui défaisait son élagage ; les convertir a fait passer le fragment d’interface chargé d’emblée de 150,9 à 104,7 ko. Le même commit a découvert que <em>prefers-reduced-motion</em> n’atteignait aucune animation de l’app, parce que la règle CSS censée s’en charger ne touche pas une bibliothèque qui écrit ses transformations en JavaScript. Les animations à ressort tournaient donc à pleine amplitude pour ceux qui avaient demandé moins de mouvement à leur système."
        ],
        img: ""
      },
      {
        title: "Les calques, au doigt",
        paragraphs: [
          "Au 12 septembre, la suite comptait 286 tests unitaires dans 23 fichiers et 78 tests de bout en bout dans 15 fichiers Playwright. Je les ai recomptés le 8 novembre sur le commit publié, en rejouant Vitest (tous verts) et en listant les scénarios Playwright sans les lancer. Le canevas est un seul élément <em>&lt;canvas&gt;</em>, et le DOM ne montre rien de ce qu’il contient : les tests passent par <em>window.__editor</em> et par <em>__boardRect()</em>, qui donne la position de la planche à l’écran.",
          "Le panneau des calques, à droite sur l’illustration, a eu un défaut double. Les lignes se déplaçaient par le glisser-déposer HTML, qui ne se déclenche pas au toucher sur iOS ni sur Android : sur un téléphone, la poignée avait l’air saisissable et ne faisait rien. Sur ordinateur, où le geste marchait, les calques partaient dans le mauvais sens, parce que la liste affiche le calque du dessus en premier et que le geste ne l’avait pas pris en compte. Le correctif du 28 juillet, qui recentre aussi la planche pendant le zoom, passe aux événements de pointeur, ajoute un repère de dépose et un chemin au clavier ; ses cinq tests, deux sur le zoom et trois sur les calques, échouaient tous sur l’ancien code, toujours d’après le commit.",
          "Repris pour la bande de pages sous la planche, le même geste a buté sur autre chose. Appuyer sur une image lance le glisser d’image du navigateur, qui émet <em>pointercancel</em> et coupe le geste après un mouvement environ, si bien que le réordonnancement des pages ne faisait rien, sans la moindre erreur. La première version de cet article disait que la suite de tests l’avait attrapé. Le commit raconte autre chose : le défaut a été trouvé pendant la construction de la bande, avant sa livraison, et réglé en mettant l’attribut <em>draggable</em> des vignettes à faux, avec un test qui échoue si on le retire.",
          "Le 11 septembre, deux tickets sont restés ouverts. Chaque raccourci clavier se déclenchait deux fois, parce que deux écouteurs de touches tournaient en parallèle (n° 3), et le scénario des mises en page dessinées échouait environ une fois sur deux, sur un test différent à chaque fois (n° 4). Le même jour, la barrière de performance Lighthouse de l’intégration continue est passée de 0,70 à 0,75, pour une médiane de 0,80 sur les sept mesures de son dernier passage. Au 8 novembre, les correctifs des deux tickets et du « 1 photos » attendent sur la branche de développement avec deux jours de travail d’octobre, et le site sert toujours la construction du 12 septembre.",
          "La première version de cet article finissait sur un conseil : passer par « Enregistrer sous .piccollage » dans le menu d’export, parce que le fichier embarquait les photos. En relisant le code pour cette réécriture, j’ai trouvé qu’il n’en embarquait aucune. Au 12 septembre, la fonction qui écrit ce fichier demandait chaque photo à IndexedDB sous son identifiant nu, alors que l’import les range sous trois clés suffixées (l’original, l’aperçu, la vignette) et le fond sous une quatrième ; elle ne trouvait rien, et le document partait avec les adresses <em>blob:</em> de la session, celles-là mêmes qui avaient vidé les projets en juillet. D’après le ticket ouvert le 7 octobre (n° 137), un tel fichier rouvert ailleurs, ou après un nettoyage du navigateur, rend une planche vide ; je ne l’ai pas reproduit. La correction est arrivée sur la branche de développement le soir même, et le site publié ne l’a pas. D’ici là, un collage ne sort du navigateur avec ses photos qu’une fois exporté en image, en PNG, en JPG ou en PDF."
        ],
        img: "calques"
      }
    ]
  },
  blogPost5: {
    title: "Un mètre soixante de gentillesse",
    title2:
      "Dans Royaume Foot, un tir qui frôle le poteau est ramené dans le but sans qu’on le voie. Un test y veille. Il n’a rien vu de la coupe impossible à gagner.",
    sections: [
      {
        title: "Un tir rattrapé à 1,6 unité du poteau",
        paragraphs: [
          "Dans le fichier <em>constants.ts</em> de Royaume Foot, il y a une valeur qui résume le jeu mieux que sa page d’accueil : <em>outerBand: 1.6</em>. Un tir dont on prévoit qu’il passera à moins de 1,6 unité à l’extérieur d’un poteau est rabattu vers l’intérieur du but, visé aux 78 % de sa demi-largeur. L’unité du terrain vaut à peu près un mètre, d’après le même fichier. Le commentaire au-dessus parle de la gentillesse la plus importante du jeu, celle qui change un tir raté de peu en but sans que l’enfant sente le coup de pouce.",
          "Royaume Foot est un jeu de football en 3D pour les enfants de six ou sept ans, qui tourne entièrement dans le navigateur. Je l’ai commencé avec Claude Code un dimanche, le 26 juillet : douze commits en un peu moins de six heures, et le soir même un enfant y jouait. La première version de cet article date du 8 septembre, cinquante et une minutes après le commit qui a donné au jeu sa propre adresse. En la reprenant le 8 novembre, j’ai refait chaque chiffre à la source : deux phrases étaient fausses, et deux autres ne se prouvent plus.",
          "Tout se joue d’un seul geste. On pose le doigt, on glisse vers le but, on lâche. La première version disait que l’enfant comprenait ce geste en quatre secondes ; je ne retrouve ce chiffre nulle part, et je le retire. La lecture évidente d’un glissement prend son angle, comme un lance-pierre, et un tir appuyé devient du même coup un tir de travers ; or à six ans, on glisse avec enthousiasme. Le jeu lit donc les deux axes à part : l’horizontale vise, la verticale dose, et l’élan vers le haut est borné pour que même le tir le plus rageur passe sous la barre, à 3,2 unités.",
          "La première des phrases fausses est là. J’avais écrit que l’angle le plus large qu’un geste puisse produire était plus étroit que le but, et c’est l’inverse. Le ballon part à 15,6 unités de la ligne, d’où chaque poteau se trouve à 15,1° du centre ; un glissement franchement latéral part à 0,3 radian, soit 17,2°, donc à côté. Il retombe dans la bande de rattrapage, dont le bord est vers 20,4°, et c’est elle qui le ramène. (Le commentaire du code annonce « ~20,6° » pour ces 0,3 radian, ce qui décrit plutôt le bord de la bande ; je ne l’avais pas relevé en septembre.) Pour l’enfant, rien ne change : le ballon ne se perd jamais sur les côtés."
        ],
        img: "geste"
      },
      {
        title: "667 tirs en huit millisecondes",
        paragraphs: [
          "Ce qui tient ces réglages s’appelle <em>balance.test.ts</em>. Le fichier simule un téléphone de 390 × 844 pixels et y balaie tous les glissements qu’un enfant peut plausiblement faire : de 140 pixels à gauche à 140 à droite par pas de 10, de 60 à 500 pixels vers le haut par pas de 20. Cela fait 29 × 23, soit 667 tirs, joués chacun jusqu’à la ligne avec la vraie physique et le vrai gardien, qui n’est jamais au même endroit d’un tir à l’autre.",
          "Les assertions portent sur la distribution, jamais sur un tir en particulier. Aucun ne part à côté ni au-dessus, tous atteignent la ligne, entre 60 et 95 % finissent au fond, et le gardien en arrête plus d’un sur vingt, pour qu’il vaille encore la peine de le contourner. Une manche parfaite de cinq buts doit rester entre une chance sur dix et six sur dix. Les couronnes accrochées dans le filet, qui rapportent un bonus, doivent être touchées par 10 à 70 % des tirs.",
          "Ces bornes ne disent pas où le jeu se situe vraiment. Le 8 novembre, j’ai rejoué le balayage hors du dépôt, sur le code de <em>main</em> : 543 buts et 124 arrêts sur 667, soit 81 %, aucun tir à côté, 271 couronnes touchées. Une manche parfaite sort un peu plus d’une fois sur trois (35,8 %). Le tout prend huit millisecondes.",
          "J’ai ensuite remis l’angle maximal à 0,55 radian, la valeur que <em>constants.ts</em> décrit comme le plus gros défaut de difficulté qu’ait eu le jeu. Sur les mêmes 667 tirs, 414 partent à côté, et il ne reste que 205 buts. La manche parfaite tombe à 0,27 %, à peu près une sur 365. Trois des sept tests passent au rouge.",
          "Comment ce défaut a été trouvé, je ne peux pas le dire. Il est déjà corrigé dans le tout premier commit, et l’historique commence après. La première version racontait aussi qu’un balayage l’avait vu en moins d’une seconde là où mes propres parties n’avaient rien remarqué. C’est plausible, mais je n’en trouve aucune trace, alors je la retire."
        ],
        img: ""
      },
      {
        title: "La gardienne a son propre enfant simulé",
        paragraphs: [
          "Ce test bloquait déjà la publication le premier jour. Le 26 juillet, le jeu se déployait depuis l’intégration continue, qui jouait <em>npm test</em> avant de publier, et un test rouge arrêtait tout. Le 8 septembre, le déploiement est passé hors de la CI, et la vérification a suivi dans l’image : elle se construit avec <em>npm run lint &amp;&amp; npm test &amp;&amp; npm run build</em>, dans une seule instruction du <em>Dockerfile</em>, si bien qu’un réglage qui rendrait le jeu méchant ne produit pas d’image et ne laisse rien à déployer. Le commit de ce changement précise que, de tous les tests, c’est le harnais de difficulté qui compte.",
          "La seconde phrase fausse concerne les autres mini-jeux. J’avais écrit qu’aucun n’avait de balayage de sa difficulté ; deux en avaient un, et depuis le 26 juillet. Dans le mode gardienne, l’enfant garde les buts et doit arrêter les tirs d’une créature. Le test y simule un enfant qui reste planté un moment, puis file vers la cible à pleine vitesse, sur 200 tirs : avec un quart de seconde de réaction, il doit en arrêter plus de 90 %, avec 1,2 seconde plus de la moitié, et avec 1,7 seconde il doit en laisser passer plus d’un sur dix. La course aux étoiles a le même genre de test. Au 8 novembre, seul le jeu des tours, arrivé le 8 septembre, se contentait de vérifier que trois étoiles restaient atteignables dans une manche.",
          "Ce mode ne tient que parce qu’il annonce ses tirs. Un anneau apparaît sur la ligne de but une seconde avant la frappe, puis le ballon met 0,85 seconde à arriver. Son vol n’est pas simulé : <em>ballPosAt()</em> calcule d’avance la trajectoire qui le pose exactement sur l’anneau, à l’instant annoncé, et un test au nom sans détour, <em>the ring must not lie</em>, le vérifie."
        ],
        img: "gardienne"
      },
      {
        title: "Le soir du 26 juillet, la garde-robe a cédé",
        paragraphs: [
          "Le onzième commit de ce premier dimanche n’ajoute pas une ligne de code. Il note dans le plan qu’un enfant a joué au jeu et l’adore, et que c’est la première preuve que le réglage est bon, puisque jusque-là tout reposait sur des harnais qui simulent un enfant. Le plan se laisse même une consigne pour la séance suivante : savoir que ça marche est un bon signal, savoir où l’enfant a bloqué en serait un meilleur.",
          "Le jeu lui-même a tenu. Ce qui a cédé, c’est la garde-robe, l’écran où l’on habille son personnage avec ce que les étoiles ont débloqué. Elle tenait en une longue colonne qui ne montrait pas qu’elle continuait plus bas, si bien que tout ce qui se trouvait sous le bord de l’écran n’existait pas. Princesses et chevaliers, mélangés dans la même grille, faisaient un seul tas.",
          "Le commit suivant arrive huit minutes plus tard. Il apporte des onglets, une section par type de personnage, une liste qui estompe son bord bas et fait flotter une flèche tant qu’il reste à voir, et dix ballons redessinés en 512 pixels au lieu de 256, motifs gardés sur la bande du milieu parce qu’une sphère étire tout ce qui approche de ses pôles. Il ajoute aussi de quoi tout recommencer, car redécouvrir les déblocages fait partie du plaisir. La confirmation occupe tout l’écran, avec le grand bouton vert pour le choix prudent : à six ans, on appuie partout, et sa première version, posée dans la page, finissait sous le bord avec ses boutons coupés.",
          "À la publication, la garde-robe comptait 32 choses à débloquer : six princesses, quatre chevaliers, dix ballons, quatre terrains, quatre mascottes et quatre gardiens. Les étoiles y sont des paliers, jamais une monnaie, parce qu’hésiter entre économiser et dépenser est une corvée à cet âge. Le commentaire de <em>roster.test.ts</em> en donne la raison : verrouiller tous les chevaliers derrière des étoiles dirait à un enfant qui en veut un que le jeu n’est pas encore pour lui. Le test exige donc qu’un personnage de chaque type, un terrain, une mascotte et un gardien soient libres dès le premier lancement."
        ],
        img: "garde-robe"
      },
      {
        title: "La coupe qu’on ne pouvait pas gagner",
        paragraphs: [
          "La coupe du Royaume enchaîne les quatre mini-jeux, dans l’ordre tir, gardienne, course et tours, et paie un bonus à qui va au bout. Elle est arrivée avec le jeu des tours, dans un commit du 8 septembre à 1 h 02. Le même jour à 7 h 52, six heures après le commit de la première version de cet article, un autre commit annonce qu’on ne pouvait pas la gagner. Six heures cinquante séparent les deux ; combien de temps la version cassée est restée en ligne, je ne le sais pas, parce que je n’ai pas l’heure de mise en production du correctif.",
          "Pour ne pas donner deux fois les étoiles d’une manche, l’écran de jeu garde un drapeau, réarmé chaque fois que le compteur de tirs revient à zéro. Or la course ne compte pas de tirs, elle se termine sur un chrono, et son compteur reste à zéro de bout en bout. En passant de la course aux tours, il n’avait donc pas bougé, le drapeau ne s’était pas réarmé, et la dernière manche ne pouvait pas finir : ni étoiles, ni résultat, ni trophée. Deux courses d’affilée ne se terminaient pas non plus, et c’était vrai depuis le 26 juillet sans que personne ne tombe dessus.",
          "Le second défaut aurait suffi à lui seul. Dans <em>App.tsx</em>, les écrans s’affichaient par une suite de conditions en <em>&amp;&amp;</em>, et celui du trophée n’y figurait pas : même une coupe menée à terme démontait tout et laissait l’enfant devant une page vide, au moment précis où il gagnait. Depuis ce commit, c’est un <em>switch</em> exhaustif, dont le cas par défaut est typé <em>never</em>, si bien qu’un écran oublié devient une erreur de compilation. Le même commit redresse les tours reconstruites, qui revenaient penchées parce que leur inclinaison s’additionnait d’une partie à l’autre.",
          "Les 667 tirs n’y voyaient rien, puisqu’ils jugent des tirs et jamais une fin de manche. Le commit le reconnaît en une phrase : les deux défauts ont été trouvés en jouant, et c’était la seule façon qu’ils avaient de sortir. Le test ajouté ce jour-là joue les quatre manches jusqu’au trophée dans un vrai navigateur. Il est lent, car les deux défauts n’apparaissent qu’après trois manches complètes."
        ],
        img: "tours"
      },
      {
        title: "Pas un seul fichier de son",
        paragraphs: [
          "Une manche ratée se termine quand même sur l’écran des étoiles. <em>starsFor()</em> en donne une pour zéro but, deux à partir de trois buts, trois pour cinq buts, ou dès que buts et couronnes en font six ensemble, et ne rend jamais zéro. Un arrêt du gardien s’accompagne d’un son que j’aime lire dans le code : deux sinusoïdes, la première qui descend de 420 à 300 hertz, la seconde qui remonte de 330 à 400, pour que l’arrêt finisse sur une note qui monte.",
          "Ce son n’est pas un fichier, aucun ne l’est. Tout est synthétisé à la volée en Web Audio ; l’herbe, le filet et les motifs des ballons sont peints sur un canevas au démarrage, et les personnages sont assemblés en cônes, en sphères et en capsules. Le dépôt ne contient aucun modèle 3D. Ses seules images sont cinq icônes, 9 388 octets en tout : un <em>favicon.svg</em> écrit à la main, et quatre PNG qu’un script sans dépendance tire de ses coordonnées, en assemblant lui-même les fichiers avec le <em>zlib</em> de Node.",
          "Rien de tout cela ne rend la page légère. Le 8 novembre, <em>foot.bas.lu</em> transférait 333 305 octets compressés pour le HTML, le CSS et le JavaScript, hors service worker, dont 181 703 pour three.js, soit 55 %. J’ai reconstruit <em>main</em> à côté pour comparer, et le JavaScript servi était le même, octet pour octet. Le plan visait moins de 700 Ko ; il avait écarté un moteur physique, Rapier, parce qu’environ un mégaoctet de WebAssembly pour faire rebondir une sphère sur un plan, c’était cher payé.",
          "Le jeu s’installe sur un écran d’accueil et se lance sans réseau, son service worker préchargeant tout, three.js compris. Au 8 novembre, le serveur demandait en revanche au navigateur de revalider le fichier de ce service worker à chaque visite, sans quoi un enfant resterait coincé sur la version installée le premier jour, quoi qu’on publie ensuite.",
          "Ce que je ne saurai pas, c’est comment on y joue. Le jeu n’a pas de compte, son code ne contient aucune mesure d’audience, et la progression reste dans le navigateur. Ce que j’en sais tient en deux séances notées dans le plan, le 26 juillet et le 10 septembre, et en quelques autres que racontent les commits, comme celle que cite un commit du 15 septembre. Au 8 novembre, trois commits du 17 septembre attendaient sur la branche de développement sans avoir été publiés, et l’article suivant les raconte. Si quelqu’un, chez vous, appuie un jour sur « Tout recommencer », je n’en saurai rien."
        ],
        img: "encore"
      }
    ]
  },
  blogPost4: {
    title: "Vingt-sept mégaoctets de mon propre argument",
    title2:
      "Ce site plaide pour un code plus sobre, et il embarquait vingt-sept mégaoctets d’images. En le corrigeant, j’ai même publié un chiffre faux.",
    sections: [
      {
        title: "Le 15 août, entre 21 h 07 et 23 h 59",
        paragraphs: [
          "Le 15 août 2026 à 21 h 07, j’ai fait passer ce site à la version actuelle de Quasar, le cadriciel sur lequel il tourne. À 21 h 38, un deuxième commit refaisait presque tout le reste. À 23 h 59, un troisième défaisait une bonne partie du deuxième. Je pensais passer la soirée sur une mise à jour technique.",
          "Le message de 21 h 38 signale une correction faite en passant : l’unique article du blog n’affichait que son titre. La page lisait ses sections avec une fonction qui rend une chaîne vide quand on lui donne un tableau, et rien ne s’en plaignait. Ce texte de juillet 2023 parlait du coût énergétique du code dans la fintech. Je l’ai repris le 8 novembre, et il dit maintenant que ce sont les machines qui consomment, et que le code décide combien il en faut. Ses six photos, 13 254 631 octets à elles seules, attendaient dans le dossier public un corps d’article qui ne s’affichait pas (je n’ai pas cherché depuis quand).",
          "La première version de cet article date du 7 septembre. En la reprenant le 8 novembre, j’ai recompté chaque chiffre dans le dépôt, qui est public, et trois de ceux que j’avais publiés étaient faux. Je les corrige là où ils tombent, et ce qui a changé entre-temps porte sa date."
        ],
        img: ""
      },
      {
        title: "Trente-neuf mégaoctets, de mémoire",
        paragraphs: [
          "Le commit de 21 h 38 annonçait des images passées de 39 Mo à 872 Ko. J’ai recopié ces deux nombres dans le README, puis dans les consignes du dépôt, sans les recompter. C’est en voulant les citer ici, en septembre, que je suis allé les mesurer, et aucun des deux ne tenait.",
          "Juste avant la refonte, le site embarquait 23 images en dehors des démos de projets, pour 27 430 278 octets. Dix-sept ont été converties en WebP et sont passées de 27 369 166 à 905 298 octets. Les six autres, quatre icônes de favori, le logo et l’image d’aperçu pour les réseaux sociaux, sont restées en PNG. Je ne sais pas d’où sortait le 39 : en comptant aussi les démos, on arrive à 42,6 Mo, ce qui ne colle pas davantage.",
          "En refaisant ce compte en novembre, j’ai trouvé une erreur dans la correction elle-même. J’avais écrit que les images avaient gardé leurs dimensions, et c’est faux. Les photos de l’article sur la fintech, larges de 6 334 pixels pour la plus grande, sont descendues à 1 200, et les captures, larges de 1 900 à 2 500 pixels, à 1 000. Le nombre de pixels a été divisé par 9,4 et le poids par 30 : l’encodage n’explique donc qu’un facteur trois environ. La seule image gardée à sa taille le confirme, une infographie de 800 × 2 000 pixels passée de 211 220 à 77 698 octets.",
          "La photo d’ouverture de l’article sur la fintech montre bien l’écart. Elle faisait 5 284 × 3 522 pixels et 2 794 288 octets, pour un cadre que la page limite à 180 pixels de haut. Elle fait aujourd’hui 1 200 × 800 pixels et 17 888 octets, cent cinquante-six fois moins, et c’est encore plus que ce que l’écran en montre. Le README et les consignes portent le bon chiffre depuis le 8 septembre."
        ],
        img: ""
      },
      {
        title: "Les polices, que j’avais mal comptées",
        paragraphs: [
          "La version de septembre disait que le site envoyait cinq graisses de Lexend et la police Ubuntu à chaque premier visiteur, soit 696 052 octets. Ce nombre est juste, mais il compte autre chose : ce que la refonte a supprimé du dépôt. Le dépôt contenait sept fichiers Lexend, et la feuille de style n’en déclarait qu’un, avec Ubuntu, soit 397 628 octets au format TTF. Une règle imposait Ubuntu à tous les éléments, et je n’ai pas vérifié page par page lequel des deux le navigateur téléchargeait vraiment.",
          "Après la refonte, il restait trois graisses de Lexend pour les titres, 302 216 octets, et le texte courant passait sur les polices déjà installées sur l’appareil du lecteur. Depuis le 8 septembre, ces trois fichiers sont en WOFF2 et pèsent 116 240 octets ensemble.",
          "Le même jour sont parties deux polices d’icônes, encore là le 7 septembre. Le site les chargeait pour trente-huit glyphes, et le commit qui les retire estime leur poids à 470 Ko environ ; c’est une estimation, et je ne l’ai pas refaite. Les trente-huit icônes sont désormais des tracés SVG, rangés dans un fichier source de 29 089 octets."
        ],
        img: ""
      },
      {
        title: "Quatre-vingt-dix-huit animations, deux utilisées",
        paragraphs: [
          "L’ancien site déclarait toutes les animations d’animate.css livrées avec Quasar : 98 animations, 29 617 octets de CSS. Il en utilisait deux, une entrée par le bas sur la mise en page principale et une pulsation sur la page des projets. (J’en avais compté quatre en septembre, en lisant trop vite.)",
          "Elles ont été remplacées par un seul fichier de 54 lignes. Il guette l’entrée d’un élément dans l’écran et lui ajoute une classe, et quelques images clés en CSS font le reste. Quand le lecteur a demandé à son système de réduire les animations, rien ne bouge.",
          "Le détail qui compte est ailleurs : les éléments ne sont cachés que si le script a d’abord posé une classe sur la page. S’il échoue, ou s’il arrive après tout le reste, tout reste visible, et aucun contenu n’a besoin de l’animation pour apparaître."
        ],
        img: ""
      },
      {
        title: "Le premier dessin a tenu deux heures vingt et une",
        paragraphs: [
          "Le commit de 21 h 38 donnait à l’accueil un grand bandeau au dégradé animé. Celui de 23 h 59 le retirait, et son message dit pourquoi : le site « défendait le green coding avec l’habillage d’un template SaaS », et « la forme ne disait rien du propos ». À la place sont venus une encre sombre sur un papier chaud, des filets d’un pixel, Lexend en grand face à des mentions en chasse fixe, et un seul accent vert acide, jamais employé comme couleur de texte.",
          "Ces choix vivent en un seul endroit, une feuille de style qui déclare une fois chaque couleur, chaque rayon, chaque ombre et chaque taille de texte. Le thème sombre ne fait que redéfinir ces valeurs, et aucune composante n’a le droit d’écrire une couleur à la main. C’est ce que j’appelais un budget de design : une liste fermée de valeurs, où chaque ajout se voit dans le diff. L’échelle typographique allait de <em>--step--1</em> à <em>--step-6</em> en septembre ; un cran plus petit, <em>--step--2</em>, s’y est ajouté depuis, et c’est le seul."
        ],
        img: ""
      },
      {
        title: "Rien ne pèse le résultat",
        paragraphs: [
          "Les consignes du dépôt disent qu’un PNG déposé dans le dossier des captures annule ce travail sans que rien ne le signale. C’est toujours vrai le 8 novembre. Les tests vérifient que chaque capture de projet et chaque illustration d’article existe en WebP, et l’intégration continue construit le site. Rien n’en mesure le poids : une capture WebP de trois mégaoctets passerait sans un mot.",
          "Le reste du ménage a suivi la première version de cet article. Le 8 septembre, les démos des projets, affichées dans un cadre sur leur propre page, sont passées de 15 207 015 à 1 376 401 octets. Une seule démo pesait 11 863 536 octets, dont trois photos que plus rien n’affichait. Le 16 septembre, Font Awesome a quitté les trois démos qui le chargeaient encore : 500 746 octets retirés et 7 311 ajoutés, pour sept glyphes.",
          "Le même jour, j’ai retiré la seconde copie de la couverture de cet article, repérée le 8 : elle était livrée deux fois, 31 540 octets dans le code et autant dans le dossier public. Il reste un seul PNG en dehors des icônes de favori, l’image d’aperçu pour les réseaux sociaux, qui pèse 31 237 octets. Je n’ai pas vérifié si toutes les messageries accepteraient un WebP à sa place.",
          "Les démos chargent encore Bootstrap, jQuery et des polices depuis des serveurs tiers, et je n’ai pas décidé si je les réécris ou si je les déclare archivées. L’intégration continue n’a toujours aucun budget de poids. Le prochain chiffre de ce genre finira donc comme celui du 15 août, écrit dans un message de commit puis recopié, jusqu’à ce que quelqu’un refasse le compte à la main."
        ],
        img: ""
      }
    ]
  },
  blogPost3: {
    title: "Mon humeur dit « Test » depuis le 28 août",
    title2:
      "<strong>Aura</strong> promet un aperçu toujours à jour. La première version de cet article promettait aussi une clé effacée après trois jours, qui ne l’était pas.",
    sections: [
      {
        title: "Dix semaines sur la même carte",
        paragraphs: [
          "Le 8 novembre, j’ai demandé ma propre page à Aura en me faisant passer pour WhatsApp. La réponse tient en 1 011 octets, et l’image d’aperçu qu’elle annonce s’appelle <em>ec85c5dd7795cabd.png</em>. C’est exactement l’adresse que citait la première version de cet article, publiée le 28 août : en dix semaines, mon humeur publique n’a pas changé une fois. Elle dit « Test ».",
          "Pour ceux qui ne l’ont pas vu passer, Aura est une adresse permanente, <em>mood.bas.lu/&lt;pseudo&gt;</em>, qu’on envoie une fois dans une conversation ou qu’on pose dans une bio, et derrière laquelle on change ce qu’on a envie de dire : dispo pour parler, la tête dans le guidon jusqu’à 18 h, endormi, avec un GIF si on veut. Tout le travail est dans l’aperçu. La carte qui se déplie dans la conversation doit montrer l’humeur du moment, et non celle du jour où le lien a été collé. J’ai construit Aura avec Claude Code, et il a fallu moins d’une journée entre le plan et le premier déploiement.",
          "Le dépôt, qui est privé, compte 83 commits du 26 août au 12 septembre. Quand j’ai publié la première version, le 28 août à 23 h 12, il en avait 23. Les 60 autres sont venus après, et plusieurs touchent des phrases que j’avais publiées. En reprenant l’article le 8 novembre, je les ai relues une à une contre le dépôt et contre le site en ligne : quatre étaient déjà fausses le jour de la publication, et je les corrige là où elles tombent."
        ],
        img: "page"
      },
      {
        title: "L’adresse tapée de mémoire répondait 404",
        paragraphs: [
          "Le plan est daté du 26 août à 3 h 29. Le premier déploiement réussi est arrivé dans la nuit suivante, vers 2 h, et le premier correctif de production porte la même minute. Le site ne répondait qu’en HTTPS : le certificat avait été délivré, les adresses complètes marchaient, et c’est justement pour ça que rien ne paraissait cassé. Une adresse tapée sans <em>https://</em> devant tombait sur la page par défaut du routeur, en 404. Or ce lien-là, les gens le tapent de mémoire, et un 404 ressemble à un site en panne.",
          "La page elle-même ne doit jamais être mise en cache, c’est la première des deux règles du fichier de consignes du dépôt. Next.js a failli la contourner sans bruit. Une route en <em>force-dynamic</em> répond <em>no-cache, must-revalidate</em>, ce qui permet encore à un intermédiaire de stocker la page, et il a fallu poser <em>no-store</em> à la main. Le test qui le vérifiait passait contre le serveur de développement, qui réécrit cet en-tête sur chaque réponse (il ne vérifiait donc rien) ; la suite de bout en bout tourne depuis contre le serveur de production. Le 8 novembre, ma page répond toujours <em>no-store, max-age=0, must-revalidate</em>."
        ],
        img: "lien"
      },
      {
        title: "Seize caractères hexadécimaux",
        paragraphs: [
          "L’image d’aperçu n’a pas d’adresse fixe. Elle vit sous <em>/api/og/&lt;pseudo&gt;/&lt;empreinte&gt;.png</em>, où l’empreinte est un condensé de tout ce que la carte dessine. Une humeur nouvelle donne une adresse qu’aucune plateforme n’a jamais demandée : il n’y a pas d’ancienne copie à faire expirer, et l’image peut partir avec un cache d’un an. La mienne pèse 32 507 octets, mesure 1 200 × 630 pixels et part bien en <em>public, max-age=31536000, immutable</em>.",
          "Il y a dans le commit du 26 août qui a posé ce mécanisme un détail que j’aime bien. Le condensé fait précéder chaque champ de sa longueur au lieu de les joindre par un séparateur. Un séparateur peut très bien apparaître dans le texte d’une humeur, et sans rien entre les champs, « ab » suivi de « c » et « a » suivi de « bc » donnent la même chaîne. Dans les deux cas, deux humeurs différentes auraient partagé une carte, soit exactement l’aperçu périmé que tout le système doit empêcher. Le commit le teste, y compris avec une humeur qui contient le délimiteur.",
          "La première version racontait aussi l’histoire de l’émoji. Le moteur qui met la carte en page, satori, allait le chercher sur un CDN pendant le rendu, sans délai d’expiration, et un CDN lent épuisait le temps que le robot d’aperçu accorde à la page. Le 27 août, la récupération est passée avant le rendu, avec une échéance d’une seconde et demie, et j’en avais conclu que le moteur ne demandait plus rien lui-même. C’était faux. L’image fixe du GIF était toujours chargée pendant le rendu, sans limite, et une carte qui l’avait perdue partait avec l’en-tête immuable, gelée pour un an à une adresse qui ne changerait plus. Des agents chargés d’auditer le dépôt l’ont trouvé le 8 septembre, et le correctif est du même jour. Le 11, il a fallu ajouter que l’échéance d’une seconde et demie bornait la durée de la lecture et pas sa taille : la réponse du CDN d’émojis est maintenant coupée à 256 Kio.",
          "J’avais aussi écrit qu’un rendu pareil, le refaire deux fois serait du gaspillage. Le 10 septembre, un commit a constaté que n’importe qui pouvait le faire refaire sans fin. La route n’est pas authentifiée, et n’importe quelle suite de seize caractères hexadécimaux sur un pseudo existant déclenchait un rendu complet. Une empreinte périmée est servie sans cache, c’est voulu, donc rien en aval n’absorbait la répétition.",
          "Le correctif est volontairement asymétrique. La carte courante n’est jamais limitée, parce qu’un compteur qu’un inconnu peut épuiser empêcherait le vrai aperçu de quelqu’un d’autre de se dessiner ; elle est gardée dans un cache du processus, rangée sous son empreinte. Une empreinte périmée, elle, est limitée à 60 rendus par heure et par profil. J’ai essayé le 8 novembre avec seize zéros : le site renvoie ma carte actuelle, identique octet pour octet, mais sans cache."
        ],
        img: "carte"
      },
      {
        title: "WhatsApp garde sa copie",
        paragraphs: [
          "Tout cela règle le cache des images, et ne touche pas à l’autre. Les plateformes gardent le résultat de l’aperçu, rangé sous l’adresse de la page. D’après la documentation que le dépôt a rassemblée, WhatsApp le garde de trois à sept jours, X une semaine environ, Discord de quelques heures à quelques jours, Slack une demi-heure. Aucune technique côté serveur n’atteint un message déjà envoyé.",
          "Ce qu’on peut faire est dans le tableau de bord. Son bouton principal copie un lien frais : la même adresse, suivie de <em>?v=</em> et du numéro de version de l’humeur. Pour Aura, c’est la même page avec la même adresse canonique ; pour une plateforme, c’est une adresse jamais vue, qu’il faut donc aller lire. L’autre voie, demander à Meta de relire la page, est écrite et n’a jamais servi. Il lui faut un jeton d’application, et au dernier état du dépôt, le 12 septembre, il n’y en avait pas.",
          "Les robots d’aperçu ont leur propre porte. Une liste reconnaît leur chaîne d’agent, une vingtaine de plateformes nommées plus un filet pour tout ce qui se déclare robot, et l’ordre compte : Telegram s’annonce comme <em>TelegramBot (like TwitterBot)</em>, et il passait pour Twitter. Ils reçoivent un document réduit aux balises, 1 011 octets pour l’agent de WhatsApp contre 17 849 pour un navigateur, non compressés. J’avais écrit que tout cela parlait vingt-deux langues. Les pages, oui, mais ce document-là disait « alex on Aura » à tout le monde, dans une balise <em>html lang=en</em>, jusqu’à un correctif du 11 septembre ; le 8 novembre, un robot qui demande du français reçoit « alex sur Aura ».",
          "Ces visites ne comptent pas comme des vues. Elles sont notées à part, pour que le tableau de bord puisse dire « WhatsApp a récupéré votre carte il y a 4 minutes ». Une chaîne d’agent vide passait pour un robot, et la route qui les reçoit était joignable directement, si bien qu’une boucle écrivait une ligne par requête dans ce journal. Avec un correctif du 10 septembre, l’enregistrement refait la classification lui-même et ne garde qu’une ligne par profil, par plateforme et par minute."
        ],
        img: ""
      },
      {
        title: "La clé qu’on ne supprimait pas",
        paragraphs: [
          "La seconde règle du dépôt dit qu’un visiteur n’est jamais identifié. Une vue est stockée comme le condensé tronqué de son adresse IP, de l’agent de son navigateur, du profil consulté et d’une clé de 32 octets aléatoires, tirée à neuf chaque jour. Une fois la clé effacée, plus personne, moi compris, ne peut recalculer les condensés de ce jour-là. C’est ce qui tient Aura à l’écart des bannières de consentement.",
          "Le 28 août, j’ai écrit que cette clé était détruite au bout de trois jours. Rien n’était planifié pour la détruire, et la limite écrite dans le code l’aurait de toute façon gardée un jour de trop. La tâche de nuit qui s’en charge existait, mais le déploiement n’avait créé aucune planification, et rien ne le signalait. Un audit du 6 septembre l’a trouvé ; la tâche a été planifiée le 7 et lancée une fois à la main pour rattraper le retard. Pendant onze jours, les vues de chaque jour sont donc restées recalculables à partir d’une adresse et d’un agent, ce que la règle doit empêcher.",
          "Il y avait aussi des écarts plus petits. Cette limite était écrite avec un « strictement inférieur », et la clé d’un jour survivait jusqu’au quatrième ; un correctif du 11 septembre la ramène à trois. La page de confidentialité affirmait aussi qu’aucun cookie n’était posé, alors que le sélecteur de langue, ajouté dans la nuit qui précédait la publication, en écrit un pour un an. J’avais repris la phrase. Le 8 novembre, la page dit que c’est le seul cookie et qu’il ne contient qu’un code de langue, et elle porte toujours la mention « Last updated 2026-08-27 ».",
          "Un correctif du 11 septembre apprend à la tâche de nuit à dire qu’elle s’est arrêtée : avec l’option <em>--check</em>, elle vérifie qu’aucune clé n’a dépassé son âge et sort en erreur dans le cas contraire. Encore faut-il que quelqu’un la lance. Je n’ai pas vérifié, en reprenant cet article, que la planification tourne toujours."
        ],
        img: "vie-privee"
      },
      {
        title: "Le test qui manque",
        paragraphs: [
          "Le plus grand trou n’a pas bougé depuis août. Au 8 novembre, personne n’avait collé un lien Aura dans une vraie messagerie, changé d’humeur, puis collé le lien frais pour voir la seconde carte différer de la première. Le plan du dépôt le range parmi ce qui reste à faire, et le dit sans détour : tout ce qui concerne les caches des plateformes reste un raisonnement tant que ça n’a pas été fait une fois. Au 12 septembre, aucun courriel n’était parti de l’application non plus, et je ne sais pas si une confirmation d’inscription arrive.",
          "Au dernier état du dépôt, les mentions légales, traduites en vingt-deux langues par un modèle, n’avaient été relues ni par un juriste ni par quelqu’un dont c’est la langue. Et le « Test » de ma page est resté en place depuis août, ce qui en dit assez sur la fréquence à laquelle je change d’humeur en public.",
          "Si vous avez une messagerie ouverte, collez <em>mood.bas.lu/alex</em> dans une conversation avec vous-même. La carte devrait dire « Test ». Le jour où elle affichera autre chose, c’est que j’aurai enfin changé d’humeur : recollez le lien, et écrivez-moi si l’aperçu a suivi. Ce serait la première observation que j’aie de ce système, et je vous en remercie d’avance."
        ],
        img: ""
      }
    ]
  },
  blogPost2: {
    title: "Dix-neuf jours pour un bus scolaire",
    title2:
      "Un PDF de cinq pages, un dépôt vide le 7 août, et un agent qui avait annoncé <em>de mémoire</em> que l’hébergement ne coûterait rien.",
    sections: [
      {
        title: "Un PDF de cinq pages, un après-midi d’août",
        paragraphs: [
          "Ce que j’avais sous la main, le 7 août, tenait en un fichier : le plan du bus scolaire de la commune de Beckerich, un PDF officiel de cinq pages. Sept lignes, dix-sept arrêts, huit villages et cinq sites scolaires, avec des horaires qui changent selon le cycle de l’enfant et le jour de la semaine. Tout y est, sauf la réponse à la question qu’un parent se pose à sept heures moins le quart : à quelle heure faut-il sortir de la maison ?",
          "J’avais aussi Claude Code, et un peu plus de cinq semaines avant la rentrée du 15 septembre. Le premier commit tombe à 15 h 11, avec les données du plan et le moteur qui calcule les trajets. Vingt et une minutes plus tard, un deuxième ajoute l’interface, l’installation sur l’écran d’accueil du téléphone et une publication automatique sur GitHub Pages.",
          "Le titre compte les jours entre ce premier commit et la publication de cet article, le 26 août. Il y en a dix-neuf, et 143 commits sur l’ensemble des branches. Au moment où je reprends ce texte, le 8 novembre, la branche principale en compte 207, et l’application a changé de couleurs le 14 septembre : les captures qui l’illustrent montrent celle du mois d’août."
        ],
        img: "aujourdhui"
      },
      {
        title: "Le plus proche, dans la bonne direction",
        paragraphs: [
          "L’arrêt que l’application propose est le plus proche qui soit desservi dans la bonne direction, vers l’école du cycle de cet enfant-là et ce jour-là. Un arrêt à deux cents mètres où le bus ne passe que dans l’autre sens ne sert à rien à huit heures moins dix, et c’est justement celui qu’une carte montrerait en premier.",
          "Pour le trouver, il faut l’adresse du domicile, et la recherche se fait sans réseau. Le commit du 7 août embarquait 1 162 adresses de la commune et leurs 59 rues dans un fichier de 42 240 octets, soit 41 Kio, et il pesait toujours exactement autant le jour de cet article. La première version de ce texte disait 44 Ko, et je n’ai retrouvé ce chiffre nulle part. Depuis le 8 septembre, il reste 1 159 adresses : trois figuraient en double.",
          "La configuration d’un foyer se partage par un lien qui porte les données dans son fragment, la partie de l’adresse après le <em>#</em>, que le navigateur n’envoie jamais au serveur. L’adresse et les prénoms ne sont enregistrés que sur le téléphone, et l’application le dit sur une page intitulée « Limites ». Depuis le 14 septembre, cette page ajoute une nuance que cet article omettait : si l’on connecte Google Agenda, l’application écrit chez Google le prénom de l’enfant, et l’agenda qu’elle crée le porte aussi.",
          "J’appelais ça « la garantie » dans la première version, et la page « Limites » le croyait aussi. Le 8 septembre, un commit a trouvé ce qui les contredisait toutes les deux : la carte du trajet à pied se chargeait à chaque ouverture d’une fiche enfant et cadrait le domicile au zoom 18. Les tuiles demandées à OpenStreetMap désignaient donc le pâté de maisons. La carte attend désormais qu’on la demande (la capture ci-dessous date d’avant, on l’y voit chargée d’elle-même)."
        ],
        img: "semaine"
      },
      {
        title: "Annoncé de mémoire",
        paragraphs: [
          "Le soir du premier jour, à 20 h 15, un commit écrit par l’agent commence par un aveu. En vérifiant la tarification de Cloudflare Workers, « que j’avais annoncée de mémoire », il avait trouvé que le palier gratuit accorde 10 ms de processeur par invocation. Or chaque notification push doit être chiffrée et signée pour son destinataire : la boucle sur les abonnés se serait arrêtée après quelques dizaines de parents, et les suivants n’auraient rien reçu, sans que personne le sache.",
          "La correction découpait l’envoi en lots de dix, et le code qualifiait lui-même ce chiffre d’« estimation prudente NON MESURÉE », ce que j’aime beaucoup. D’autres contraintes du même palier s’étaient glissées dans le code, comme une fenêtre d’exécution de quatre à quinze heures UTC qui réveillait le serveur 44 fois par jour pour cinq créneaux utiles.",
          "Le 22 août, le code du serveur est passé sur Hono et PostgreSQL, pour tourner sur une machine louée. Les deux fichiers qui envoient les notifications et les rappels ont été copiés sans changer une ligne, et leurs 28 tests, dont le vecteur de l’annexe A de la RFC 8291, sont passés sous Node du premier coup. Les tests de routes tournent depuis contre une vraie base, et le premier essai a trouvé un préflight CORS qui aurait fait refuser par le navigateur chaque requête de l’espace réservé à la commune, sans aucune erreur côté serveur. Le commit passe de 80 cas de test à 109.",
          "Le 24 août au matin, l’application a répondu pour la première fois sur son propre domaine, <em>app.schoulbus.lu</em>. Le même jour, le compteur de visites d’un service tiers a été remplacé par une mesure qui tourne sur le serveur du projet : la page d’arrivée, sans adresse IP, sans cookie, sans horodatage plus fin que le jour."
        ],
        img: "plan"
      },
      {
        title: "Deux jours à accuser Google",
        paragraphs: [
          "L’application écrit aussi les trajets de la semaine dans Google Agenda. Elle se connecte par OAuth avec PKCE depuis le navigateur, seul l’échange du jeton passe par le serveur, et elle demande la portée la plus étroite qui fasse l’affaire, <em>calendar.app.created</em> : elle ne voit que l’agenda qu’elle a créé.",
          "Cette portée a une limite qui a coûté cher. <em>calendarList.list</em> ne l’accepte jamais, et l’appel répondait « 403 insufficient authentication scopes » alors que la portée était bel et bien accordée. La configuration du projet chez Google a été accusée pendant deux jours. Derrière ce premier refus, une écriture par PUT tombait en 404 sur un événement qui n’existait pas encore, et l’écran annonçait « 0 rendez-vous écrits » comme une réussite.",
          "Le correctif est daté du 10 août, 2 h 26, avec onze tests sur un <em>fetch</em> simulé et une phrase honnête : rien n’avait encore été vérifié contre le vrai Google. Je l’ai fait le jour même, en connectant mon compte et en regardant les rendez-vous arriver. Une réserve reste ouverte, un agenda peut se dupliquer si le navigateur oublie qu’il l’a créé. La première version d’un autre article de ce blog datait cette synchronisation de septembre, à tort : elle est du mois d’août."
        ],
        img: ""
      },
      {
        title: "Les règles étaient écrites, les tests étaient ailleurs",
        paragraphs: [
          "Chacun de mes dépôts porte un fichier <em>CLAUDE.md</em> que l’agent lit avant de toucher au code. Celui de Schoulbus fixe ce qui ne se discute pas : le code écrit en français, aucun texte visible en dur dans un composant, aucune couleur hors des jetons de style, des cibles tactiles d’au moins 44 px et un contraste d’au moins 4,5:1.",
          "La première version de cet article affirmait que des tests tenaient ces règles, l’un pour les couleurs hors des jetons, l’autre pour le contraste de chaque couple encre et fond. Le 26 août, c’était vrai sur une branche. Ces deux tests sont nés dans la nuit du 25 au 26, sur une branche de travail qui n’a jamais été fusionnée, et l’article ne le disait pas.",
          "Sur la branche principale, le test de contraste est arrivé le 8 septembre à 23 h 39, et le titre de son commit dit ce qu’il avait manqué : le bouton « Supprimer » devenait illisible au survol, rose sur rose, à 3,16:1. Sur un téléphone, le survol reste collé après un appui, donc un parent qui vient de toucher « Supprimer » regarde une action destructrice sous le seuil. Ce soir-là, sur la palette d’alors, le pire couple mesuré tenait 4,54:1. L’autre test, celui des couleurs hors des jetons, n’existe toujours pas sur la branche principale au 8 novembre, et un commit du lendemain a encore trouvé des valeurs recopiées à la main hors de la feuille des jetons."
        ],
        img: "assistant"
      },
      {
        title: "Un registre de ce qui n’est pas prouvé",
        paragraphs: [
          "Le plan du projet tient, à côté de la liste des lots, un registre de réserves : chacune nomme ce qu’un lot n’a pas pu prouver, et le critère exact qui permettra de la rayer. J’avais écrit qu’il faisait 2 743 lignes et allait de R1 à R50. Ces chiffres venaient de la même branche non fusionnée ; la branche principale, le 25 août, en était à 2 648 lignes et à R47. Le 8 novembre, il fait 3 248 lignes, va jusqu’à R80 et en garde 27 ouvertes.",
          "Les messages de commit suivent la même règle et disent ce qui a été vérifié à côté de ce qui ne l’a pas été. Celui du premier déploiement réel lève une réserve, en lève une autre à moitié (le site et le serveur se parlent, l’installation sur un vrai téléphone reste à voir) et précise que les images ont été construites sur la machine plutôt que tirées du registre d’images, un chemin qui restait à éprouver.",
          "Le fichier <em>CLAUDE.md</em> du projet résume la raison d’être de ce registre : « Une réserve dite de vive voix et non écrite est une réserve perdue. » Avec un agent qui écrit vite, la phrase dite de vive voix est souvent la mienne, dans la conversation, et elle disparaît à la session suivante."
        ],
        img: ""
      },
      {
        title: "06:45, un vrai matin d’école",
        paragraphs: [
          "La réserve R7 est ouverte depuis le mois d’août : « Aucun rappel réel n’a été envoyé un vrai matin d’école. » La chaîne est testée de bout en bout avec un envoi simulé, un journal de livraison garde la trace de chaque rappel, mais rien n’a tourné contre de vrais téléphones à 06:45. Le registre n’a pas bougé depuis le 16 septembre, et je n’ai pas ouvert ce journal pour cet article : je ne sais donc pas si un rappel est parti depuis la rentrée.",
          "Le critère pour la rayer est écrit noir sur blanc. Publier une alerte de test la veille d’un jour d’école, regarder le journal le lendemain matin, puis retirer l’alerte. Le 8 novembre, jour où je reprends ce texte, était le dernier des vacances de la Toussaint, et l’école reprenait le lendemain : il me suffisait de mettre un réveil avant le passage du bus. Combien de rentrées faudra-t-il encore pour que ça me paraisse plus simple que d’écrire un article à ce sujet ?"
        ],
        img: ""
      }
    ]
  },
  blogPost1: {
    title: "L'avenir de la Fintech",
    title2:
      "Écrit en juillet 2023, repris en novembre 2026 : ce que la fintech doit à son code, et ce que j’y affirmais un peu vite, Bitcoin compris.",
    sections: [
      {
        title: "Chaque paiement fait tourner une machine quelque part",
        paragraphs: [
          "J’écris pour les gens qui construisent des services financiers, ou qui les pilotent, et qui n’ont jamais vu le mot « énergie » apparaître dans un ticket. Une fintech est d’abord du logiciel. Un virement, ou le solde qu’on consulte dans le bus, passe par du code qui tourne sur des serveurs et sur le téléphone du client.",
          "Ce code coûte de l’électricité, et ce coût dépend en partie de la façon dont il est écrit. Le <em>green coding</em> est le nom qu’on donne depuis quelques années à l’habitude d’en tenir compte : écrire et faire tourner du logiciel en cherchant à le faire consommer moins, à service égal. Je pensais en 2023 que la fintech avait toutes les raisons de s’y mettre tôt, parce qu’elle grandit vite et qu’elle dépend entièrement de son informatique. Je le pense toujours.",
          "La première version de ce texte date du 22 juillet 2023. Je l’ai reprise le 8 novembre 2026 en gardant la thèse, et en corrigeant ce qu’elle affirmait sans l’avoir vérifié. Là où je corrige, je le dis, et ce que j’ajoute avec le regard d’aujourd’hui est daté. (L’ancienne version avait aussi des sections intitulées « Introduction » et « Conclusion ». Celles-là, je ne les ai pas gardées.)"
        ],
        img: "future"
      },
      {
        title: "Le code n’émet rien tout seul",
        paragraphs: [
          "En 2023, j’écrivais que le code d’une fintech engendre directement une majeure partie des émissions du secteur. Je n’avais aucune mesure derrière cette phrase, et elle est mal posée. Un programme n’émet rien par lui-même : ce sont les machines qui l’exécutent qui consomment de l’électricité, et leur fabrication a déjà eu un coût avant qu’on les allume.",
          "Ce que le code décide, c’est combien de ces machines il faut, et combien de temps elles travaillent. Le lien est indirect, mais il pèse, et c’est sur cette part-là qu’un développeur a la main.",
          "Je distinguais deux familles de questions, et je les garde. Les questions de structure portent sur le code et l’infrastructure qui l’entoure : ce qu’un traitement fait et où il tourne. Les questions d’usage portent sur ce que les gens font vraiment du service, combien de fois par jour on ouvre l’application pour voir son solde et ce que chaque ouverture recharge. Une banque en ligne peut avoir un code soigné et un écran d’accueil qui retélécharge tout à chaque visite."
        ],
        img: "search"
      },
      {
        title: "Moins de lignes ne veut pas dire moins d’énergie",
        paragraphs: [
          "Parmi les pistes que je donnais, il y avait « réduire le nombre de lignes de code ». Je la retire. Une boucle de trois lignes qui relit toute une table à chaque appel coûte plus cher qu’une fonction de trente lignes qui ne lit que ce qu’il faut, et une seule ligne qui importe une bibliothèque entière peut peser plus que tout le reste du fichier.",
          "Les autres pistes tiennent mieux. Optimiser un algorithme pour qu’il fasse moins de travail, d’abord. Et sur mobile, éviter qu’une application réveille le téléphone ou recharge des données sans raison. La quantité de données transférées est la plus facile à surveiller : elle se lit dans l’onglet réseau de n’importe quel navigateur, sans outil à installer.",
          "J’en ai fait l’essai sur ce site, bien après cet article. Lors de sa refonte, en août 2026, ses images sont passées de 27,4 Mo à 905 Ko, converties en WebP et réduites à 1 000 ou 1 200 pixels de large, sans qu’une ligne de logique y soit pour quelque chose (j’ai raconté dans un autre article comment ce chiffre-là a lui-même dû être refait).",
          "J’ajoutais qu’on pouvait choisir des langages plus efficaces sur le plan énergétique. C’est vrai, des comparaisons existent, mais on change rarement de langage en cours de projet. Je pense que ce qu’un programme fait pour rien pèse en général plus lourd que la langue dans laquelle il le fait, et c’est par là que je commencerais."
        ],
        img: "fintech"
      },
      {
        title: "Bitcoin n’était déjà plus toute la blockchain",
        paragraphs: [
          "La blockchain sert à une partie des services fintech, et je la présentais comme connue pour sa consommation, avec Bitcoin en exemple et la promesse vague d’« alternatives plus écologiques ». Bitcoin fonctionne toujours en preuve de travail : des machines rivalisent de calcul pour valider chaque bloc, et c’est ce calcul qui consomme. L’alternative avait pourtant déjà un nom, et je ne l’ai pas écrit. Ethereum est passé en preuve d’enjeu le 15 septembre 2022, dix mois avant mon article ; ses validateurs y immobilisent des fonds au lieu de faire la course au calcul.",
          "Le site ethereum.org cite une estimation du CCRI (Crypto Carbon Ratings Institute) selon laquelle ce passage, qu’on a appelé la Merge, a réduit la consommation électrique annuelle du réseau de plus de 99,988 %. C’est une estimation, et je ne l’ai pas refaite. Naturellement, l’exemple que j’avais choisi en 2023 pour montrer qu’une blockchain consomme trop était celui dont tout le monde parlait déjà, et j’avais laissé de côté le changement le plus parlant pour appuyer ma phrase suivante."
        ],
        img: "apps"
      },
      {
        title: "Mesurer, on savait déjà le faire",
        paragraphs: [
          "Le passage que j’ai le plus envie de corriger disait qu’il est difficile de mesurer l’efficacité énergétique d’un code, parce qu’elle dépend du matériel, de l’écriture et de l’usage. Tout cela est vrai, et n’empêche rien. La Green Software Foundation publie une méthode pour le faire, la spécification SCI (<em>Software Carbon Intensity</em>), dont le travail était public depuis juin 2021. Le 1er novembre 2022, une version approuvée, que la branche de travail du dépôt appelait 1.0, a remplacé la version alpha dans sa branche principale. Elle existait donc quand j’ai écrit, et je ne la connaissais pas. Je l’ajoute aujourd’hui : depuis 2024, elle est aussi une norme, ISO/IEC 21031:2024.",
          "Son principe tient en une ligne : SCI = (O + M) par R. O correspond au fonctionnement, l’énergie consommée multipliée par l’intensité carbone de l’électricité ; M est la part de la fabrication du matériel ; R est l’unité qu’on choisit pour ramener le tout à quelque chose de parlant, un utilisateur ou un appel d’API. Pour une fintech, je prendrais le paiement. Le score se ramène à cette unité, et seule une baisse réelle des émissions le fait descendre : la compensation carbone n’y entre pas.",
          "Elle précise au passage une autre de mes pistes de 2023, alimenter les centres de données en énergies renouvelables. Consommer une électricité réellement moins carbonée fait bien baisser le score, par exemple en faisant tourner un traitement là où le réseau l’est, ou au moment où il l’est. Pour l’intensité carbone, la spécification retient en revanche celle du réseau auquel la machine est branchée, et elle écarte les instruments de marché, comme les certificats d’énergie verte achetés à part : un contrat vert ne change pas le score.",
          "Restait l’argument de l’argent. J’écrivais que réécrire du code demande un investissement au départ, que l’énergie économisée le rembourse ensuite, et que des services moins chers à faire tourner pourraient coûter moins cher à leurs clients. Je le crois encore, mais je n’ai aucun chiffre pour le montrer, ni en 2023 ni aujourd’hui. J’écrivais aussi qu’on manquait de développeurs formés à tout ça ; je n’ai pas de quoi le vérifier, alors je le retire.",
          "Si vous travaillez dans une fintech, vous savez mieux que moi quelle unité compte chez vous : le paiement, ou l’ouverture de l’application pour voir son solde. Mesurez-la une fois avec cette méthode, puis décidez si quelque chose mérite d’être réécrit. Je n’ai pas à le décider à votre place, et en juillet 2023 je n’avais même pas ce chiffre-là pour essayer de vous convaincre."
        ],
        img: "challenges"
      }
    ]
  },
  seo: {
    home: {
      title: "Accueil",
      description:
        "Alex Baskewitsch, développeur web full stack passionné de green coding. Découvrez mes projets, mon blog et comment me contacter."
    },
    about: {
      title: "À propos",
      description:
        "Développeur autodidacte, spécialisé dans le Green Coding pour réduire l'empreinte carbone du secteur informatique."
    },
    projects: {
      title: "Projets",
      description:
        "Sites en ligne, templates et expérimentations archivées : une sélection de mes projets web."
    },
    project: {
      description: "Zoom sur un des projets web réalisés par Alex Baskewitsch."
    },
    blog: {
      title: "Blog",
      description: "Articles sur le Green Coding, l'informatique durable et le développement web."
    },
    contact: {
      title: "Contact",
      description:
        "Contactez Alex Baskewitsch pour un projet, une question ou une collaboration."
    },
    notFound: {
      title: "Page introuvable",
      description: "Cette page n'existe pas ou a été déplacée."
    }
  },
  notFound: {
    message: "Oups. Il n'y a rien ici...",
    hint: "La page a peut-être été déplacée, ou l'adresse contient une coquille.",
    home: "Retour à l'accueil"
  },
  buttons: {
    projects: "Mes projets",
    contact: "Me contacter",
    blog: "Le blog"
  }
};
