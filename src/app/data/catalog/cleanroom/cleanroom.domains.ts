import { Domain } from '@core/models/catalog.model';
import { product, text } from '../catalog.builders';
import { CLEAN_BOOTH } from '../product-sheets';
import {
  AIR_FILTERS,
  BAG_IN_BAG_OUT,
  FAN_FILTER_UNITS,
  HEPA_MODULES,
  PRESSURE_DAMPERS,
  SHIELD_FFU,
} from './air-filtration.sheets';
import {
  AIR_SHOWERS,
  ASEPTIC_VANS,
  HAND_WASHERS,
  PASS_BOXES,
  SANITIZATION_GATES,
  SHOE_WASHERS,
} from './transfer.sheets';
import {
  BIOSAFETY_CABINETS,
  CLEAN_BENCHES,
  CLEAN_STOCKERS,
  GLOVE_BOXES,
  PARTITION_PANELS,
  SMOKE_GENERATORS,
  TESTING_BOOTHS,
} from './workstations.sheets';

const CR = {
  filtration: text('Filtration', 'Filtration'),
  airflow: text('Soufflage', 'Air supply'),
  containment: text('Confinement', 'Containment'),
  personnel: text('Personnel', 'Personnel'),
  material: text('Matériel', 'Materials'),
  hygiene: text('Hygiène', 'Hygiene'),
  workstation: text('Poste de travail', 'Workstation'),
  enclosure: text('Enceinte', 'Enclosure'),
  accessory: text('Accessoire', 'Accessory'),
};

