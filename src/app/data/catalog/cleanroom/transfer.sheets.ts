import { ProductDetails, SpecRow } from '@core/models/catalog.model';
import { text } from '../catalog.builders';
import {
  DOOR_45,
  HEPA_9999,
  PASS_BOX_ACCESSORIES,
  PREFILTER_22,
  SHOWER_VELOCITY,
  SINGLE_PHASE,
  STEEL_BODY,
  STEEL_BODY_PASS_BOX,
  THREE_PHASE,
  photo,
  row,
  specs,
  variant,
} from './cleanroom.builders';

/** Personnel and material transfer: air showers, pass boxes and hygiene stations. */

const INDUSTRIES = [
  text('Semi-conducteurs & électronique', 'Semiconductors & electronics'),
  text('Pharmaceutique & biotechnologies', 'Pharmaceuticals & biotechnology'),
  text('Agroalimentaire', 'Food processing'),
  text('Hôpitaux & laboratoires', 'Hospitals & laboratories'),
];

/** Rows shared by every single-model air shower table. */
const showerRows = (
  outside: string,
  inside: string,
  hepa: string,
  nozzles: string,
  volume: string,
  power: string,
): SpecRow[] => [
  row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', outside),
  row('Dimensions intérieures L×P×H (mm)', 'Internal dimensions W×D×H (mm)', inside),
  { label: text('Construction', 'Construction'), values: [STEEL_BODY] },
  row('Filtres HEPA (mm)', 'HEPA filters (mm)', hepa),
  row('Buses inox orientables', 'Adjustable stainless nozzles', nozzles),
  row("Débit d'air (m³/min)", 'Air volume (m³/min)', volume),
  row('Puissance (kW)', 'Power (kW)', power),
];

