export const COMPANY = {
  story: "AETHERIS est une holding multisectorielle. Elle a pour ambition de développer et de regrouper plusieurs activités sous une même organisation. Elle ne se limite pas à l'intelligence artificielle, au développement web ou à la domotique.\n\nQuatre pôles structurent cette ambition. Le digital et l'informatique. Le BTP et l'ingénierie, où l'architecture et le génie civil sont des compétences réelles de l'équipe. Les systèmes intelligents et les technologies embarquées, d'où viennent les produits propres. Le commerce et la distribution, envisagés à terme, dont un projet de supermarché qui n'est pas ouvert.\n\nLes expertises — web, données, IoT, domotique, plans, notes de calcul — travaillent à l'intérieur de ces pôles. Elles n'en sont pas des filiales.",
  mission: "Développer des pôles d'activité distincts, et les produits ou les études qui en relèvent, sans annoncer comme disponible ce qui est encore un projet.",
  vision: "Une holding capable de tenir, dans la durée, le numérique, la construction, les systèmes intelligents, puis le commerce, avec la même exigence : dire l'état réel de chaque activité.",
  approach: "On distingue le pôle, l'expertise, le produit et la réalisation. Une expertise n'est pas une société. Un produit en développement n'est pas un service. Une fiche sans documents n'est pas une réalisation publique.",
  email: "leroipauler@gmail.com",
  phone: "+237 690 161 168",
  whatsapp: "237690161168",
  city: "Garoua",
  country: "Cameroun",
};

export const VALUES = [
  { title: "Clarté", body: "Dire l'état réel d'un produit, d'une étude ou d'une réalisation." },
  { title: "Rigueur", body: "Préférer un livrable vérifiable à une promesse large." },
  { title: "Ouverture disciplinaire", body: "Faire travailler ensemble le logiciel, les données, les systèmes et l'ingénierie." },
  { title: "Transmission", body: "Documenter et partager les connaissances qui peuvent l'être, avec le nom du contributeur." },
];

export const TEAM = [
  { name: "Paul Wilfried Ramadang Tokam", role: "Co-fondateur — IA et Data Science", group: "Fondateurs", diploma: "Master Recherche, Data Science et IA · ENSPD" },
  { name: "Jeremie Orian Nimti Amdji", role: "Co-fondateur — Génie civil et BTP", group: "Fondateurs", diploma: "Ingénieur de Conception, Génie civil · ENSTP" },
  { name: "Doulan'ni Tizi Toumbarou", role: "Co-fondateur — Architecture", group: "Fondateurs", diploma: "Architecte · ENSTP" },
  { name: "Hercule Nouartap Bale", role: "Systèmes intelligents", group: "Collaborateurs", diploma: "Ingénieur de Conception, Génie des systèmes intelligents · ENSPD" },
  { name: "Jordan Njupuen Youssouffa", role: "Ingénierie logicielle", group: "Collaborateurs", diploma: "Master, Informatique fondamentale · Université de Ngaoundéré" },
];

export const POLES = [
  {
    slug: "digital-informatique",
    title: "Digital et informatique",
    short: "Logiciel, données et plateformes.",
    status: "Pôle",
    image: "/poles/digital.jpg",
    alt: "Studio numérique — écrans, code et visualisations de données.",
    credit: "Visuel de contexte. Illustration du pôle Digital, pas un bureau d'AETHERIS.",
    expertises: ["Développement web", "Développement mobile", "Intelligence artificielle", "Data Science", "Machine Learning", "Logiciel", "Applications et plateformes", "API et intégrations", "Solutions informatiques"],
    summary: "Pôle des activités numériques. Le développement web, l'intelligence artificielle ou la data science sont des expertises de ce pôle. Elles ne constituent pas, chacune, une branche de la holding.",
    problems: "Une organisation a besoin d'un outil, d'un site ou d'une démarche d'analyse. Le livrable doit rester identifiable : ce qui est conçu, ce qui est en prototype, ce qui est en ligne.",
    solutions: "Développement web et mobile, logiciels, plateformes, API, intelligence artificielle, data science et machine learning. Le site de l'association ASSION relève de ce pôle : une association indépendante, dont AETHERIS a réalisé le site vitrine.",
  },
  {
    slug: "btp-ingenierie",
    title: "BTP et ingénierie",
    short: "Architecture, génie civil et études techniques.",
    status: "Pôle",
    image: "/poles/btp.jpg",
    alt: "Espace de conception architecturale — plans et maquette.",
    credit: "Visuel de contexte. Illustration du pôle BTP, pas un chantier d'AETHERIS.",
    expertises: ["Architecture", "Conception architecturale", "Plans", "Modélisation et visualisation", "Génie civil", "Études techniques", "Notes de calcul", "Ingénierie", "Accompagnement de projets de construction"],
    summary: "Pôle de la construction et de l'ingénierie. L'équipe compte des compétences en architecture et en génie civil. Les plans, notes et maquettes ne sont publiés que lorsqu'ils sont fournis, avec leurs auteurs.",
    problems: "Un projet de bâtiment a besoin de conception, de plans et d'études. Ces pièces ne deviennent pas une réalisation de la holding tant que le contexte et les documents ne sont pas versés.",
    solutions: "Architecture, conception et plans, modélisation, génie civil, études techniques, notes de calcul et accompagnement de projets. Les travaux de Doulan'ni Tizi Toumbarou et de Hercule Nouartap Bale ont des fiches prêtes dans l'administration. Elles restent non publiées tant que les pièces manquent.",
  },
  {
    slug: "systemes-intelligents",
    title: "Systèmes intelligents",
    short: "Objets, électronique et produits propres.",
    status: "Pôle",
    image: "/poles/systems.jpg",
    alt: "Laboratoire de systèmes intelligents — électronique et prototypes.",
    credit: "Visuel de contexte. Illustration du pôle Systèmes, pas un laboratoire d'AETHERIS.",
    expertises: ["Internet des objets", "Domotique", "Automatisation", "Systèmes embarqués", "Électronique", "Capteurs et objets connectés", "Systèmes intelligents", "Dispositifs de sécurité"],
    summary: "Pôle du matériel intelligent. L'IoT, la domotique et les systèmes embarqués sont des expertises de ce pôle, pas des sociétés distinctes. C'est ici que sont développés les produits propres d'AETHERIS.",
    problems: "Un objet connecté ou un automatisme annoncé avant d'être construit. Un prototype n'est pas un produit disponible.",
    solutions: "Internet des objets, domotique, automatisation, systèmes embarqués, électronique, capteurs et dispositifs de sécurité. Les produits Smart Home et le boîtier de sécurité appartiennent à ce pôle. Ils sont en développement.",
  },
  {
    slug: "commerce-distribution",
    title: "Commerce et distribution",
    short: "Perspective de développement. Activité non ouverte.",
    status: "Perspective",
    image: "/poles/commerce.jpg",
    alt: "Environnement de distribution moderne — perspective commerciale.",
    credit: "Visuel de perspective. Aucune activité commerciale n'est ouverte.",
    expertises: ["Commerce", "Distribution"],
    summary: "Pôle envisagé, pas un service disponible. AETHERIS projette à terme des activités de commerce et de distribution, dont un projet de supermarché. Rien de cela n'est opérationnel.",
    problems: "Présenter une enseigne, un magasin ou une offre commerciale qui n'existe pas encore.",
    solutions: "Aucune expertise commerciale n'est proposée aujourd'hui. Cette page existe pour situer la vision, pas pour prendre des commandes.",
  },
];

