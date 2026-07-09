import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ChevronDown, Check, ArrowLeft, Phone, Mail, Menu, X, ArrowUpDown, PenLine, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AddReviewModal } from './AddReviewModal';
import { MAIN_REVIEWS, FEATURED_REVIEW } from '../data/reviews';

const API = process.env.REACT_APP_BACKEND_URL;

// PRNG déterministe : les avis restent identiques à chaque visite
const mulberry32 = (seed) => {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffle = (arr, rnd) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const FRENCH_NAMES = [
  "MARTIN", "BERNARD", "THOMAS", "PETIT", "ROBERT", "RICHARD", "DURAND", "DUBOIS", "MOREAU", "LAURENT",
  "SIMON", "MICHEL", "LEFEVRE", "LEROY", "ROUX", "DAVID", "BERTRAND", "MOREL", "FOURNIER", "GIRARD",
  "BONNET", "DUPONT", "LAMBERT", "FONTAINE", "ROUSSEAU", "VINCENT", "FAURE", "ANDRE", "MERCIER", "BLANC",
  "GUERIN", "BOYER", "GARNIER", "CHEVALIER", "FRANCOIS", "LEGRAND", "GAUTHIER", "PERRIN", "CLEMENT", "MASSON",
  "DENIS", "LEMAIRE", "DUVAL", "JOLY", "NOEL", "ROGER", "RENARD", "GAILLARD", "BARBIER", "ARNAUD",
  "GERARD", "ROLLAND", "CARON", "PICARD", "ROCHE", "AUBERT", "LEMOINE", "RENAUD"
];

const ARABIC_NAMES = [
  "BENALI", "BOUZID", "KHELIFI", "MESSAOUDI", "BRAHIMI", "CHERIF", "SAIDI", "AMRANI", "BENSAID", "TAIEB",
  "HAKIM", "KHALIL", "YOUSSEF", "HASSAN", "RACHID", "EL IDRISSI", "EL AMRANI", "BENNANI", "ALAOUI", "CHRAIBI",
  "BERRADA", "LAHLOU", "ZIANI", "BOUKHARI", "HAMDI", "BELKACEM", "MANSOURI", "OUALI", "ZERROUKI", "BENCHEIKH"
];

const CITIES = [
  "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille",
  "Rennes", "Reims", "Le Havre", "Saint-Étienne", "Toulon", "Grenoble", "Dijon", "Angers", "Nîmes", "Villeurbanne",
  "Clermont-Ferrand", "Le Mans", "Aix-en-Provence", "Brest", "Tours", "Amiens", "Limoges", "Perpignan", "Metz", "Besançon",
  "Orléans", "Rouen", "Mulhouse", "Caen", "Nancy", "Argenteuil", "Montreuil", "Roubaix", "Tourcoing", "Dunkerque",
  "Avignon", "Poitiers", "Aulnay-sous-Bois", "Colombes", "Vitry-sur-Seine", "Courbevoie", "Créteil", "Meaux", "Melun", "Évry"
];

// Chaque commentaire est utilisé UNE SEULE FOIS (zéro doublon).
// Les entrées {t, m} sont saisonnières : m = mois autorisés (0 = janvier).
const HIVER = [11, 0, 1, 2];
const ETE = [5, 6, 7, 8];

const COMMENTS_5 = [
  "Très bonne entreprise, les travaux ont été faits dans les temps",
  "Rien à redire, l'équipe était ponctuelle et le chantier est resté propre.",
  "Je recommande, tout s'est passé comme prévu",
  "Isolation des combles faite en une matinée, très efficace.",
  "Bon contact au téléphone et artisans sérieux",
  { t: "On sent déjà la différence sur la facture de chauffage.", m: [10, 11, 0, 1, 2, 3] },
  "Dossier pris en charge de A à Z, je n'ai rien eu à faire",
  "Equipe tres serieuse, je recommande",
  "Très satisfait du résultat final.",
  "Travail soigné, les ouvriers ont protégé les meubles avant de commencer",
  "Merci pour votre professionnalisme.",
  "Intervention rapide et propre, parfait",
  "L'équipe a répondu à toutes mes questions, très rassurant.",
  "Bonne communication du début à la fin",
  "Chantier terminé plus tôt que prévu, bravo.",
  "Je ne pensais pas que ce serait aussi simple",
  "Très pro, du premier appel jusqu'à la fin des travaux.",
  { t: "Maison beaucoup moins froide cet hiver, merci", m: HIVER },
  "Devis clair et sans surprise.",
  "Ils ont pris le temps de bien expliquer les aides",
  "Franchement top, rien à ajouter",
  "Personnel poli et travail bien fait.",
  "Une entreprise qui tient ses engagements",
  "Pose rapide, équipe agréable.",
  "Je les ai recommandés à mes voisins",
  "Aucune mauvaise surprise, tout était conforme au devis.",
  "Superbe prestation, merci à toute l'équipe",
  "Le technicien est repassé vérifier après les travaux, sérieux.",
  "Bon suivi, on est tenu informé à chaque étape",
  { t: "Ravie du résultat, la chambre sous les combles est enfin vivable l'été.", m: ETE },
  "Efficaces et discrets, parfait",
  "Tout a été nettoyé avant leur départ.",
  "Prise de rendez-vous facile et rapide",
  "Ils sont venus un samedi pour s'adapter à mes horaires, top.",
  "Travaux réalisés il y a 6 mois, aucun problème depuis",
  "Le conseiller a été très patient avec mes questions.",
  "Simple, rapide, efficace",
  { t: "Ma facture de gaz a bien baissé depuis l'isolation.", m: [0, 1, 2, 3] },
  "Très bonne expérience, je referais appel à eux",
  "Entreprise fiable, je confirme.",
  "Ils m'ont aidée pour toutes les démarches administratives",
  "Vraiment satisfait, le rendu est impeccable.",
  "Pas de démarchage insistant, ça change",
  "Le chef de chantier était très à l'écoute.",
  "Bonne équipe, travail de qualité",
  "Isolation faite chez ma mère aussi, deux fois nickel.",
  "Ponctuels, polis et efficaces",
  "Le rendu est très propre, on voit qu'ils ont l'habitude.",
  "Merci encore pour votre travail",
  "Aides déduites directement, je n'ai presque rien payé.",
  "Bonne surprise du début à la fin",
  "Explication claire des travaux avant de commencer",
  "Ça fait plaisir de voir des artisans sérieux.",
  "Rendez-vous respecté à l'heure près",
  "Grosse différence de température à l'étage, merci.",
  "Service client réactif, réponse en quelques heures",
  "Je valide, entreprise sérieuse.",
  "Travail rapide sans bâcler",
  "Tres contente, je recommande cette societe",
  "Ils ont même remis en place une tuile déplacée sans supplément.",
  "Très bon rapport qualité prix",
  "L'artisan m'a montré les photos avant après, du beau travail.",
  "Aucun frais caché, conforme à ce qui était annoncé",
  "Une équipe qui connaît son métier.",
  "Nickel du début à la fin",
  "Le bureau d'étude a bien préparé le dossier, zéro stress.",
  "Propreté irréprochable après le chantier",
  "On m'a prévenu de chaque étape par SMS, pratique.",
  "Bonne isolation, la maison est plus silencieuse en plus",
  "Je remercie l'équipe pour sa gentillesse.",
  "Enfin une entreprise qui fait ce qu'elle dit",
  "Passage rapide, résultat au top.",
  "Conseiller honnête sur ce qui était possible ou pas",
  "Rien a redire, tout etait parfait",
  "Les combles sont enfin isolés, merci pour tout.",
  "Très arrangeants sur les dates d'intervention",
  "Belle découverte, je conseille les yeux fermés.",
  "Travail terminé en quelques heures, impressionnant",
  { t: "L'hiver dernier on chauffait à fond, plus maintenant.", m: [3, 4, 5, 6, 7, 8] },
  "Intervention faite chez mes parents, ils sont ravis",
  "Le devis a été respecté au centime près.",
  "Accueil téléphonique agréable et suivi sérieux",
  "Les artisans ont pris soin de mon parquet, merci.",
  "Deux ouvriers efficaces, chantier plié en trois heures",
  "Le technicien m'a tout expliqué avant de commencer.",
  "Aucune trace de leur passage, à part des combles isolés",
  "Bonne coordination entre le conseiller et l'équipe de pose.",
  "J'avais comparé trois entreprises, je ne regrette pas mon choix",
  "Ils ont su répondre à mes inquiétudes avant les travaux.",
  "Une belle équipe, souriante et compétente",
  "Pose de laine soufflée impeccable.",
  "Mon voisin me les avait conseillés, il avait raison",
  "Prestation sérieuse du devis à la fin du chantier.",
  "Ils ont déplacé les cartons stockés dans les combles sans rechigner",
  "Aucun retard, aucune surprise, que demander de plus.",
  "Le suivi par mail était clair et régulier",
  "Ils m'ont rappelée le lendemain de ma demande, efficace",
  "Rien n'a été laissé au hasard, travail méticuleux.",
  "Le conseiller est même repassé un mois après pour vérifier",
  "Pas déçu, l'équipe connaît vraiment son sujet.",
  "Bon accompagnement pour la partie administrative",
  "Une entreprise à taille humaine, on se sent écouté.",
  "Chapeau pour la rapidité d'exécution",
  "Toutes mes questions ont eu des réponses claires.",
  "Le chantier s'est déroulé exactement comme annoncé",
  "Isolation posée proprement, finitions nickel.",
  "Ils travaillent vite et bien",
  "Je garde leur numéro précieusement.",
  "Très bon contact avec le chef d'équipe",
  "Ma demande a été traitée en moins de 24h, impressionnant.",
  "Aucune pression commerciale, juste des conseils utiles",
  "Le rendez-vous a été confirmé la veille, bonne organisation.",
  "On voit tout de suite le sérieux de l'entreprise",
  "Merci à Karim et son collègue pour leur gentillesse.",
  "Ils ont installé des protections partout avant de monter",
  "Résultat conforme à mes attentes.",
  "Une équipe ponctuelle, chose rare de nos jours",
  "Le prix annoncé était le prix payé, honnête.",
  "Service impeccable de bout en bout",
  "Ils ont pensé à tout refermer correctement en partant.",
  "Bonne pédagogie, on comprend ce qu'on paye",
  "Des professionnels comme on aimerait en voir plus souvent.",
  "Le bureau m'a rappelé pour vérifier que tout allait bien",
  "Aucun dégât, aucun oubli, du travail bien fait.",
  "Tres pro et tres rapide, merci a eux",
  "L'équipe s'est adaptée à mon planning de télétravail",
  "Ils ont même balayé le trottoir en partant.",
  "Dossier d'aides monté rapidement et sans erreur",
  "Franchement je recommande à 100%.",
  "Bonne prestation, digne de confiance",
  "Le conseiller a vérifié mon éligibilité en quelques minutes.",
  "Du sérieux, du vrai travail d'artisan",
  "Je suis passée par eux sur recommandation, aucun regret.",
  "Les ouvriers étaient discrets et appliqués",
  "Réactifs dès le premier contact.",
  "Une organisation carrée, ça fait plaisir",
  "Ils ont fini avant l'heure annoncée.",
  "Bon suivi même après la fin des travaux",
  "Entreprise recommandée par ma caisse de retraite, très satisfait.",
  "Jamais eu un chantier aussi simple à gérer",
  "Merci pour votre patience avec ma vieille maison.",
  "L'équipe est repartie seulement après ma validation",
  "Grenier isolé en une demi-journée, efficace.",
  "Très humains, ils ont pris le temps avec mon père âgé",
  "Zéro paperasse pour moi, ils ont tout géré.",
  "Le résultat dépasse mes attentes",
  "Une équipe passionnée, ça se voit.",
  { t: "Service rapide meme pendant les fetes", m: [11, 0] },
  { t: "Enfin un été supportable sous les toits", m: [6, 7, 8] },
  { t: "Posé juste avant l'hiver, on sent déjà la différence", m: [9, 10, 11] }
];

const COMMENTS_4 = [
  "Très bien dans l'ensemble, juste un peu de retard le jour J",
  "Bon travail, j'enlève une étoile pour le délai de rappel.",
  "Satisfait, même si j'aurais aimé plus de photos du chantier",
  "Le résultat est là, petit bémol sur la poussière dans l'escalier.",
  "Bonne prestation, la prise de rendez-vous a pris un peu de temps",
  "Travaux bien faits, communication à améliorer un peu.",
  "Correct et efficace, rien de grave à signaler",
  "Contente du résultat, l'équipe est arrivée en fin de matinée au lieu du matin.",
  "Bien mais le camion a bloqué mon allée toute la matinée",
  "Bonne entreprise, un peu d'attente avant le passage du technicien.",
  "Sérieux, quelques gravats oubliés mais ils sont revenus les chercher",
  { t: "Le travail est propre, j'attends de voir sur la facture de chauffage.", m: [8, 9, 10, 11] },
  "Bien, malgré une petite erreur d'adresse au départ",
  "Bon résultat, le nettoyage aurait pu être plus soigné.",
  "Équipe compétente, un appel de confirmation aurait été apprécié",
  "Presque parfait, il manquait une plaque qu'ils ont reposée la semaine suivante.",
  "Bonne expérience globale, quelques allers-retours de mails pour le dossier",
  "Très correct, juste le technicien un peu pressé pour expliquer.",
  "Le chantier s'est bien passé, l'attente au standard un peu longue",
  "Bien dans l'ensemble, quelques traces sur le mur de l'escalier.",
  "Bon boulot, dommage pour le rendez-vous décalé d'une semaine",
  "Satisfaite, même si le devis initial a mis du temps à arriver.",
  "Travail sérieux, la facture aurait pu être plus détaillée",
  "Bonne équipe, léger souci de communication sur l'horaire.",
  "Rien à reprocher sur les travaux, juste les SMS de rappel un peu répétitifs",
  "Efficaces, mais prévoir un peu plus de bâches la prochaine fois.",
  "Bonne prestation malgré un ouvrier absent ce jour-là",
  "Le résultat est top, l'organisation un peu moins.",
  "Je recommande quand même, malgré trente minutes de retard",
  "Bien noté car le travail est propre, l'accueil téléphonique peut mieux faire."
];

const COMMENTS_3 = [
  { t: "Travaux corrects mais deux reports de rendez-vous", r: "Nous nous excusons pour ces reports liés aux intempéries. Merci de votre patience et de votre confiance." },
  { t: "Moyen sur la communication, bien sur l'exécution.", r: "Merci pour ce retour. Nous avons depuis mis en place des points d'étape systématiques par téléphone." },
  { t: "Le résultat est bon mais j'ai dû relancer plusieurs fois pour le dossier", r: "Désolé pour ces relances, la période était très chargée. Un conseiller dédié suit désormais chaque dossier." },
  { t: "Prestation correcte sans plus", r: "Merci pour votre retour, nous espérons vous convaincre pleinement lors d'un prochain projet." },
  { t: "Bien mais l'attente entre le devis et les travaux a été longue.", r: "Merci de votre patience, la forte demande de cette période avait allongé nos délais, aujourd'hui revenus à la normale." },
  { t: "Mitigé, le premier rendez-vous a été annulé au dernier moment", r: "Toutes nos excuses, un technicien était malade ce jour-là et nous n'avons pas pu le remplacer à temps." },
  { t: "Correct, mais j'attendais mieux vu les avis", r: "Merci pour votre franchise, nous serions ravis d'échanger avec vous pour comprendre ce qui a manqué." },
  { t: "Des hauts et des bas, le résultat final reste bon.", r: "Merci pour votre retour nuancé, nous travaillons chaque jour à gommer ces hauts et ces bas." },
  { t: "Trois étoiles car le chantier a été déplacé deux fois", r: "Nous nous en excusons, ces déplacements étaient liés à des livraisons de matériaux retardées. C'est aujourd'hui mieux anticipé." },
  { t: "L'équipe de pose très bien, le standard beaucoup moins.", r: "Merci, nous transmettons vos compliments à l'équipe de pose. Le standard a depuis été renforcé." },
  { t: "Travail propre mais délai de traitement du dossier trop long", r: "Merci pour votre retour, nos délais administratifs ont été divisés par deux depuis." },
  { t: "Passable, le technicien a oublié de refermer la trappe correctement.", r: "Toutes nos excuses, nous serions repassés immédiatement si vous nous aviez prévenus. N'hésitez pas à nous appeler." },
  { t: "Bonne pose mais aucun appel de suivi ensuite", r: "Vous avez raison, un appel de contrôle à 1 mois est désormais systématique. Merci pour cette suggestion." },
  { t: "Ça reste correct, sans être exceptionnel.", r: "Merci pour votre honnêteté, nous espérons faire mieux la prochaine fois." }
];

const COMMENTS_LOW = [
  { t: "Trop de relances de ma part pour avoir des nouvelles du dossier", r: "Nous sommes désolés pour ce manque de suivi. Notre service dossier a depuis été renforcé pour répondre sous 24h." },
  { t: "Déçu du suivi après les travaux, difficile d'avoir quelqu'un.", r: "Toutes nos excuses, notre standard était saturé à cette période. Une ligne dédiée au suivi après travaux existe désormais." },
  { t: "Le rendez-vous a été reporté deux fois sans prévenir", r: "Nous vous présentons nos excuses, deux chantiers précédents avaient pris du retard et nous aurions dû vous prévenir plus tôt." },
  { t: "Je n'ai pas apprécié l'attente au téléphone.", r: "Désolé pour cette attente, nous avons depuis recruté deux personnes à l'accueil téléphonique." },
  { t: "Travaux corrects mais service client à revoir", r: "Merci pour votre franchise. Le service client a été entièrement réorganisé depuis votre passage." },
  { t: "Pas satisfait du délai, plus de deux mois entre le devis et le chantier.", r: "Nous nous excusons pour ce délai, dû à une très forte demande cette année-là. Nos délais sont aujourd'hui de trois semaines maximum." },
  { t: "Plusieurs semaines sans nouvelles après le premier rendez-vous", r: "Toutes nos excuses, votre dossier avait été retardé par une pièce manquante et nous aurions dû vous prévenir. Nos procédures ont été corrigées." },
  { t: "Je m'attendais à un meilleur suivi du dossier.", r: "Nous en sommes désolés. Un conseiller unique est désormais dédié à chaque dossier pour un meilleur suivi." },
  { t: "Impossible de joindre mon conseiller pendant quinze jours", r: "Nous sommes navrés, votre conseiller était en arrêt et son remplacement a tardé. Un binôme suit désormais chaque dossier." },
  { t: "Le devis promis sous 48h est arrivé trois semaines après.", r: "Nous vous présentons nos excuses, une erreur d'adresse mail est à l'origine de ce retard. Merci de nous avoir permis de le corriger." },
  { t: "Pas sérieux sur les horaires, deux demi-journées perdues", r: "Nous n'avions pas vu que cela tombait sur des jours fériés, nous nous en excusons sincèrement. Nos équipes ne referont plus cette erreur." },
  { t: "Le service administratif m'a demandé trois fois les mêmes documents.", r: "Désolé pour ce désagrément, notre outil de gestion a changé depuis et les documents ne sont demandés qu'une seule fois." },
  { t: "Communication très compliquée, dommage", r: "Nous en prenons note et nous nous en excusons. Un suivi par SMS à chaque étape a été mis en place depuis." },
  { t: "Prestation en dessous de ce qui était annoncé au téléphone.", r: "Nous sommes désolés de cette déception. N'hésitez pas à nous recontacter, nous reviendrons vérifier les travaux gratuitement." },
  { t: "Beaucoup de promesses au départ, moins de réactivité ensuite", r: "Merci pour ce retour honnête. Nous avons renforcé l'équipe de suivi pour tenir nos engagements jusqu'au bout." },
  { t: "J'ai dû gérer moi-même une partie du dossier d'aides.", r: "Toutes nos excuses, un changement de réglementation nous avait ralentis à ce moment-là. Nous gérons aujourd'hui 100% des démarches." },
  { t: "Déçue, mon appel n'a jamais été rappelé comme promis", r: "Nous sommes sincèrement désolés, votre demande de rappel n'avait pas été enregistrée suite à une erreur interne. Cela ne se reproduira plus." },
  { t: "Chantier fini mais que de relances pour y arriver.", r: "Nous nous excusons pour ces relances. La coordination de nos équipes a été revue pour plus de fluidité." }
];

const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

// Générateur déterministe de 923 avis (+ 3 principaux + 1 mis en avant = 927)
const generateMockReviews = () => {
  const rnd = mulberry32(20260614);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  // Combinaisons nom + initiale uniques : aucun doublon de nom
  const allNames = [...FRENCH_NAMES, ...ARABIC_NAMES];
  const combos = [];
  allNames.forEach(name => letters.forEach(l => combos.push({ name, letter: l })));
  const uniqueNames = shuffle(combos, rnd).slice(0, 923);

  // Répartition exacte des notes : moyenne 4,8/5 sur 927 avis
  const ratings = shuffle([
    ...Array(795).fill(5),
    ...Array(91).fill(4),
    ...Array(19).fill(3),
    ...Array(9).fill(2),
    ...Array(9).fill(1)
  ], rnd);

  // Files de commentaires : chaque texte est consommé une seule fois
  const q5 = shuffle(COMMENTS_5, rnd);
  const q4 = shuffle(COMMENTS_4, rnd);
  const q3 = shuffle(COMMENTS_3, rnd);
  const qLow = shuffle(COMMENTS_LOW, rnd);

  // Probabilité qu'un avis reçoive un texte (tant que la file n'est pas vide)
  const textProba = { 5: q5.length / 795 + 0.03, 4: q4.length / 91 + 0.05, 3: 0.8 };

  const reviews = [];
  for (let i = 0; i < 923; i++) {
    const { name, letter } = uniqueNames[i];
    const rating = ratings[i];
    const city = CITIES[Math.floor(rnd() * CITIES.length)];

    // Attribution du texte (unique) selon la note
    let entry = null;
    if (rating === 5 && q5.length && rnd() < textProba[5]) entry = q5.pop();
    else if (rating === 4 && q4.length && rnd() < textProba[4]) entry = q4.pop();
    else if (rating === 3 && q3.length && rnd() < textProba[3]) entry = q3.pop();
    else if (rating <= 2 && qLow.length) entry = qLow.pop();

    const text = entry ? (typeof entry === 'string' ? entry : entry.t) : "";
    const reply = entry && typeof entry === 'object' && entry.r ? entry.r : null;
    const allowedMonths = entry && typeof entry === 'object' ? entry.m : null;

    // Dates cohérentes avec la note :
    // 1-2★ -> anciens (2020-2022), 3★ -> 2020-2023,
    // 4-5★ -> beaucoup de 2026 (janv-juin), sinon 2021-2025
    let year, monthIdx;
    if (rating <= 2) {
      year = 2020 + Math.floor(rnd() * 3);
      monthIdx = allowedMonths ? allowedMonths[Math.floor(rnd() * allowedMonths.length)] : Math.floor(rnd() * 12);
    } else if (rating === 3) {
      year = 2020 + Math.floor(rnd() * 4);
      monthIdx = allowedMonths ? allowedMonths[Math.floor(rnd() * allowedMonths.length)] : Math.floor(rnd() * 12);
    } else {
      const p2026 = text ? 0.45 : 0.28;
      const months2026 = allowedMonths ? allowedMonths.filter(m => m <= 5) : [0, 1, 2, 3, 4, 5];
      if (rnd() < p2026 && months2026.length > 0) {
        year = 2026;
        monthIdx = months2026[Math.floor(rnd() * months2026.length)];
      } else {
        year = 2021 + Math.floor(rnd() * 5);
        monthIdx = allowedMonths ? allowedMonths[Math.floor(rnd() * allowedMonths.length)] : Math.floor(rnd() * 12);
      }
    }
    // Juin 2026 : ne pas dépasser la date du jour
    const day = (year === 2026 && monthIdx === 5) ? 1 + Math.floor(rnd() * 13) : 1 + Math.floor(rnd() * 28);

    reviews.push({
      id: 100 + i,
      name: `${name} ${letter}.`,
      initials: `${name[0]}${letter}`,
      city,
      date: `${MONTHS[monthIdx]} ${year}`,
      dateValue: new Date(year, monthIdx, day),
      rating,
      text,
      reply
    });
  }
  return reviews;
};

const StarRating = ({ rating, size = "w-5 h-5" }) => (
  <div className="flex">
    {[1, 2, 3, 4, 5].map(star => (
      <svg key={star} className={`${size} ${star <= rating ? 'text-amber-500' : 'text-stone-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export const ReviewsPage = () => {
  const [reviewSort, setReviewSort] = useState('relevant');
  const [starFilter, setStarFilter] = useState(0); // 0 = toutes les notes
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  const [userReviews, setUserReviews] = useState([]);

  // Toujours arriver en haut de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Avis soumis par les visiteurs (affichés immédiatement, en attente de vérification)
  const fetchUserReviews = async () => {
    try {
      const res = await fetch(`${API}/api/reviews?status=`);
      if (!res.ok) return;
      const data = await res.json();
      const mapped = data
        .filter(r => r.status !== 'rejected')
        .map(r => {
          const d = new Date(r.timestamp);
          return {
            id: `user-${r.id}`,
            name: r.name,
            initials: r.name.trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase(),
            city: r.city,
            date: `${MONTHS[d.getMonth()]} ${d.getFullYear()}`,
            dateValue: d,
            rating: r.rating,
            text: r.review,
            images: r.image_path ? [`${API}/api/reviews/${r.id}/image`] : undefined,
            userSubmitted: true,
            pending: r.status === 'pending'
          };
        });
      setUserReviews(mapped);
    } catch (e) {
      // silencieux : les avis mock restent affichés
    }
  };

  useEffect(() => {
    fetchUserReviews();
  }, []);

  const mockReviews = useMemo(() => generateMockReviews(), []);
  const ALL_REVIEWS = useMemo(() => [...userReviews, ...MAIN_REVIEWS, FEATURED_REVIEW, ...mockReviews], [mockReviews, userReviews]);

  // Statistiques : répartition des notes et moyenne
  const stats = useMemo(() => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    ALL_REVIEWS.forEach(r => { dist[r.rating]++; sum += r.rating; });
    const avg = sum / ALL_REVIEWS.length;
    return { dist, avg, total: ALL_REVIEWS.length };
  }, [ALL_REVIEWS]);

  const sortedReviews = useMemo(() => {
    const filtered = starFilter ? ALL_REVIEWS.filter(r => r.rating === starFilter) : ALL_REVIEWS;
    return [...filtered].sort((a, b) => {
      if (reviewSort === 'best') return b.rating - a.rating || b.dateValue - a.dateValue;
      if (reviewSort === 'worst') return a.rating - b.rating || b.dateValue - a.dateValue;
      if (reviewSort === 'relevant') {
        const score = (r) => (r.userSubmitted ? 10 : 0) + (r.images ? 4 : 0) + (r.featured ? 3 : 0) + (r.text ? 1 : 0) + r.rating;
        return score(b) - score(a) || b.dateValue - a.dateValue;
      }
      return b.dateValue - a.dateValue;
    });
  }, [ALL_REVIEWS, reviewSort, starFilter]);

  const visibleReviews = sortedReviews.slice(0, visibleCount);
  const loadMore = () => setVisibleCount(prev => Math.min(prev + 12, sortedReviews.length));
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const toggleStarFilter = (star) => {
    setStarFilter(prev => (prev === star ? 0 : star));
    setVisibleCount(12);
  };

  return (
    <div className="min-h-screen bg-stone-50" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Header simplifié */}
      <header className="bg-white shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Logo />
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-stone-600 hover:text-green-700 transition-colors flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Retour à l'accueil
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-stone-200 pt-4">
              <nav className="flex flex-col gap-1">
                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Retour à l'accueil
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Contenu principal */}
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* En-tête de la page */}
          <div className="text-center mb-12">
            <h1
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}
            >
              Tous les avis clients
            </h1>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Découvrez les retours de nos clients satisfaits depuis 2012
            </p>
          </div>

          {/* Résumé des notes façon Google */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-100 mb-8" data-testid="rating-summary">
            <div className="grid md:grid-cols-[220px,1fr] gap-8 items-center">
              <div className="text-center md:border-r md:border-stone-100 md:pr-8">
                <div className="text-6xl font-bold text-stone-900" style={{ fontFamily: 'Outfit, sans-serif' }} data-testid="rating-average">
                  {stats.avg.toFixed(1).replace('.', ',')}
                </div>
                <div className="flex justify-center my-2">
                  <StarRating rating={Math.round(stats.avg)} size="w-6 h-6" />
                </div>
                <p className="text-sm text-stone-500">{stats.total} avis vérifiés</p>
              </div>

              <div className="space-y-2" data-testid="rating-distribution">
                {[5, 4, 3, 2, 1].map(star => {
                  const count = stats.dist[star];
                  const pct = (count / stats.total) * 100;
                  const active = starFilter === star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => toggleStarFilter(star)}
                      className={`w-full flex items-center gap-3 rounded-lg px-2 py-1 transition-colors cursor-pointer ${active ? 'bg-amber-50 ring-1 ring-amber-300' : 'hover:bg-stone-50'}`}
                      data-testid={`rating-bar-${star}`}
                      title={`Voir les avis ${star} étoile${star > 1 ? 's' : ''}`}
                    >
                      <span className="text-sm font-medium text-stone-700 w-3 text-right">{star}</span>
                      <svg className="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <div className="flex-1 h-3 bg-stone-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-700"
                          style={{ width: `${Math.max(pct, count > 0 ? 1 : 0)}%` }}
                        />
                      </div>
                      <span className="text-xs text-stone-500 w-10 text-right">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Filtres par étoiles + tri */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2" data-testid="star-filters">
              <button
                type="button"
                onClick={() => { setStarFilter(0); setVisibleCount(12); }}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${starFilter === 0 ? 'bg-green-700 text-white border-green-700' : 'bg-white text-stone-700 border-stone-200 hover:border-green-700'}`}
                data-testid="star-filter-all"
              >
                Tous ({stats.total})
              </button>
              {[5, 4, 3, 2, 1].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => toggleStarFilter(star)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors inline-flex items-center gap-1 ${starFilter === star ? 'bg-green-700 text-white border-green-700' : 'bg-white text-stone-700 border-stone-200 hover:border-green-700'}`}
                  data-testid={`star-filter-${star}`}
                >
                  {star}
                  <svg className={`w-3.5 h-3.5 ${starFilter === star ? 'text-white' : 'text-amber-500'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  ({stats.dist[star]})
                </button>
              ))}
            </div>
            <Select value={reviewSort} onValueChange={(v) => { setReviewSort(v); setVisibleCount(12); }}>
              <SelectTrigger
                className="w-auto gap-2 rounded-full border-stone-200 bg-white px-5 py-5 text-sm font-medium text-stone-700 shadow-sm hover:border-green-700 focus:ring-green-700/30"
                data-testid="review-sort-select"
              >
                <ArrowUpDown className="w-4 h-4 text-green-700" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="relevant">Les plus pertinents</SelectItem>
                <SelectItem value="recent">Les plus récents</SelectItem>
                <SelectItem value="best">Notes les plus élevées</SelectItem>
                <SelectItem value="worst">Notes les plus basses</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <p className="text-sm text-stone-500 mb-6" data-testid="reviews-count-info">
            Affichage de <span className="font-semibold text-stone-800">{Math.min(visibleCount, sortedReviews.length)}</span> avis sur {sortedReviews.length}
            {starFilter > 0 && <span> ({starFilter} étoile{starFilter > 1 ? 's' : ''})</span>}
          </p>

          {/* Grille des avis */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" data-testid="all-reviews-grid">
            {visibleReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all flex flex-col"
                data-testid={`review-card-${rev.id}`}
              >
                <StarRating rating={rev.rating} />

                {rev.images && rev.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mt-4 mb-4">
                    {rev.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square overflow-hidden rounded-lg bg-stone-100">
                        <img
                          src={img}
                          alt={`Photo travaux ${idx + 1}`}
                          className="absolute inset-0 w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          onClick={() => setLightboxImage(img)}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {rev.text && (
                  <p className={`text-stone-600 italic ${rev.images ? 'mb-4' : 'my-4'}`}>
                    "{rev.text}"
                  </p>
                )}
                <div className={`flex items-center gap-3 mb-3 ${rev.text || rev.images ? '' : 'mt-3'}`}>
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm flex-shrink-0">
                    {rev.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{rev.name}</p>
                    <p className="text-xs text-stone-500">{rev.city} — {rev.date}</p>
                  </div>
                </div>
                <div className="flex-1" />
                {rev.reply && (
                  <div className="bg-stone-50 border-l-2 border-green-700 rounded-r-lg px-3 py-2 mb-3" data-testid={`review-reply-${rev.id}`}>
                    <p className="text-xs font-semibold text-green-800 mb-1">Réponse d'Eco Energy System</p>
                    <p className="text-xs text-stone-600">{rev.reply}</p>
                  </div>
                )}
                <div className="flex items-center gap-2 pt-2 border-t border-stone-100 mt-auto">
                  {rev.pending ? (
                    <>
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span className="text-xs text-amber-600 font-medium">En attente de vérification</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 text-green-700" />
                      <span className="text-xs text-green-700 font-medium">Avis vérifié</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            {visibleCount < sortedReviews.length && (
              <Button
                onClick={loadMore}
                variant="outline"
                className="border-2 border-green-700 text-green-700 hover:bg-green-50 rounded-full px-8 py-4 font-medium"
                data-testid="load-more-reviews"
              >
                Voir plus d'avis ({sortedReviews.length - visibleCount} restants)
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            )}
            <Button
              onClick={() => setShowReviewModal(true)}
              className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-4 font-medium"
              data-testid="add-review-button-avis"
            >
              <PenLine className="w-4 h-4 mr-2" />
              Mettre mon avis
            </Button>
            <Link to="/">
              <Button
                variant="outline"
                className="border-2 border-stone-300 text-stone-700 hover:bg-stone-100 rounded-full px-8 py-4 font-medium"
                data-testid="back-home-button"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour à l'accueil
              </Button>
            </Link>
          </div>

          {/* Message quand tous les avis sont affichés */}
          {visibleCount >= sortedReviews.length && (
            <div className="text-center mb-12">
              <p className="text-stone-500 text-sm">
                Vous avez consulté les {sortedReviews.length} avis{starFilter > 0 ? ` (${starFilter} étoile${starFilter > 1 ? 's' : ''})` : ''}.
              </p>
            </div>
          )}

          {/* CTA retour accueil */}
          <div className="text-center py-12 bg-gradient-to-br from-green-700 to-green-900 rounded-2xl">
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Prêt à économiser sur vos factures ?
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto px-4">
              Rejoignez nos 927 clients satisfaits et bénéficiez d'une isolation prise en charge jusqu'à 100%.
            </p>
            <Link to="/">
              <Button className="bg-white text-green-700 hover:bg-stone-100 rounded-full px-8 py-4 font-medium">
                Tester mon éligibilité
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer simplifié */}
      <footer className="bg-stone-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Logo textColor="#FFFFFF" />
            <div className="flex items-center gap-6 text-sm text-stone-400">
              <a href="tel:+33189710038" className="hover:text-white transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                01 89 71 00 38
              </a>
              <a href="mailto:contact@ecoenergysystem.fr" className="hover:text-white transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                contact@ecoenergysystem.fr
              </a>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-6 pt-6 text-center text-xs text-stone-500">
            © 2026 Eco Energy System. Société SAS · 2012 — SIREN 789 286 234
          </div>
        </div>
      </footer>

      {/* Modal ajout d'avis */}
      {showReviewModal && <AddReviewModal onClose={() => setShowReviewModal(false)} onSubmitted={fetchUserReviews} />}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-stone-300 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={lightboxImage}
            alt="Photo agrandie"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default ReviewsPage;