export const AIR_SHOWERS: ProductDetails = {
  tagline: text(
    "Le sas qui débarrasse chaque opérateur de ses particules avant qu'il n'entre en salle blanche.",
    'The airlock that strips particles from every operator before they enter the clean room.',
  ),
  overview: [
    text(
      "La douche à air s'installe entre le vestiaire et la salle blanche. Des buses inox orientables projettent un air filtré HEPA à plus de 22 m/s pour décrocher poussières et fibres des tenues, puis l'air est recyclé à travers le préfiltre et le filtre HEPA.",
      'The air shower sits between the gowning room and the clean room. Adjustable stainless nozzles blow HEPA-filtered air at over 22 m/s to dislodge dust and fibres from garments, then the air is recirculated through the pre-filter and HEPA filter.',
    ),
    text(
      "Le verrouillage électrique des portes empêche toute ouverture simultanée. Du modèle une personne au tunnel de 7,5 m, en passant par les portes automatiques et les plateformes élévatrices, chaque configuration s'adapte à vos flux.",
      'Electrical door interlocks prevent both doors opening at once. From single-person units to 7.5 m tunnels, with automatic doors or lifting platforms, every configuration fits your traffic flow.',
    ),
  ],
  images: [
    photo('air-shower-standard', 'Douche à air standard', 'Standard air shower'),
    photo('air-shower-sliding-visible', 'Douche à air à portes coulissantes automatiques', 'Air shower with automatic sliding doors'),
    photo('air-shower-tunnel', 'Douche à air tunnel', 'Tunnel air shower'),
  ],
  keyFigures: [
    { value: '> 22 m/s', label: text("Vitesse d'air en mode douche", 'Shower-mode air velocity') },
    { value: text('99,99 %', '99.99 %'), label: text('Filtration HEPA à 0,3 µm', 'HEPA filtration at 0.3 µm') },
    { value: '8 → 90', label: text('Buses selon modèle', 'Nozzles depending on model') },
    { value: '7', label: text('Configurations', 'Configurations') },
  ],
  highlights: [
    text('Deux modes : douche (> 22 m/s) et brise (10–12 m/s)', 'Two modes: shower (> 22 m/s) and breeze (10–12 m/s)'),
    text('Portes verrouillées électriquement, cadre biseauté anti-poussière', 'Electrically interlocked doors, dust-shedding bevelled frame'),
    text('Acier peint ou inox, buses inox orientables', 'Painted steel or stainless steel, adjustable stainless nozzles'),
    text('Préfiltre + filtre HEPA, éclairage intégré', 'Pre-filter + HEPA filter, built-in lighting'),
  ],
  applications: [
    text('Entrée du personnel en salle blanche', 'Personnel entry into clean rooms'),
    text('Passage de chariots et de palettes', 'Trolley and pallet transfer'),
    text('Couloirs propres à fort passage', 'High-traffic clean corridors'),
  ],
  industries: INDUSTRIES,
  options: [
    text('Portes automatiques coulissantes ou à rideau', 'Automatic sliding or roller-shutter doors'),
    text('Construction tout inox', 'All-stainless construction'),
    text('Dimensions sur mesure', 'Custom dimensions'),
  ],
  variants: [
    variant('Standard Air Shower', 'Douche à air standard', text(
      'Six tailles, de la cabine une personne au modèle 2 m de profondeur pour le passage en groupe.',
      'Six sizes, from the single-person cabin to the 2 m deep model for group entry.',
    ), {
      image: photo('air-shower-standard', 'Douche à air standard', 'Standard air shower'),
      specs: specs(['DA0812S', 'DA0812', 'DA0812L', 'DA0815', 'DA0820'], [
        row('Dimensions extérieures L×P (mm)', 'External dimensions W×D (mm)', '1200×1200', '1300×1200', '1300×1200', '1300×1500', '1300×2000'),
        row('Profondeur utile (mm)', 'Internal depth (mm)', '1100', '1100', '900', '1400', '1900'),
        row('Filtres HEPA', 'HEPA filters', '610×610 ×1', '610×610 ×2', '610×610 ×2', '760×610 ×2', '610×610 ×4'),
        row('Buses', 'Nozzles', '8', '16', '12', '18', '24'),
        row("Débit douche / brise (m³/min)", 'Air volume shower / breeze (m³/min)', '8 / 4', '16 / 4', '12 / 3', '18 / 5', '24 / 6'),
      ], text('Hauteur 2150 mm · vitesse : douche > 22 m/s, brise 10–12 m/s.', 'Height 2150 mm · velocity: shower > 22 m/s, breeze 10–12 m/s.')),
    }),
    variant('Air Shower with Double Manual Doors', 'Douche à air à doubles portes manuelles', text(
      'Passage de 1,6 m de large pour les chariots et le matériel encombrant.',
      '1.6 m wide passage for trolleys and bulky equipment.',
    ), {
      image: photo('air-shower-manual-double', 'Douche à air à doubles portes', 'Air shower with double doors'),
      specs: specs(['DA1621DD'], showerRows('2100×2000×2150', '1600×1900×2000', '610×610 ×4', '24', '24', '2.3')),
    }),
    variant('Air Shower with Automatic Sliding Doors (Concealed Track)', 'Douche à air à portes coulissantes automatiques (rail caché)', text(
      'Ouverture automatique mains libres, rail intégré pour une finition sans recoin.',
      'Hands-free automatic opening, with a concealed track for a crevice-free finish.',
    ), {
      image: photo('air-shower-sliding-concealed', 'Douche à air à portes coulissantes, rail caché', 'Air shower with sliding doors, concealed track'),
      specs: specs(['DA0812IH'], showerRows('1800×1520×2220', '800×1200×2000', '610×610 ×2', '16', '16', '2.3')),
    }),
    variant('Air Shower with Automatic Sliding Doors (Visible Track)', 'Douche à air à portes coulissantes automatiques (rail apparent)', text(
      'Version large de 1,5 m à portes coulissantes, idéale pour le passage de chariots.',
      '1.5 m wide sliding-door version, ideal for trolley traffic.',
    ), {
      image: photo('air-shower-sliding-visible', 'Douche à air à portes coulissantes, rail apparent', 'Air shower with sliding doors, visible track'),
      specs: specs(['DA1518IG'], showerRows('2000×1800×2220', '1500×1800×2000', '760×610 ×2', '18', '18', '2.3')),
    }),
    variant('Air Shower with Roller Shutter Doors', 'Douche à air à portes à enroulement', text(
      'Grande cellule de 3,6 m pour palettes et chariots élévateurs, avec détection anti-pincement.',
      'Large 3.6 m cell for pallets and forklifts, with anti-pinch photoelectric sensors.',
    ), {
      image: photo('air-shower-roller', 'Douche à air à portes à enroulement', 'Air shower with roller shutter doors'),
      specs: specs(['DA1836IJ'], showerRows('2300×3600×2420', '1800×3600×2000', '610×610 ×6', '36', '36', '6.2')),
    }),
    variant('Tunnel Air Shower', 'Douche à air tunnel', text(
      'Tunnel de 7,5 m à 90 buses : les opérateurs sont douchés sans s’arrêter, même aux heures de pointe.',
      '7.5 m tunnel with 90 nozzles: operators are showered on the move, even at shift change.',
    ), {
      image: photo('air-shower-tunnel', 'Douche à air tunnel', 'Tunnel air shower'),
      specs: specs(['DA1475TU'], showerRows('1400×7500×2150', '900×7500×2000', '760×610 ×10', '90', '90', '6.9')),
    }),
    variant('Air Shower with Lifting Platform', 'Douche à air avec plateforme élévatrice', text(
      'Plateforme élévatrice intégrée pour amener le personnel et le matériel à niveau sur les sites à plancher technique.',
      'Built-in lifting platform to bring people and materials to level at sites with raised floors.',
    ), {
      image: photo('air-shower-lifting', 'Douche à air avec plateforme élévatrice', 'Air shower with lifting platform'),
      specs: specs(['DA1125LI'], showerRows('1600×2500×2510', '1100×2400×2400', '610×610 ×4', '32', '32', '3.6')),
    }),
  ],
  specs: specs([], [
    { label: text('Vitesse d’air', 'Air velocity'), values: [SHOWER_VELOCITY] },
    { label: text('Préfiltre', 'Pre-filter'), values: [PREFILTER_22] },
    { label: text('Filtre HEPA', 'HEPA filter'), values: [HEPA_9999] },
    { label: text('Portes', 'Doors'), values: [DOOR_45] },
    { label: text('Alimentation', 'Power supply'), values: [THREE_PHASE] },
  ]),
};