export const CLEANROOM_DOMAINS: readonly Domain[] = [
  {
    slug: 'air-filtration-ffu',
    divisionId: 'cleanroom',
    code: 'CR-01',
    icon: 'airflow',
    name: text("Filtration de l'air & FFU", 'Air Filtration & Fan Filter Units'),
    headline: 'Air Filtration & Fan Filter Units',
    summary: text(
      'Filtres HEPA/ULPA, unités de filtration ventilées et modules terminaux pour salles blanches.',
      'HEPA/ULPA filters, fan filter units and terminal modules for clean rooms.',
    ),
    description: text(
      "La propreté d'une salle blanche repose sur la qualité de son air. Nous fournissons toute la chaîne de filtration — du préfiltre au ULPA U16 — ainsi que les FFU, modules HEPA et caissons de confinement qui la mettent en œuvre, dimensionnés selon votre classe ISO.",
      "A clean room is only as clean as its air. We supply the complete filtration chain — from pre-filter to ULPA U16 — along with the FFUs, HEPA modules and containment housings that put it to work, sized for your ISO class.",
    ),
    applications: [
      text('Plafonds filtrants de salles blanches', 'Clean-room filter ceilings'),
      text("Centrales de traitement d'air", 'Air-handling units'),
      text('Zones confinées et laboratoires P3', 'Containment zones and BSL-3 labs'),
      text('Maintien des cascades de pression', 'Pressure cascade control'),
    ],
    products: [
      product('Air Filters', 'Filtres à air', CR.filtration, AIR_FILTERS),
      product('Fan Filter Units (FFU)', 'Unités de filtration ventilées (FFU)', CR.airflow, FAN_FILTER_UNITS),
      product('HEPA Terminal Modules', 'Modules terminaux HEPA', CR.airflow, HEPA_MODULES),
      product('Bag-In / Bag-Out Filter Housings', 'Caissons de filtration Bag-In / Bag-Out', CR.containment, BAG_IN_BAG_OUT),
      product('Pressure Relief Dampers', 'Clapets de surpression', CR.containment, PRESSURE_DAMPERS),
      product('Anti-Cross-Infection Shield FFU', 'Écran FFU anti-contamination croisée', CR.airflow, SHIELD_FFU),
    ],
  },
  {
    slug: 'airlocks-transfer',
    divisionId: 'cleanroom',
    code: 'CR-02',
    icon: 'airlock',
    name: text('Sas, douches à air & transfert', 'Airlocks, Air Showers & Transfer'),
    headline: 'Personnel & Material Transfer Systems',
    summary: text(
      'Douches à air, passe-plats et postes d’hygiène pour entrer en zone propre sans la contaminer.',
      'Air showers, pass boxes and hygiene stations to enter clean areas without contaminating them.',
    ),
    description: text(
      "Chaque passage de personnes ou de matériel est un risque de contamination. Douches à air, passe-plats, laveurs de semelles et lave-mains forment une barrière continue entre l'extérieur et la salle blanche, adaptée à vos flux et à votre classe de propreté.",
      "Every movement of people or materials is a contamination risk. Air showers, pass boxes, sole washers and hand washers form a continuous barrier between the outside and the clean room, matched to your traffic and cleanliness class.",
    ),
    applications: [
      text('Entrée du personnel en salle blanche', 'Personnel entry into clean rooms'),
      text('Transfert de matériel et de pièces', 'Transfer of materials and parts'),
      text('Hygiène des mains et des chaussures', 'Hand and footwear hygiene'),
      text('Lignes de production continues', 'Continuous production lines'),
    ],
    products: [
      product('Air Showers', 'Douches à air', CR.personnel, AIR_SHOWERS),
      product('Pass Boxes', 'Passe-plats', CR.material, PASS_BOXES),
      product('Shoe Sole Washing Machines', 'Laveurs de semelles', CR.hygiene, SHOE_WASHERS),
      product('Clean Hand Washer, Sterilizer & Dryer', 'Lave-mains stérilisateur sécheur', CR.hygiene, HAND_WASHERS),
      product('Walkthrough Sanitization Gates', 'Portiques de désinfection', CR.hygiene, SANITIZATION_GATES),
      product('Aseptic Material Vans with UPS', 'Chariots de transfert aseptique avec onduleur', CR.material, ASEPTIC_VANS),
    ],
  },
  {
    slug: 'clean-workstations-enclosures',
    divisionId: 'cleanroom',
    code: 'CR-03',
    icon: 'workstation',
    name: text('Postes de travail & enceintes propres', 'Clean Workstations & Enclosures'),
    headline: 'Clean Workstations & Enclosures',
    summary: text(
      'Hottes à flux laminaire, PSM, isolateurs, cabines propres et équipements de salle blanche.',
      'Laminar flow hoods, biosafety cabinets, isolators, clean booths and clean-room fittings.',
    ),
    description: text(
      "Quand toute la pièce n'a pas besoin d'être propre, l'environnement contrôlé vient au poste de travail : hottes à flux laminaire, postes de sécurité microbiologique, isolateurs à gants et cabines propres créent une zone ISO 5 là où vous en avez besoin.",
      "When the whole room doesn't need to be clean, bring the controlled environment to the workstation: laminar flow hoods, biosafety cabinets, glove box isolators and clean booths create an ISO 5 zone exactly where you need it.",
    ),
    applications: [
      text('Postes de travail ISO 5', 'ISO 5 workstations'),
      text('Manipulation d’agents biologiques et de composés actifs', 'Handling biological agents and potent compounds'),
      text('Zones propres locales et modulaires', 'Local and modular clean zones'),
      text('Qualification des flux d’air', 'Airflow qualification'),
    ],
    products: [
      product('Laminar Flow Clean Benches', 'Hottes à flux laminaire', CR.workstation, CLEAN_BENCHES),
      product('Biosafety Cabinets', 'Postes de sécurité microbiologique (PSM)', CR.workstation, BIOSAFETY_CABINETS),
      product('Isolation Glove Boxes', 'Isolateurs à gants', CR.enclosure, GLOVE_BOXES),
      product('Clean Booths', 'Chambres propres / cabines à environnement contrôlé', CR.enclosure, CLEAN_BOOTH),
      product('Positive Pressure Testing Booths', 'Cabines de prélèvement à pression positive', CR.enclosure, TESTING_BOOTHS),
      product('Clean Stockers', 'Armoires de stockage propres', CR.accessory, CLEAN_STOCKERS),
      product('Modular Partition Panels', 'Cloisons modulaires', CR.accessory, PARTITION_PANELS),
      product('Smoke Generators for Airflow Visualization', 'Générateurs de fumée pour visualisation des flux', CR.accessory, SMOKE_GENERATORS),
    ],
  },
];