export const PRODUCTS = [
  {
    slug: "smart-home",
    name: "AETHERIS Smart Home",
    status: "En développement",
    summary: "Produit du pôle Systèmes intelligents, en cours de développement. Il vise la domotique et l'automatisation d'espaces de vie. Il n'est pas commercialisé.",
    concept: "Smart Home est un produit d'AETHERIS, pas un pôle d'activité. L'idée est de concevoir le système en même temps que les usages du bâtiment.\n\nAucune installation n'est proposée comme opérationnelle.",
    objectives: ["Définir un périmètre de fonctions réellement tenable.", "Relier ces fonctions à une architecture technique explicite.", "Préparer une expérimentation avant toute annonce de disponibilité."],
    available: "Aucune fonctionnalité n'est ouverte au public. Pas d'application, de scénario vocal, de reconnaissance faciale ni d'économie d'énergie à présenter comme disponible.",
    outlook: "Les directions de travail, non implémentées aujourd'hui, sont le pilotage d'équipements, la sécurité connectée et le suivi énergétique. Elles resteront des perspectives tant qu'elles ne sont pas construites et documentées.",
  },
  {
    slug: "boitier-securite",
    name: "Boîtier intelligent de sécurité",
    status: "En développement",
    summary: "Projet de produit du pôle Systèmes intelligents. Dispositif envisagé pour contribuer à la protection des personnes, notamment en cas de disparition ou de perte de contact. Rien n'est opérationnel.",
    concept: "Le boîtier est un projet de développement, pas un service de sécurité disponible. Selon ce qui sera réellement construit, il pourra associer électronique, géolocalisation, systèmes embarqués, communication et application logicielle.\n\nAucune de ces fonctions n'est implémentée à ce jour. Elles ne sont pas des caractéristiques du produit.",
    objectives: ["Définir le besoin avant de choisir une technologie.", "Ne décrire que les fonctions qui existent.", "Documenter le statut : projet, prototype, puis éventuellement produit."],
    available: "Aucun boîtier, aucune application et aucun service de localisation ne sont proposés. Le projet ne doit pas être contacté comme une solution de sécurité en service.",
    outlook: "Les pistes — électronique, communication, logiciel — resteront des perspectives tant qu'elles ne sont pas réalisées et documentées.",
  },
];

export const PROJECTS = [
  {
    slug: "site-assion",
    name: "Site de l'association ASSION",
    category: "Web",
    summary: "Site vitrine de l'Association de Soutien aux Orphelins, Veuves et Nécessiteux, association indépendante basée à Garoua. Ce n'est pas une branche d'AETHERIS.",
    url: "https://www.assion-org.com",
    problem: "L'association avait besoin d'un site à elle, pour présenter sa mission, ses actions et les façons de la soutenir, sans se confondre avec le studio qui a réalisé le site.",
    objectives: "Mettre en ligne une présentation claire : qui est ASSION, ce que l'association fait à Garoua, et comment la contacter, donner ou devenir partenaire.",
    approach: "Conception et développement d'un site dédié, publié à part, avec l'identité propre de l'association.",
    technologies: ["Next.js"],
    results: "Le site est en ligne. Il présente l'association, ses campagnes, ses actions, une galerie, ainsi que des pages de contact, de don et de partenariat.",
    contributors: ["Équipe AETHERIS — les contributions individuelles ne sont pas encore documentées."],
    documents: "Les chiffres publiés sur le site d'ASSION sont ceux de l'association, pas des résultats mesurés par AETHERIS.",
  },
];

export const CATEGORIES = [
  "Toutes",
  "Développement web et mobile",
  "Intelligence artificielle et Data Science",
  "Architecture",
  "Génie civil et ingénierie",
  "IoT et domotique",
  "Autres projets technologiques",
];