/** Rows shared by the single-model pass box tables. */
const passBoxRows = (outside: string, inside: string, velocity: string): SpecRow[] => [
  row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', outside),
  row('Dimensions utiles L×P×H (mm)', 'Useful dimensions W×D×H (mm)', inside),
  { label: text('Construction', 'Construction'), values: [STEEL_BODY_PASS_BOX] },
  row("Vitesse d'air", 'Air velocity', velocity),
];

export const PASS_BOXES: ProductDetails = {
  tagline: text(
    'Faites entrer et sortir le matériel, pas la contamination.',
    'Move materials in and out — not contamination.',
  ),
  overview: [
    text(
      "Le passe-plat permet de transférer pièces et matériel entre deux zones de propreté différentes sans faire circuler le personnel. Un verrouillage mécanique ou électrique interdit l'ouverture simultanée des deux portes.",
      'A pass box transfers parts and materials between two areas of different cleanliness without moving people. A mechanical or electrical interlock prevents both doors from opening at the same time.',
    ),
    text(
      'Du modèle statique au tunnel convoyeur de 9 m, les versions à douche d’air, flux laminaire ou lame d’air antistatique décontaminent activement les objets pendant le transfert.',
      'From the static model to the 9 m conveyor tunnel, air-shower, laminar-flow and anti-static air-knife versions actively decontaminate items during transfer.',
    ),
  ],
  images: [
    photo('pass-box-standard', 'Passe-plat standard', 'Standard pass box'),
    photo('pass-box-laminar', 'Passe-plat à flux laminaire', 'Laminar-flow pass box'),
    photo('pass-box-conveyor', 'Passe-plat tunnel à convoyeur', 'Conveyor tunnel pass box'),
  ],
  keyFigures: [
    { value: '500 → 9000 mm', label: text('Longueur selon modèle', 'Length depending on model') },
    { value: '> 40 m/s', label: text('Lame d’air antistatique', 'Anti-static air knife') },
    { value: text('99,99 %', '99.99 %'), label: text('Filtration HEPA à 0,3 µm', 'HEPA filtration at 0.3 µm') },
    { value: '7', label: text('Configurations', 'Configurations') },
  ],
  highlights: [
    text('Verrouillage des portes mécanique ou électrique', 'Mechanical or electrical door interlock'),
    text('Hublot, alarme, voyants et interphone', 'Viewing window, alarm, indicators and intercom'),
    text('Acier peint ou inox SUS 304', 'Painted steel or SUS 304 stainless steel'),
    text('Formats standard ou entièrement sur mesure', 'Standard or fully custom sizes'),
  ],
  applications: [
    text('Transfert de pièces et consommables', 'Transfer of parts and consumables'),
    text('Sortie des déchets de zone propre', 'Waste removal from clean areas'),
    text('Lignes de production en continu (convoyeur)', 'Continuous production lines (conveyor)'),
  ],
  industries: INDUSTRIES,
  variants: [
    variant('Standard Pass Box', 'Passe-plat standard', text(
      'Passe-plat statique en trois tailles, à verrouillage des portes.',
      'Static pass box in three sizes, with door interlock.',
    ), {
      image: photo('pass-box-standard', 'Passe-plat standard', 'Standard pass box'),
      specs: specs(['DPB555', 'DPB666', 'DPB777'], [
        row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', '730×500×600', '830×600×700', '930×700×800'),
        row('Dimensions utiles (mm)', 'Useful dimensions (mm)', '500×500×500', '600×600×600', '700×700×700'),
        { label: text('Équipement', 'Equipment'), values: [PASS_BOX_ACCESSORIES, PASS_BOX_ACCESSORIES, PASS_BOX_ACCESSORIES] },
        { label: text('Alimentation', 'Power supply'), values: [SINGLE_PHASE, SINGLE_PHASE, SINGLE_PHASE] },
      ]),
    }),
    variant('Air Shower Pass Box', 'Passe-plat à douche d’air', text(
      'Quatre buses à plus de 20 m/s soufflent les particules des objets avant leur entrée.',
      'Four nozzles at over 20 m/s blow particles off items before they enter.',
    ), {
      image: photo('pass-box-air-shower', 'Passe-plat à douche d’air', 'Air shower pass box'),
      specs: specs(['DPB555S', 'DPB666S', 'DPB777S'], [
        row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', '800×500×1550', '1160×600×1650', '1000×700×1750'),
        row('Dimensions utiles (mm)', 'Useful dimensions (mm)', '500×500×500', '600×600×600', '700×700×700'),
        row('Filtre HEPA (mm)', 'HEPA filter (mm)', '470×470', '570×570', '610×610'),
        row('Puissance (kW)', 'Power (kW)', '0.7', '0.7', '0.7'),
      ]),
    }),
    variant('Laminar Flow Pass Box', 'Passe-plat à flux laminaire', text(
      'Flux laminaire HEPA à 0,45 m/s pour maintenir la propreté de l’enceinte pendant le transfert.',
      'HEPA laminar flow at 0.45 m/s keeps the chamber clean during transfer.',
    ), {
      image: photo('pass-box-laminar', 'Passe-plat à flux laminaire', 'Laminar-flow pass box'),
      specs: specs(['DPB555L', 'DPB666L', 'DPB777L'], [
        row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', '750×500×900', '850×600×1000', '950×700×1100'),
        row('Dimensions utiles (mm)', 'Useful dimensions (mm)', '500×500×500', '600×600×600', '700×700×700'),
        row('Filtre HEPA (mm)', 'HEPA filter (mm)', '365×365', '465×465', '535×535'),
        row('Puissance (kW)', 'Power (kW)', '0.2', '0.2', '0.2'),
      ]),
    }),
    variant('Two-Layer Pass Box', 'Passe-plat à deux niveaux', text(
      'Deux compartiments superposés pour séparer les flux entrants et sortants.',
      'Two stacked compartments to separate inbound and outbound flows.',
    ), {
      image: photo('pass-box-two-layers', 'Passe-plat à deux niveaux', 'Two-layer pass box'),
      specs: specs(['DPB0806TW'], passBoxRows('1100×600×1400', '800×600×467 ×2', '> 20 m/s')),
    }),
    variant('Anti-Static Air Knife Pass Box', 'Passe-plat à lame d’air antistatique', text(
      'Lame d’air à plus de 40 m/s et élimination de l’électricité statique pour les composants électroniques.',
      'Air knife at over 40 m/s with static elimination for electronic components.',
    ), {
      image: photo('pass-box-air-knife', 'Passe-plat à lame d’air antistatique', 'Anti-static air knife pass box'),
      specs: specs(['DPB1015SE'], passBoxRows('1000×1500×1750', '690×1500×720', '> 40 m/s')),
    }),
    variant('Conveyor Tunnel Air Shower Pass Box', 'Passe-plat tunnel à convoyeur et douche d’air', text(
      'Tunnel de 9 m avec convoyeur et 48 buses pour les flux de production continus.',
      '9 m tunnel with conveyor and 48 nozzles for continuous production flows.',
    ), {
      image: photo('pass-box-conveyor', 'Passe-plat tunnel à convoyeur', 'Conveyor tunnel pass box'),
      specs: specs(['DPB1890TU'], passBoxRows('1800×9000×2020', '1300×7000×1070', '> 20 m/s')),
    }),
    variant('Custom Pass Box', 'Passe-plat sur mesure', text(
      'Dimensions, matériaux, nombre de portes et équipements définis selon votre implantation.',
      'Dimensions, materials, number of doors and equipment defined for your layout.',
    ), {
      image: photo('pass-box-custom', 'Passe-plat sur mesure', 'Custom pass box'),
    }),
  ],
};

