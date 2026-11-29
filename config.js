// Configuration unique de MAYA-PAY. Modifiez ce fichier, pas le reste du code.
export const CONFIG = {
  appName: 'MAYA-PAY',
  currency: 'FCFA',

  // Indicatif pays retiré automatiquement si l'utilisateur le saisit (223 = Mali).
  countryCode: '223',
  // Nombre de chiffres du numéro national, indicatif exclu.
  numberDigits: { min: 8, max: 10 },
  amount: { min: 1, max: 5000000 },
  limits: { name: 40, description: 120 },

  // Photo / logo du vendeur affichée sur la page de paiement (carré, JPEG réduit sur le téléphone).
  photo: { side: 256, maxChars: 60000 },

  // Durées de validité proposées au vendeur à la création du lien (en heures, 720 maximum).
  validity: {
    default: 168,
    options: [
      { hours: 1, label: '1 heure' },
      { hours: 24, label: '24 heures' },
      { hours: 168, label: '7 jours' },
      { hours: 720, label: '30 jours' },
    ],
  },

  // Serveur (Supabase) : le numéro du vendeur et les formules USSD n'existent QUE dans la base
  // (voir maya-pay.sql). Ce site ne les contient jamais. La clé « publishable » est faite pour
  // être publique ; les tables sont fermées par RLS et seules des fonctions RPC sont accessibles.
  supabase: {
    url: 'https://zxmgwyrnfshrspplfxpf.supabase.co',
    key: 'sb_publishable_5I-c13DK_gRqIep_YwEBtg_g76CXbXG',
  },

  // Maya-Market : vitrine publique des boutiques publiées depuis MAYA-PAY (bouton de l'écran Payer).
  // Changez seulement cette adresse le jour où vous achetez votre propre domaine.
  marketUrl: 'https://boutiki.techmali.tech/',

  // Opérateurs proposés au client (les formules sont dans la base, table mayapay.operators).
  operators: [
    { id: 'orange', label: 'Orange Money' },
    { id: 'moov', label: 'Moov Money' },
  ],

  // Application Android : sur Android, le paiement n'est possible que depuis l'application MAYA-PAY
  // (le code USSD et le numéro du vendeur n'apparaissent alors dans aucun composeur).
  // apkUrl : adresse de l'APK (fichier à la racine du dépôt, ou lien GitHub Releases).
  app: {
    required: true,
    apkUrl: 'MAYA-PAY.apk',
    androidPackage: 'com.mayapay.app',
  },

  // Panneau publicitaire de l'accueil : les annonces (titre, texte, image, lien) sont créées UNIQUEMENT
  // par l'administrateur dans admin.html > « Publicité ». enabled:false masque le panneau pour tout le monde.
  ads: { enabled: true },

  // Maya Express (vitrine en ligne) : nombre maximum de produits par vitrine (30 côté serveur).
  // Boutiki : espace où les vitrines MAYA-PAY sont publiées (adresse publique = url + / + nom de la page).
  boutiki: { url: 'https://boutiki.techmali.tech' },

  express: { maxProducts: 30, thumbMaxChars: 9000 }, // photo de produit : petit JPEG carré (≈ 6 Ko), 12 000 caractères max côté serveur


  // Rafraîchissement automatique de la page de suivi du vendeur (secondes).
  trackRefreshSeconds: 10,
};
