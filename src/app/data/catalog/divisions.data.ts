import { Division } from '@core/models/catalog.model';
import { text } from './catalog.builders';

/** Every division, in display order. Hidden ones are filtered out in ./index.ts. */
export const ALL_DIVISIONS: readonly Division[] = [
  {
    id: 'life-science',
    index: '01',
    accent: 'bio',
    title: text('Sciences de la vie & laboratoires médicaux', 'Life Science & Medical Laboratories'),
    shortTitle: text('Sciences de la vie & médical', 'Life Science & Medical'),
    tagline: text(
      'Diagnostic, biologie, analyses et recherche biomédicale.',
      'Diagnostics, biology, clinical analysis and biomedical research.',
    ),
    description: text(
      "Des équipements fiables pour les laboratoires d'analyses médicales, les laboratoires hospitaliers, l'industrie pharmaceutique et les centres de recherche biomédicale — de l'automate de biochimie au poste de sécurité microbiologique.",
      'Reliable equipment for medical analysis laboratories, hospital labs, the pharmaceutical industry and biomedical research centres — from clinical chemistry analyzers to biosafety cabinets.',
    ),
    audiences: [
      text("Laboratoires d'analyses médicales", 'Medical analysis laboratories'),
      text('Laboratoires hospitaliers', 'Hospital laboratories'),
      text('Industrie pharmaceutique', 'Pharmaceutical industry'),
      text('Recherche biomédicale', 'Biomedical research'),
    ],
  },
  {
    id: 'cleanroom',
    index: '02',
    accent: 'clean',
    title: text('Salle blanche & environnement propre', 'Cleanroom & Clean Environment'),
    shortTitle: text('Salle blanche', 'Cleanroom'),
    tagline: text(
      'Filtration HEPA/ULPA, FFU, douches à air, passe-plats et postes de travail propres.',
      'HEPA/ULPA filtration, FFUs, air showers, pass boxes and clean workstations.',
    ),
    description: text(
      "Tout l'équipement pour concevoir, équiper et exploiter une salle blanche : filtration de l'air, unités de soufflage, sas pour le personnel et le matériel, hottes à flux laminaire, isolateurs et cabines propres — de la classe ISO 8 à la classe ISO 1.",
      'Everything needed to design, equip and run a clean room: air filtration, air supply units, personnel and material airlocks, laminar flow hoods, isolators and clean booths — from ISO Class 8 down to ISO Class 1.',
    ),
    audiences: [
      text('Fabs de semi-conducteurs & électronique', 'Semiconductor & electronics fabs'),
      text('Production pharmaceutique & biotech', 'Pharmaceutical & biotech production'),
      text('Hôpitaux & laboratoires', 'Hospitals & laboratories'),
      text('Industrie agroalimentaire', 'Food industry'),
    ],
  },
  {
    id: 'nuclear',
    index: '03',
    accent: 'nuclear',
    title: text('Équipements nucléaires & radioprotection', 'Nuclear Equipment & Radiation Protection'),
    shortTitle: text('Nucléaire', 'Nuclear'),
    tagline: text(
      'Postes blindés, stockage, déchets, portes et écrans de radioprotection.',
      'Shielded workstations, storage, waste, doors and radiation screens.',
    ),
    description: text(
      'Des équipements blindés au plomb pour manipuler, stocker et éliminer les sources radioactives et protéger le personnel — en médecine nucléaire, en radiopharmacie, en laboratoire de recherche et dans l’industrie nucléaire.',
      'Lead-shielded equipment to handle, store and dispose of radioactive sources and to protect staff — in nuclear medicine, radiopharmacy, research laboratories and the nuclear industry.',
    ),
    audiences: [
      text('Services de médecine nucléaire', 'Nuclear medicine departments'),
      text('Radiopharmacies', 'Radiopharmacies'),
      text('Centres de recherche', 'Research centres'),
      text('Industrie nucléaire', 'Nuclear industry'),
    ],
  },
  {
    id: 'advanced-technologies',
    index: '04',
    accent: 'tech',
    // Hidden for now: set to false (or remove) to bring the division and its 8 domains back.
    hidden: true,
    title: text('Microélectronique & technologies avancées', 'Microelectronics & Advanced Technologies'),
    shortTitle: text('Microélectronique & Nucléaire', 'Microelectronics & Nuclear'),
    tagline: text(
      'Microélectronique, nanotechnologies, photonique, matériaux, RF, magnétisme et nucléaire.',
      'Microelectronics, nanotechnology, photonics, materials, RF, magnetism and nuclear.',
    ),
    description: text(
      "Des solutions de fabrication, de mesure et de caractérisation pour les salles blanches, les laboratoires de semi-conducteurs, la photonique, les matériaux avancés, la RF, le magnétisme et les technologies nucléaires.",
      'Fabrication, measurement and characterisation solutions for clean rooms, semiconductor labs, photonics, advanced materials, RF, magnetism and nuclear technologies.',
    ),
    audiences: [
      text('Laboratoires de microélectronique', 'Microelectronics laboratories'),
      text('Centres de recherche semi-conducteurs', 'Semiconductor research centres'),
      text('Aéronautique & industrie de pointe', 'Aerospace & high-tech industry'),
      text('Nucléaire & applications réglementées', 'Nuclear & regulated applications'),
    ],
  },
];