export const SHOE_WASHERS: ProductDetails = {
  tagline: text(
    'Des semelles propres à chaque passage, pour que la saleté reste à la porte.',
    'Clean soles at every step, so dirt stays at the door.',
  ),
  overview: [
    text(
      "Le laveur de semelles nettoie automatiquement les chaussures du personnel à l'entrée des zones propres. Il évite que poussières et débris ne soient transportés dans les salles blanches, les ateliers alimentaires ou les laboratoires.",
      'The sole washer automatically cleans staff footwear at the entrance to clean areas, stopping dust and debris from being carried into clean rooms, food workshops or laboratories.',
    ),
  ],
  images: [photo('shoe-washer', 'Laveur de semelles CW0711', 'CW0711 shoe sole washer')],
  keyFigures: [
    { value: 'CW0711', label: text('Modèle', 'Model') },
    { value: 'SUS 304', label: text('Construction inox', 'Stainless construction') },
    { value: text('0,2 kW', '0.2 kW'), label: text('Puissance', 'Power') },
    { value: '795×1145', label: text('Emprise au sol (mm)', 'Footprint (mm)') },
  ],
  highlights: [
    text('Nettoyage automatique des semelles', 'Automatic sole cleaning'),
    text('Entièrement en inox SUS 304', 'All SUS 304 stainless steel'),
    text('Raccordement eau simple (entrée ½", sortie 1")', 'Simple water connection (½" inlet, 1" outlet)'),
  ],
  applications: [
    text('Entrées de salles blanches et douches à air', 'Clean-room and air-shower entrances'),
    text('Ateliers et cuisines centrales agroalimentaires', 'Food workshops and central kitchens'),
    text('Laboratoires et couloirs propres', 'Laboratories and clean corridors'),
  ],
  industries: INDUSTRIES,
  specs: specs(['CW0711'], [
    row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '795×1145×1085'),
    row('Construction', 'Construction', 'SUS 304'),
    { label: text('Alimentation', 'Power supply'), values: [SINGLE_PHASE] },
    row('Puissance (kW)', 'Power (kW)', '0.2'),
    row('Raccordements eau', 'Water connections', '½" / 1"'),
  ]),
};

