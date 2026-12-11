import { Domain } from '@core/models/catalog.model';
import { product, text } from './catalog.builders';

export const LIFE_SCIENCE_DOMAINS: readonly Domain[] = [
  {
    slug: 'clinical-diagnostics',
    divisionId: 'life-science',
    code: 'LS-01',
    icon: 'flask',
    name: text('Diagnostic & laboratoires médicaux', 'Clinical Diagnostics & Medical Labs'),
    headline: 'Laboratory & Life Science Solutions',
    summary: text(
      "Analyseurs, imagerie et équipements pour les laboratoires d'analyses médicales et hospitaliers.",
      'Analyzers, imaging and equipment for medical analysis and hospital laboratories.',
    ),
    description: text(
      "THERANOX propose une gamme d'équipements destinés aux laboratoires d'analyses médicales, aux laboratoires hospitaliers, aux laboratoires pharmaceutiques et aux centres de recherche biomédicale.",
      'THERANOX supplies equipment for medical analysis laboratories, hospital laboratories, pharmaceutical laboratories and biomedical research centres.',
    ),
    applications: [
      text('Biologie médicale de routine et urgences', 'Routine and emergency clinical biology'),
      text('Diagnostic moléculaire et infectiologie', 'Molecular diagnostics and infectious disease'),
      text('Contrôle qualité pharmaceutique', 'Pharmaceutical quality control'),
      text('Biobanques et conservation des échantillons', 'Biobanking and sample storage'),
    ],
    products: [
      product('Clinical Chemistry Analyzers', 'Équipements de biochimie clinique'),
      product('Hematology Analyzers', "Analyseurs d'hématologie"),
      product('Immunoassay Analyzers', "Analyseurs d'immunologie"),
      product('Microbiology Equipment', 'Équipements de microbiologie'),
      product('Molecular Biology Equipment', 'Équipements de biologie moléculaire'),
      product('PCR & qPCR Systems', 'PCR et qPCR'),
      product('Clinical Centrifuges', 'Centrifugeuses de laboratoire'),
      product('Microscopes & Imaging Systems', "Microscopes et systèmes d'imagerie"),
      product('Medical Refrigerators & Freezers', 'Réfrigérateurs et congélateurs médicaux'),
      product('Incubators & Drying Ovens', 'Incubateurs et étuves'),
      product('Biosafety Cabinets & Fume Hoods', 'PSM et hottes de laboratoire'),
      product('Sample Automation & Preparation', 'Automatisation et préparation des échantillons'),
    ],
  },
  {
    slug: 'life-science-research',
    divisionId: 'life-science',
    code: 'LS-02',
    icon: 'dna',
    name: text('Recherche en sciences de la vie & R&D', 'Life Science Research & R&D'),
    headline: 'Life Science Research & Laboratory Equipment',
    summary: text(
      'Culture cellulaire, sécurité biologique, préparation et consommables pour la recherche.',
      'Cell culture, biosafety, sample preparation and consumables for research labs.',
    ),
    description: text(
      'Des équipements de paillasse aux systèmes de culture cellulaire, THERANOX équipe les laboratoires de recherche en sciences de la vie avec des solutions robustes et conformes.',
      'From benchtop instruments to cell culture systems, THERANOX equips life science research laboratories with robust, compliant solutions.',
    ),
    applications: [
      text('Culture cellulaire et thérapie cellulaire', 'Cell culture and cell therapy'),
      text('Biologie moléculaire et génomique', 'Molecular biology and genomics'),
      text('Préparation et stockage des échantillons', 'Sample preparation and storage'),
      text('Plateformes universitaires mutualisées', 'Shared university core facilities'),
    ],
    products: [
      product('Cell Culture Systems', 'Systèmes de culture cellulaire'),
      product('CO2 Incubators', 'Incubateurs CO2'),
      product('Biological Safety Cabinets', 'Postes de sécurité microbiologique'),
      product('Laboratory Centrifuges', 'Centrifugeuses de laboratoire'),
      product('Shakers & Mixers', 'Agitateurs et mélangeurs'),
      product('Laboratory Freezers', 'Congélateurs de laboratoire'),
      product('Water Purification Systems', "Systèmes de purification d'eau"),
      product('Sample Preparation Systems', "Systèmes de préparation d'échantillons"),
      product('Laboratory Consumables', 'Consommables de laboratoire'),
      product('Laboratory Glassware', 'Verrerie de laboratoire'),
    ],
  },
];
