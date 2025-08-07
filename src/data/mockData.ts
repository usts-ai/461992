// Données mockées pour les détections de panneaux solaires
export const detectionsMockData = [
  {
    id: "det-001",
    address: "12 Rue des Érables",
    postalCode: "75016",
    latitude: 48.858844,
    longitude: 2.294351,
    hasSolarPanels: true,
    confidence: 94,
    owner: "Martin Dubois",
    phone: "06 12 34 56 78"
  },
  {
    id: "det-002",
    address: "24 Avenue des Champs",
    postalCode: "75008",
    latitude: 48.863861,
    longitude: 2.313242,
    hasSolarPanels: true,
    confidence: 87,
    owner: "Sophie Laurent",
    phone: "06 23 45 67 89"
  },
  {
    id: "det-003",
    address: "8 Boulevard Voltaire",
    postalCode: "75011",
    latitude: 48.865983,
    longitude: 2.379336,
    hasSolarPanels: false,
    confidence: 76,
    owner: "Thomas Petit",
    phone: "06 34 56 78 90"
  },
  {
    id: "det-004",
    address: "5 Rue Mouffetard",
    postalCode: "75005",
    latitude: 48.844582,
    longitude: 2.349417,
    hasSolarPanels: true,
    confidence: 98,
    owner: "Emma Leclerc",
    phone: "06 45 67 89 01"
  },
  {
    id: "det-005",
    address: "36 Rue de Rivoli",
    postalCode: "75004",
    latitude: 48.855815,
    longitude: 2.357453,
    hasSolarPanels: true,
    confidence: 91,
    owner: "Hugo Moreau",
    phone: "06 56 78 90 12"
  },
  {
    id: "det-006",
    address: "17 Rue du Bac",
    postalCode: "75007",
    latitude: 48.857908,
    longitude: 2.325018,
    hasSolarPanels: false,
    confidence: 65,
    owner: "Camille Rousseau",
    phone: "06 67 89 01 23"
  },
  {
    id: "det-007",
    address: "42 Rue Oberkampf",
    postalCode: "75011",
    latitude: 48.864300,
    longitude: 2.370337,
    hasSolarPanels: true,
    confidence: 89,
    owner: "Alexandre Girard",
    phone: "06 78 90 12 34"
  },
  {
    id: "det-008",
    address: "29 Rue de la Pompe",
    postalCode: "75116",
    latitude: 48.863419,
    longitude: 2.279045,
    hasSolarPanels: true,
    confidence: 93,
    owner: "Julie Bertrand",
    phone: "06 89 01 23 45"
  },
  {
    id: "det-009",
    address: "7 Place des Vosges",
    postalCode: "75004",
    latitude: 48.855262,
    longitude: 2.366107,
    hasSolarPanels: false,
    confidence: 58,
    owner: "Nicolas Simon",
    phone: "06 90 12 34 56"
  },
  {
    id: "det-010",
    address: "14 Rue Lepic",
    postalCode: "75018",
    latitude: 48.885256,
    longitude: 2.334786,
    hasSolarPanels: true,
    confidence: 96,
    owner: "Marie Leroy",
    phone: "06 01 23 45 67"
  }
];

// Données mockées pour l'activité récente
export const recentDetectionsMockData = [
  {
    action: "Détection effectuée - Code postal 75016",
    time: "Il y a 5 minutes",
    icon: "📍"
  },
  {
    action: "Rapport généré pour Île-de-France",
    time: "Il y a 42 minutes",
    icon: "📄"
  },
  {
    action: "Mise à jour des coordonnées",
    time: "Il y a 2 heures",
    icon: "🔄"
  },
  {
    action: "Analyse de Montpellier terminée",
    time: "Il y a 5 heures",
    icon: "✅"
  },
  {
    action: "Nouveaux panneaux détectés à Lyon",
    time: "Hier à 14:23",
    icon: "🆕"
  }
];

// Données mockées pour les statistiques générales
export const globalStatsMockData = {
  totalDetections: 14621,
  newThisMonth: 2166,
  conversionRate: 68.4,
  averageAccuracy: 97.2
};
