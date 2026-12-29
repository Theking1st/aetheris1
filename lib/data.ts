import { IMAGES } from "./images";

export const POLES = [
  {
    slug: "digital-informatique",
    title: "Digital et informatique",
    short: "Logiciel, données et plateformes.",
    status: "Pôle",
    image: IMAGES.digital,
    alt: "Studio numérique — écrans, code et visualisations.",
    expertises: ["Développement web", "Développement mobile", "Intelligence artificielle", "Data Science", "Machine Learning", "Logiciel", "API et intégrations"],
    summary: "Pôle des activités numériques. Le développement web, l'intelligence artificielle ou la data science sont des expertises de ce pôle. Elles ne constituent pas, chacune, une branche de la holding.",
  },
  {
    slug: "btp-ingenierie",
    title: "BTP et ingénierie",
    short: "Architecture, génie civil et études techniques.",
    status: "Pôle",
    image: IMAGES.btp,
    alt: "Espace de conception architecturale — plans et maquette.",
    expertises: ["Architecture", "Plans", "Modélisation", "Génie civil", "Études techniques", "Notes de calcul"],
    summary: "Pôle de la construction et de l'ingénierie. L'équipe compte des compétences en architecture et en génie civil. Les plans et notes ne sont publiés que lorsqu'ils sont fournis, avec leurs auteurs.",
  },
  {
    slug: "systemes-intelligents",
    title: "Systèmes intelligents",
    short: "Objets, électronique et produits propres.",
    status: "Pôle",
    image: IMAGES.systems,
    alt: "Laboratoire de systèmes intelligents — électronique et prototypes.",
    expertises: ["IoT", "Domotique", "Automatisation", "Systèmes embarqués", "Électronique", "Dispositifs de sécurité"],
    summary: "Pôle du matériel intelligent. L'IoT, la domotique et les systèmes embarqués sont des expertises de ce pôle. C'est ici que sont développés les produits propres d'AETHERIS.",
  },
  {
    slug: "commerce-distribution",
    title: "Commerce et distribution",
    short: "Perspective de développement. Activité non ouverte.",
    status: "Perspective",
    image: IMAGES.commerce,
    alt: "Environnement de distribution moderne — perspective.",
    expertises: ["Commerce", "Distribution"],
    summary: "Pôle envisagé, pas un service disponible. AETHERIS projette à terme des activités de commerce et de distribution, dont un projet de supermarché. Rien de cela n'est opérationnel.",
  },
];

export const PRODUCTS = [
  {
    slug: "smart-home",
    name: "AETHERIS Smart Home",
    status: "En développement",
    summary: "Produit du pôle Systèmes intelligents, en cours de développement. Il vise la domotique et l'automatisation d'espaces de vie. Il n'est pas commercialisé.",
  },
  {
    slug: "boitier-securite",
    name: "Boîtier intelligent de sécurité",
    status: "En développement",
    summary: "Projet de produit du pôle Systèmes intelligents. Dispositif envisagé pour contribuer à la protection des personnes. Rien n'est opérationnel.",
  },
];

export const PROJECTS = [
  {
    slug: "site-assion",
    name: "Site de l'association ASSION",
    category: "Web",
    summary: "Site vitrine de l'Association de Soutien aux Orphelins, Veuves et Nécessiteux, association indépendante basée à Garoua. Ce n'est pas une branche d'AETHERIS.",
    url: "https://www.assion-org.com",
  },
];
