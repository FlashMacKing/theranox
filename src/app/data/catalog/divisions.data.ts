import { Division } from '@core/models/catalog.model';
import { text } from './catalog.builders';

export const DIVISIONS: readonly Division[] = [
  {
    id: 'life-science',
    index: '01',
    accent: 'bio',
    title: text('Life Science & Laboratoires Médicaux', 'Life Science & Medical Laboratories'),
    shortTitle: text('Life Science & Médical', 'Life Science & Medical'),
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
    id: 'advanced-technologies',
    index: '02',
    accent: 'tech',
    title: text('Microélectronique & Technologies Avancées', 'Microelectronics & Advanced Technologies'),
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
