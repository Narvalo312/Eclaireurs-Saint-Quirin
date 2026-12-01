// Réglages du site. C'est le seul fichier à modifier.
window.CONFIG = {
  titre: "Eclaireurs-Saint-Quirin",
  sousTitre: "Année 2026-2027",

  // Couleurs de l'unité.
  couleurs: {
    principale: "#7b1e2e", // bordeaux
    secondaire: "#5d6166", // gris
    fond: "#efeeeb",       // gris clair du fond de page
  },

  // Logo affiché dans l'en-tête et logo affiché en bas de page. Vide = pas de logo.
  logo: "images/eclaireurs.png",
  logoPied: "images/scoutisme-mondial.png",

  // Couleur et logo de chaque patrouille (facultatif). Le nom doit être écrit
  // exactement comme dans le Google Sheet. Le site n'affiche que le texte entre parenthèses. Sans réglage, une couleur est attribuée
  // automatiquement et un fanion est dessiné.
  // Tant que l'image d'un logo n'existe pas dans images/, le fanion est affiché à la place.
  patrouilles: {
    "Addax (Colombes)": { couleur: "#4f8fc0", logo: "images/colombes.png" },
    "Kinixys (Cobras)": { couleur: "#2f7a46", logo: "images/cobras.png" },
    "Tobiano (Jaguars)": { couleur: "#d4a017", logo: "images/jaguars.png" },
    "Wapiti (Lions)": { couleur: "#c9772b", logo: "images/lions.png" },
    "Zorro (Cerfs)": { couleur: "#8a5a3b", logo: "images/cerfs.png" },
    "Aïdi (Vipères)": { couleur: "#6d4a8c", logo: "images/viperes.png" },
  },

  // Identifiant du Google Sheet : la partie entre /d/ et /edit dans son adresse.
  // Tant qu'il est vide, le site affiche les données d'exemple du dossier modele/.
  sheetId: "1iFtfsYzccsoCJKrBJG6v42VSMQlk-s_8QZ9JuqqK2ak",

  // Nom de l'onglet à lire. Vide = le premier onglet du tableau.
  onglet: "",
};
