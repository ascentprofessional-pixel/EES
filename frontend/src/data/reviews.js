// Les 3 avis principaux avec photos avant/après
export const MAIN_REVIEWS = [
  {
    id: 1,
    name: "CHEHLAFI A.",
    initials: "CA",
    city: "Lyon",
    date: "Janvier 2025",
    dateValue: new Date("2025-01-15"),
    rating: 5,
    text: "J'avais peur de l'arnaque au début mais franchement nickel. Ils sont venus à l'heure et ont fini en une matinée. Top.",
    reply: "Merci pour votre confiance et le partage de vos photos ! Nous comprenons la méfiance au départ, ravis d'avoir pu vous rassurer.",
    images: [
      "https://customer-assets.emergentagent.com/job_176bb40f-34c0-46f0-8c0d-322bd480c888/artifacts/b1l0rco7_0-10.jpeg",
      "https://customer-assets.emergentagent.com/job_176bb40f-34c0-46f0-8c0d-322bd480c888/artifacts/swgy5657_0-11.jpeg"
    ]
  },
  {
    id: 2,
    name: "ORCHEL R.",
    initials: "OR",
    city: "Toulouse",
    date: "Décembre 2024",
    dateValue: new Date("2024-12-10"),
    rating: 5,
    text: "L'entreprise a tenu toutes ses promesses et je suis satisfaite des travaux.",
    reply: "Merci beaucoup pour votre retour et vos photos, c'était un plaisir de travailler chez vous !",
    images: [
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/6otc0lsz_b9c8d1c2-6b44-4320-a6bb-c2ca3144f63d.jpg",
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/tuvyr30i_e75e316a-01dd-449d-9f9b-b751a6d1d0db.jpg"
    ]
  },
  {
    id: 3,
    name: "SABAS J.",
    initials: "SJ",
    city: "Nantes",
    date: "Novembre 2024",
    dateValue: new Date("2024-11-22"),
    rating: 5,
    text: "Ils ont fait leur installation rapidement et ils ont laissé le chantier propre en partant.",
    reply: "Merci pour votre partage ! La propreté du chantier est une priorité pour nos équipes.",
    images: [
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/joh3l57x_1-13%20-%20Modifie%CC%81.jpg",
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/szlt50dz_c801e76d-fca0-453d-9c05-5ff9e4acfe99.jpg"
    ]
  }
];

// Avis 4 étoiles mis en avant sur la page /avis
export const FEATURED_REVIEW = {
  id: 4,
  name: "GARNIER T.",
  initials: "GT",
  city: "Créteil",
  date: "Février 2025",
  dateValue: new Date("2025-02-08"),
  rating: 4,
  featured: true,
  text: "Ils sont venus avec le mauvais matériel au départ, ce n'est pas grave, ça peut arriver et je peux comprendre. L'entreprise s'est excusée et m'a offert l'isolation des planchers bas en bonus pour se faire pardonner, donc je les remercie quand même",
  reply: "Merci pour votre compréhension et votre patience. L'erreur de matériel venait de notre fournisseur, offrir l'isolation des planchers bas était la moindre des choses."
};