export const HAND_WASHERS: ProductDetails = {
  tagline: text(
    'Lavage, rinçage et séchage HEPA des mains, sans aucun contact.',
    'Touch-free hand washing, rinsing and HEPA drying.',
  ),
  overview: [
    text(
      "Ce poste de lavage élimine les contaminants des mains avant l'entrée en salle blanche ou en zone stérile. Des capteurs infrarouges déclenchent successivement le savon, le rinçage puis un séchage à air chaud filtré HEPA, sans que l'opérateur touche l'appareil.",
      'This station removes contaminants from hands before entry into clean rooms or sterile areas. Infrared sensors trigger detergent, rinsing and then HEPA-filtered hot-air drying, with no contact with the unit.',
    ),
  ],
  images: [photo('hand-washer', 'Lave-mains stérilisateur sécheur', 'Hand washer, sterilizer and dryer')],
  keyFigures: [
    { value: '> 70 m/s', label: text("Vitesse d'air de séchage", 'Drying air velocity') },
    { value: text('99,99 %', '99.99 %'), label: text('Filtration HEPA à 0,3 µm', 'HEPA filtration at 0.3 µm') },
    { value: '0', label: text('Contact nécessaire', 'Contact needed') },
    { value: 'SUS 304', label: text('Construction inox', 'Stainless construction') },
  ],
  highlights: [
    text('Cycle complet automatique : savon, rinçage, séchage', 'Fully automatic cycle: soap, rinse, dry'),
    text('Détection infrarouge, mise en veille automatique', 'Infrared detection with automatic standby'),
    text('Air de séchage filtré HEPA', 'HEPA-filtered drying air'),
  ],
  applications: [
    text('Vestiaires de salles blanches', 'Clean-room gowning rooms'),
    text('Zones stériles et blocs', 'Sterile areas and theatres'),
    text('Ateliers agroalimentaires', 'Food workshops'),
  ],
  industries: INDUSTRIES,
  specs: specs([], [
    row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '580×530×1770'),
    row('Construction', 'Construction', 'SUS 304'),
    row('Filtre HEPA', 'HEPA filter', text('300×250×50 mm, 99,99 % à 0,3 µm', '300×250×50 mm, 99.99 % at 0.3 µm')),
    row('Ventilateurs', 'Blowers', '600 W ×2'),
    { label: text('Alimentation', 'Power supply'), values: [SINGLE_PHASE] },
    row('Puissance (kW)', 'Power (kW)', '1.0'),
  ]),
};

