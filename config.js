/* ============================================================
   RÉGLAGES DE L'APPLI COMMANDE STOCK SINEO
   (le seul fichier à modifier à la main)
   ============================================================ */
window.CONFIG = {
  agence: "Agence de Poitiers",

  // Les personnes qui passent les commandes. Le bon PDF part à leur adresse.
  personnes: [
    { nom: "B. Lartigue", mail: "b.lartigue@sineo.eu" },
    { nom: "K. Noel",     mail: "k.noel@sineo.eu" },
    { nom: "L. Faucher",  mail: "l.faucher@sineo.eu" }
  ],

  // Envoi automatique du mail : coller ici l'adresse du script Google
  // (elle se termine par /exec). Laisser "" tant que le script n'est pas installé :
  // l'appli passe alors par le menu de partage du téléphone.
  scriptUrl: "https://script.google.com/macros/s/AKfycbxND2J3dBYpk8ZYoD0mviKBa8XAmdEozno7ol58tNjrvyCVsDwesHSyBcA6KvPas_w/exec",

  // Même mot que CLE dans le script Google (empêche quelqu'un d'autre d'utiliser le script).
  cle: "sineo-stock-2026"
};