export const SANITIZATION_GATES: ProductDetails = {
  tagline: text(
    'Un portique de désinfection sans contact, avec contrôle de température intégré.',
    'A touch-free sanitization gate with built-in temperature check.',
  ),
  overview: [
    text(
      "Ce portique mobile en inox désinfecte les personnes à leur passage : mesure automatique de la température, pulvérisation de désinfectant déclenchée automatiquement et lampes UV. Il s'installe en quelques minutes à l'entrée des bâtiments ou des zones sensibles.",
      'This mobile stainless-steel gate sanitizes people as they walk through: automatic temperature check, automatically triggered disinfectant spray and UV lamps. It sets up in minutes at the entrance to buildings or sensitive areas.',
    ),
  ],
  images: [photo('sanitization-gate', 'Portique de désinfection', 'Walkthrough sanitization gate')],
  keyFigures: [
    { value: '0', label: text('Contact nécessaire', 'Contact needed') },
    { value: 'UV', label: text('Désinfection par lampes UV', 'UV-lamp disinfection') },
    { value: text('Inox', 'Stainless'), label: text('Construction', 'Construction') },
    { value: text('Mobile', 'Portable'), label: text('Installation', 'Installation') },
  ],
  highlights: [
    text('Contrôle de température automatique', 'Automatic temperature check'),
    text('Pulvérisation de désinfectant automatique', 'Automatic disinfectant spray'),
    text('Désinfection UV et minuterie réglable', 'UV disinfection and adjustable timer'),
  ],
  applications: [
    text("Entrées d'usines et de laboratoires", 'Factory and laboratory entrances'),
    text('Établissements de santé', 'Healthcare facilities'),
  ],
  industries: [text('Santé', 'Healthcare'), text('Industrie', 'Industry'), text('Agroalimentaire', 'Food processing')],
};

export const ASEPTIC_VANS: ProductDetails = {
  tagline: text(
    'Transportez vos matériaux sous flux propre, même loin de toute prise électrique.',
    'Transport materials under clean airflow, even far from a power socket.',
  ),
  overview: [
    text(
      "Le chariot de transfert aseptique conserve un flux d'air filtré autour des matériaux pendant leur déplacement entre zones. Son onduleur (UPS) intégré maintient la ventilation pendant tout le trajet. Dimensions et classe de propreté sont définies selon votre application.",
      'The aseptic material van keeps filtered airflow around materials while they move between areas. Its built-in UPS keeps the fan running for the whole journey. Dimensions and cleanliness class are defined for your application.',
    ),
  ],
  images: [photo('aseptic-van', 'Chariot de transfert aseptique avec onduleur', 'Aseptic material van with UPS')],
  keyFigures: [
    { value: 'UPS', label: text('Autonomie électrique', 'Battery backup') },
    { value: 'HEPA', label: text('Flux filtré', 'Filtered airflow') },
    { value: text('Sur mesure', 'Custom'), label: text('Dimensions', 'Dimensions') },
    { value: text('Mobile', 'Mobile'), label: text('Sur roues', 'On castors') },
  ],
  highlights: [
    text('Ventilation filtrée maintenue pendant le transport', 'Filtered ventilation maintained in transit'),
    text('Onduleur intégré', 'Built-in UPS'),
    text('Configurable selon la classe de propreté visée', 'Configurable to the target cleanliness class'),
  ],
  applications: [
    text('Transfert de matériel stérile entre zones', 'Transfer of sterile material between areas'),
    text('Production pharmaceutique aseptique', 'Aseptic pharmaceutical production'),
  ],
  industries: [text('Pharmaceutique', 'Pharmaceutical'), text('Biotechnologies', 'Biotechnology'), text('Hôpitaux', 'Hospitals')],
};
