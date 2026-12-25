import { ProductDetails } from '@core/models/catalog.model';
import { text } from '../catalog.builders';
import {
  SINGLE_PHASE,
  SINGLE_PHASE_220,
  photo,
  row,
  specs,
  variant,
} from './cleanroom.builders';

/** Air filtration: filters, fan filter units, HEPA terminals and containment housings. */

const INDUSTRIES = [
  text('Semi-conducteurs & microélectronique', 'Semiconductors & microelectronics'),
  text('Pharmaceutique & biotechnologies', 'Pharmaceuticals & biotechnology'),
  text('Hôpitaux & laboratoires', 'Hospitals & laboratories'),
  text('Agroalimentaire', 'Food processing'),
];

const H13_H14 = text('Débit H13 / H14 (m³/min)', 'Air volume H13 / H14 (m³/min)');
const PRESSURE_DROP = text('Perte de charge initiale / finale', 'Initial / final pressure drop');

export const AIR_FILTERS: ProductDetails = {
  tagline: text(
    'Du préfiltre au ULPA U16 : toute la chaîne de filtration de votre salle blanche, en formats standard ou sur mesure.',
    'From pre-filter to ULPA U16: the complete filtration chain for your clean room, in standard or custom sizes.',
  ),
  overview: [
    text(
      "Une salle blanche est d'abord une affaire de filtration. Nous proposons l'ensemble des étages nécessaires : préfiltres et filtres à poches pour protéger les centrales de traitement d'air, filtres HEPA et ULPA à mini-plis pour les plafonds filtrants et les FFU, filtres à séparateurs et en V pour les grands débits, et filtres PTFE sans bore pour les procédés semi-conducteurs les plus sensibles.",
      'A clean room starts with filtration. We supply every stage you need: pre-filters and bag filters to protect air-handling units, mini-pleat HEPA and ULPA filters for filter ceilings and FFUs, separator and V-bank filters for high air volumes, and boron-free PTFE filters for the most sensitive semiconductor processes.',
    ),
    text(
      'Chaque filtre est choisi selon votre classe ISO, votre débit et vos contraintes de perte de charge, puis livré avec sa documentation de test.',
      'Each filter is selected for your ISO class, air volume and pressure-drop constraints, then delivered with its test documentation.',
    ),
  ],
  images: [
    photo('air-filter-hepa', 'Filtre HEPA à mini-plis', 'Mini-pleat HEPA filter'),
    photo('air-filter-v-bank', 'Filtre HEPA en V', 'V-bank HEPA filter'),
    photo('air-filter-pocket', 'Filtre à poches', 'Pocket filter'),
    photo('air-filter-prefilter', 'Préfiltre plissé', 'Pleated pre-filter'),
  ],
  keyFigures: [
    { value: 'G4 → U16', label: text('Classes de filtration', 'Filtration classes') },
    { value: text('99,995 %', '99.995 %'), label: text('Efficacité HEPA H14 à 0,3 µm', 'HEPA H14 efficiency at 0.3 µm') },
    { value: '7', label: text('Familles de filtres', 'Filter families') },
    { value: text('Sur mesure', 'Custom'), label: text('Dimensions disponibles', 'Sizes available') },
  ],
  highlights: [
    text('Médias en fibre de verre plissée à faible perte de charge', 'Pleated glass-fibre media with low pressure drop'),
    text('Versions H13, H14, U15 et U16 selon EN 1822', 'H13, H14, U15 and U16 grades to EN 1822'),
    text('Filtres PTFE sans bore, résistants aux acides et aux bases', 'Boron-free PTFE filters, resistant to acids and alkalis'),
    text('Formats métriques et impériaux, dimensions sur mesure', 'Metric and imperial sizes, custom dimensions'),
  ],
  applications: [
    text('Plafonds filtrants et FFU de salles blanches', 'Clean-room filter ceilings and FFUs'),
    text("Centrales de traitement d'air (CTA)", 'Air-handling units (AHU)'),
    text('Équipements de process et postes de travail', 'Process tools and workstations'),
  ],
  industries: INDUSTRIES,
  variants: [
    variant('Pre-filter', 'Préfiltre', text(
      "Premier étage de filtration à média plissé en V et cadre carton anti-humidité : il prolonge la durée de vie des filtres à haute efficacité placés en aval.",
      'First filtration stage with V-pleated media and moisture-proof cardboard frame, extending the life of the high-efficiency filters downstream.',
    ), {
      image: photo('air-filter-prefilter', 'Préfiltre plissé', 'Pleated pre-filter'),
      specs: specs(['1" (22 mm)', '2" (45 mm)'], [
        row('Formats nominaux (pouces)', 'Nominal sizes (inches)', '12×24 · 16×25 · 20×20 · 24×24', '12×24 · 16×25 · 20×20 · 24×24'),
        row('Débit 24×24 à 300 FPM (m³/min)', 'Air volume 24×24 at 300 FPM (m³/min)', '34', '34'),
        row('Perte de charge à 300 FPM', 'Pressure drop at 300 FPM', '37 Pa', '30 Pa'),
        row('Perte de charge à 500 FPM', 'Pressure drop at 500 FPM', '87 Pa', '67 Pa'),
      ]),
    }),
    variant('HEPA Mini-Pleat Filter', 'Filtre HEPA à mini-plis', text(
      'Le filtre de référence des FFU, douches à air et modules HEPA : fibre de verre mini-plissée, faible perte de charge et haute efficacité.',
      'The reference filter for FFUs, air showers and HEPA modules: mini-pleated glass fibre, low pressure drop and high efficiency.',
    ), {
      image: photo('air-filter-hepa', 'Filtre HEPA à mini-plis', 'Mini-pleat HEPA filter'),
      specs: specs(['610×610×50', '1220×610×50', '1170×1170×50'], [
        { label: H13_H14, values: ['19 / 17', '39 / 35', '31 / 27'] },
        { label: PRESSURE_DROP, values: ['249 / 500 Pa', '249 / 500 Pa', '98 / 200 Pa'] },
      ], text('Dix formats standard, de 305×610 à 1470×720 mm.', 'Ten standard sizes, from 305×610 to 1470×720 mm.')),
    }),
    variant('ULPA Mini-Pleat Filter', 'Filtre ULPA à mini-plis', text(
      "Pour les classes ISO les plus exigeantes : même construction que le HEPA, avec un média ULPA U15 ou U16.",
      'For the most demanding ISO classes: the same construction as the HEPA filter, with U15 or U16 ULPA media.',
    ), {
      image: photo('air-filter-ulpa', 'Filtre ULPA à mini-plis', 'Mini-pleat ULPA filter'),
      specs: specs(['610×610×50', '1220×610×50', '1170×1170×50'], [
        row('Débit U15 / U16 (m³/min)', 'Air volume U15 / U16 (m³/min)', '15 / 13', '31 / 27', '27 / 23'),
        { label: PRESSURE_DROP, values: ['249 / 500 Pa', '249 / 500 Pa', '117 / 235 Pa'] },
      ]),
    }),
    variant('PTFE Filter (Boron-free)', 'Filtre PTFE (sans bore)', text(
      'Média PTFE conçu pour les FFU : résistant aux acides (y compris fluorhydrique), aux bases et aux solvants, sans relargage de bore ni de métaux.',
      'PTFE media designed for FFUs: resistant to acids (including hydrofluoric), alkalis and solvents, with no boron or metal outgassing.',
    ), {
      image: photo('air-filter-ptfe', 'Filtre PTFE sans bore', 'Boron-free PTFE filter'),
      features: [
        text('Efficacité de 99,99 % à 99,999995 % (0,1–0,3 µm)', 'Efficiency from 99.99 % to 99.999995 % (0.1–0.3 µm)'),
        text('Faible perte de charge', 'Low pressure drop'),
        text('Adapté aux procédés semi-conducteurs sensibles au bore', 'Suited to boron-sensitive semiconductor processes'),
      ],
    }),
    variant('V-Bank HEPA Filter', 'Filtre HEPA en V', text(
      'Construction en V à grande surface filtrante pour les débits élevés dans un encombrement réduit.',
      'V-bank construction with a large media area for high air volumes in a compact footprint.',
    ), {
      image: photo('air-filter-v-bank', 'Filtre HEPA en V', 'V-bank HEPA filter'),
      specs: specs(['305×610×292', '610×610×292'], [
        { label: H13_H14, values: ['25–28 / 23–26', '51–57 / 46–52'] },
        { label: PRESSURE_DROP, values: ['249 / 500 Pa', '249 / 500 Pa'] },
      ]),
    }),
    variant('Separator HEPA Filter', 'Filtre HEPA à séparateurs', text(
      'Filtre profond à intercalaires, robuste et adapté aux grands débits des centrales de traitement d’air.',
      'Deep-pleat filter with separators, robust and suited to the high air volumes of air-handling units.',
    ), {
      image: photo('air-filter-separator', 'Filtre HEPA à séparateurs', 'Separator HEPA filter'),
      specs: specs(['610×610×290', '1220×610×290'], [
        { label: H13_H14, values: ['31–42 / 29–38', '65–87 / 59–79'] },
        { label: PRESSURE_DROP, values: ['249 / 500 Pa', '249 / 500 Pa'] },
      ], text('Six formats standard, de 305×305 à 1220×610 mm.', 'Six standard sizes, from 305×305 to 1220×610 mm.')),
    }),
    variant('Pocket Filter (Bag Filter)', 'Filtre à poches', text(
      'Filtre à poches synthétiques pour la ventilation des bâtiments industriels, hôpitaux et établissements tertiaires.',
      'Synthetic bag filter for ventilation in industrial sites, hospitals and commercial buildings.',
    ), {
      image: photo('air-filter-pocket', 'Filtre à poches', 'Pocket filter'),
      specs: specs([], [
        row('Format nominal (pouces)', 'Nominal size (inches)', text('24×24, profondeur 15 à 36"', '24×24, 15 to 36" deep')),
        row('Nombre de poches', 'Number of pockets', '6 – 12'),
        row('Débit à 500 FPM', 'Air volume at 500 FPM', '2000 CFM'),
      ]),
    }),
  ],
};

const FFU_STANDARD_MODELS = ['SD220S', 'SD420S', 'SD430S', 'SD525', 'SD440S'];

export const FAN_FILTER_UNITS: ProductDetails = {
  tagline: text(
    "L'unité de soufflage filtrée qui fait vivre votre plafond de salle blanche : silencieuse, économe et certifiée UL, SEMI et CE.",
    'The filtered air supply unit at the heart of your clean-room ceiling: quiet, energy-efficient and UL, SEMI and CE certified.',
  ),
  overview: [
    text(
      "Le FFU (Fan Filter Unit) associe un ventilateur et un filtre HEPA ou ULPA pour souffler un air purifié dans la salle blanche. Installé en plafond, en nombre plus ou moins dense, il permet d'atteindre toutes les classes de propreté, de la classe 1 à la classe 100 000, zone par zone.",
      'A Fan Filter Unit (FFU) combines a fan with a HEPA or ULPA filter to supply purified air to the clean room. Installed in the ceiling at the right coverage rate, FFUs reach any cleanliness level from Class 1 to Class 100,000, zone by zone.',
    ),
    text(
      'Nos FFU utilisent des moteurs EC sans balais à vitesse variable, qui réduisent fortement la consommation électrique et le bruit. Des versions dédiées existent pour les plafonds HVAC, l’intégration dans les machines, les espaces réduits et la culture de champignons.',
      'Our FFUs use variable-speed EC brushless motors that sharply reduce energy use and noise. Dedicated versions are available for HVAC ceilings, integration into equipment, tight spaces and mushroom cultivation.',
    ),
  ],
  images: [
    photo('ffu-standard', 'FFU standard pour plafond HVAC', 'Standard FFU for HVAC ceilings'),
    photo('ffu-super-thin', 'FFU extra-plat', 'Super-thin FFU'),
    photo('ffu-stand', 'FFU sur pieds', 'Stand-type FFU'),
    photo('ffu-ec-mini', 'FFU mini', 'Mini FFU'),
  ],
  keyFigures: [
    { value: text('Classe 1 → 100\u00a0000', 'Class 1 → 100,000'), label: text('Propreté atteignable', 'Achievable cleanliness') },
    { value: text('0,35–0,5 m/s', '0.35–0.5 m/s'), label: text("Vitesse d'air", 'Air velocity') },
    { value: '180 mm', label: text('Hauteur version extra-plate', 'Super-thin height') },
    { value: 'UL · SEMI · CE', label: text('Certifications', 'Certifications') },
  ],
  highlights: [
    text('Moteur EC sans balais : jusqu’à deux fois moins de consommation qu’un moteur AC', 'EC brushless motor: far lower consumption than an AC motor'),
    text('Filtre HEPA 99,99 % à 0,3 µm, ULPA en option', 'HEPA filter 99.99 % at 0.3 µm, ULPA optional'),
    text('Caisson SUS 430 et alu-zinc, joint spécial sans fuite', 'SUS 430 and Al-Zn housing, special leak-free gasket'),
    text('Pilotage individuel ou centralisé de la vitesse', 'Individual or centralised speed control'),
  ],
  applications: [
    text('Plafonds filtrants de salles blanches', 'Clean-room filter ceilings'),
    text('Mini-environnements et machines de process', 'Mini-environments and process tools'),
    text('Cabines propres et tunnels', 'Clean booths and tunnels'),
    text('Culture de champignons et réparation électronique', 'Mushroom cultivation and electronics repair'),
  ],
  industries: [
    text('Semi-conducteurs & écrans', 'Semiconductors & displays'),
    text('Optoélectronique', 'Optoelectronics'),
    text('Pharmaceutique & biotechnologies', 'Pharmaceuticals & biotechnology'),
    text('Dispositifs médicaux', 'Medical devices'),
  ],
  options: [
    text('Filtre ULPA ou PTFE', 'ULPA or PTFE filter'),
    text('Préfiltre à cadre amovible', 'Framed, easy-change pre-filter'),
    text('Système de commande centralisé', 'Central control system'),
  ],
  variants: [
    variant('Standard FFU for HVAC', 'FFU standard pour plafond HVAC', text(
      'Le modèle de base des plafonds de salles blanches, en cinq formats jusqu’à 1175 × 1175 mm.',
      'The standard model for clean-room ceilings, in five sizes up to 1175 × 1175 mm.',
    ), {
      image: photo('ffu-standard', 'FFU standard pour plafond HVAC', 'Standard FFU for HVAC ceilings'),
      specs: specs(FFU_STANDARD_MODELS, [
        row('Dimensions L×P (mm)', 'Dimensions W×D (mm)', '575×575', '1175×575', '1173×873', '1473×723', '1175×1175'),
        row('Hauteur (mm)', 'Height (mm)', '350', '350', '350', '350', '350'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '7–10', '15–20', '23–30', '23–30', '30–40'),
        row('Niveau sonore (dB)', 'Noise level (dB)', '50–57', '52–59', '50–58', '50–58', '55–60'),
        row('Puissance (W)', 'Power (W)', '65–75', '89–115', '140–170', '140–170', '180–235'),
        row('Poids (kg)', 'Weight (kg)', '18', '26', '31.5', '34', '43.5'),
      ], text('Vitesse 0,35–0,5 m/s · pression statique disponible 160 Pa · monophasé 220 V.', 'Velocity 0.35–0.5 m/s · external static pressure 160 Pa · single-phase 220 V.')),
    }),
    variant('Super-Thin FFU for HVAC', 'FFU extra-plat pour plafond HVAC', text(
      'Seulement 180 mm de hauteur, pour les plénums bas et les rénovations.',
      'Only 180 mm high, for low plenums and retrofits.',
    ), {
      image: photo('ffu-super-thin', 'FFU extra-plat', 'Super-thin FFU'),
      specs: specs(['MS-SD220S', 'MS-SD320S', 'MS-SD420S', 'MS-SD430S', 'MS-SD440S'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '573×573×180', '918×573×180', '1173×573×180', '1173×873×180', '1173×1173×180'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '7–10', '12–16', '15–20', '23–30', '30–40'),
        row('Puissance (W)', 'Power (W)', '60–70', '80–100', '95–140', '160–190', '190–280'),
        row('Poids (kg)', 'Weight (kg)', '14', '16', '18', '31', '35.5'),
      ]),
    }),
    variant('MAC Type FFU 300×300', 'FFU type MAC 300×300', text(
      'FFU compact pour les petites surfaces : boîtes à gants, mini-environnements et équipements.',
      'Compact FFU for small areas: glove boxes, mini-environments and equipment.',
    ), {
      image: photo('ffu-mac', 'FFU type MAC', 'MAC type FFU'),
      specs: specs(['MAC-SD3', 'MAC-SD5', 'MAC-SD7'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '303×303×220', '403×403×210', '503×503×210'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '2–4', '3–7', '5–10.5'),
        row('Puissance (W)', 'Power (W)', '25–42', '38–53', '45–60'),
        row('Poids (kg)', 'Weight (kg)', '9', '10', '12'),
      ]),
    }),
    variant('EC Standard FFU for Equipment', 'FFU EC standard pour équipements', text(
      'Version inox SUS 304 / 430 optimisée pour l’intégration dans les machines, avec une consommation réduite.',
      'SUS 304 / 430 stainless version optimised for integration into machines, with reduced power consumption.',
    ), {
      image: photo('ffu-ec-standard', 'FFU EC standard', 'EC standard FFU'),
      specs: specs(['SD420Si', 'SD430Si', 'SD525i', 'SD440Si'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '1175×575×350', '1173×873×350', '1473×723×350', '1175×1175×350'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '15–20', '23–30', '23–30', '30–40'),
        row('Puissance (W)', 'Power (W)', '60–95', '80–145', '80–145', '115–210'),
        row('Poids (kg)', 'Weight (kg)', '28', '33.5', '36', '45.5'),
      ]),
    }),
    variant('EC Thin FFU', 'FFU EC plat', text(
      'Version de 200 mm de hauteur pour les machines où l’espace au-dessus est compté.',
      '200 mm high version for equipment with limited headroom.',
    ), {
      image: photo('ffu-ec-thin', 'FFU EC plat', 'EC thin FFU'),
      specs: specs(['M-SD220Si', 'M-SD320Si', 'M-SD420Si', 'M-SD430Si', 'M-SD440Si'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '573×573×200', '918×573×200', '1173×573×200', '1173×873×200', '1173×1173×200'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '7–10', '12–16', '15–20', '23–30', '30–40'),
        row('Puissance (W)', 'Power (W)', '45–60', '60–90', '80–120', '100–170', '150–240'),
      ]),
    }),
    variant('EC Mini FFU', 'FFU EC mini', text(
      'Le plus petit FFU de la gamme, de 300 à 500 mm de côté, pour les modules et équipements compacts.',
      'The smallest FFU in the range, 300 to 500 mm square, for compact modules and equipment.',
    ), {
      image: photo('ffu-ec-mini', 'FFU EC mini', 'EC mini FFU'),
      specs: specs(['MAC-SD3i', 'MAC-SD5i', 'MAC-SD7i'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '303×303×220', '403×403×210', '503×503×210'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '2–4', '3–7', '5–10.5'),
        row('Puissance (W)', 'Power (W)', '25–42', '38–53', '45–60'),
      ]),
    }),
    variant('EC Large Air Volume FFU', 'FFU EC grand débit', text(
      "Jusqu'à 0,9 m/s et 66 m³/min pour les zones à fort taux de renouvellement.",
      'Up to 0.9 m/s and 66 m³/min for zones with high air-change rates.',
    ), {
      image: photo('ffu-large-volume', 'FFU EC grand débit', 'EC large air volume FFU'),
      specs: specs(['B-SD420S', 'B-SD430S', 'B-SD525', 'B-SD440S'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '1175×575×350', '1173×873×350', '1473×723×350', '1175×1175×350'),
        row("Vitesse d'air (m/s)", 'Air velocity (m/s)', '0.35–0.90', '0.35–0.90', '0.35–0.90', '0.35–0.80'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '15–36', '23–55', '23–55', '31–66'),
        row('Puissance (W)', 'Power (W)', '90–290', '100–420', '100–420', '130–440'),
      ]),
    }),
    variant('Stand-Type FFU', 'FFU sur pieds', text(
      'FFU autonome posé sur table : un poste propre immédiat pour la culture de champignons, la réparation de smartphones ou les biotechnologies.',
      'Free-standing FFU that sits on a bench: an instant clean workspace for mushroom cultivation, phone repair or biotechnology.',
    ), {
      image: photo('ffu-stand', 'FFU sur pieds', 'Stand-type FFU'),
      features: [
        text('Filtre H14 99,995 % à 0,3 µm, caisson sans fuite', 'H14 filter 99.995 % at 0.3 µm, leak-free housing'),
        text('Stable sur table, inox SUS 430', 'Stable on a bench, SUS 430 stainless steel'),
        text('Préfiltre à cadre facile à changer (option)', 'Framed, easy-change pre-filter (optional)'),
      ],
      specs: specs(['2×2', '3×2', '4×2', '4×3', '4×4'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '570×570×250', '900×600×250', '1170×570×250', '1170×900×250', '1170×1170×350'),
        row("Débit d'air (m³/min)", 'Air volume (m³/min)', '6–10', '9–16', '12–20', '19–31.8', '25–41'),
        row('Puissance (W)', 'Power (W)', '40–80', '45–100', '55–115', '80–185', '100–250'),
        row('Poids (kg)', 'Weight (kg)', '15', '20', '25', '42', '46'),
      ]),
    }),
  ],
};

export const HEPA_MODULES: ProductDetails = {
  tagline: text(
    'Des diffuseurs HEPA terminaux prêts à raccorder, pour un soufflage filtré en plafond sans travaux lourds.',
    'Ready-to-connect HEPA terminal diffusers for filtered ceiling air supply without heavy works.',
  ),
  overview: [
    text(
      "Les modules terminaux HEPA (« HEPA box ») se raccordent directement à une gaine souple et s'installent dans un faux plafond standard ou à ossature T. Ils apportent un air filtré à la sortie du réseau, pour des zones de la classe 1 à la classe 100 000.",
      'HEPA terminal modules ("HEPA boxes") connect directly to a flexible duct and fit standard or T-bar ceilings. They deliver filtered air at the end of the duct network, for areas from Class 1 to Class 100,000.',
    ),
    text(
      'Les versions à remplacement côté salle permettent de changer le filtre depuis la pièce, sans outil et sans contaminer le plénum.',
      'Room-side replaceable versions let you change the filter from inside the room, tool-free and without contaminating the plenum.',
    ),
  ],
  images: [
    photo('hepa-box-room-side', 'Module HEPA à remplacement côté salle', 'Room-side replaceable HEPA module'),
    photo('hepa-box-t-bar', 'Module HEPA pour plafond à ossature T', 'HEPA module for T-bar ceilings'),
    photo('hepa-box-disposable', 'Module HEPA terminal jetable', 'Disposable HEPA terminal unit'),
  ],
  keyFigures: [
    { value: 'H13 · H14', label: text('Classes de filtre (EN 1822)', 'Filter grades (EN 1822)') },
    { value: text('99,995 %', '99.995 %'), label: text('Efficacité PAO à 0,3 µm', 'PAO efficiency at 0.3 µm') },
    { value: '80 °C', label: text('Température de service', 'Operating temperature') },
    { value: '3', label: text("Types d'installation", 'Installation types') },
  ],
  highlights: [
    text('Raccordement direct sur gaine souple', 'Direct connection to flexible ducting'),
    text('Étanchéité par joint ou gel, sans fuite', 'Gasket or gel seal for leak-free operation'),
    text('Corps aluminium anodisé et grille de protection', 'Anodised aluminium body and protective face guard'),
    text('Léger, compact et rapide à installer', 'Light, compact and quick to install'),
  ],
  applications: [
    text('Salles blanches et zones à atmosphère contrôlée', 'Clean rooms and controlled areas'),
    text('Blocs opératoires et laboratoires', 'Operating theatres and laboratories'),
    text('Rénovation de plafonds existants', 'Retrofit of existing ceilings'),
  ],
  industries: INDUSTRIES,
  variants: [
    variant('Room-Side Replaceable Module (Flush Ceiling)', 'Module à remplacement côté salle (plafond affleurant)', text(
      'Fixé par quatre suspentes, il permet de changer le filtre depuis la salle, sans outil, grâce à une étanchéité par gel.',
      'Hung on four hangers, it allows tool-free filter change from inside the room thanks to a gel seal.',
    ), {
      image: photo('hepa-box-room-side', 'Module HEPA à remplacement côté salle', 'Room-side replaceable HEPA module'),
      specs: specs(['644×644', '944×644', '1244×644', '1284×674'], [
        row('Hauteur (mm)', 'Height (mm)', '182', '182', '182', '182'),
        { label: H13_H14, values: ['17 / 15', '26 / 23', '35 / 31', '38 / 34'] },
        row('Perte de charge initiale', 'Initial pressure drop', '249 Pa', '249 Pa', '249 Pa', '249 Pa'),
      ]),
    }),
    variant('Disposable HEPA Terminal Unit', 'Module terminal HEPA jetable', text(
      'La solution la plus légère pour plafond à ossature T : module et filtre se remplacent ensemble.',
      'The lightest solution for T-bar ceilings: module and filter are replaced together.',
    ), {
      image: photo('hepa-box-disposable', 'Module HEPA terminal jetable', 'Disposable HEPA terminal unit'),
      specs: specs(['570×570', '610×610', '1170×570', '1220×610'], [
        row('Hauteur (mm)', 'Height (mm)', '137', '137', '137', '137'),
        { label: H13_H14, values: ['17 / 15', '19 / 17', '35 / 31', '39 / 35'] },
        { label: PRESSURE_DROP, values: ['249 / 500 Pa', '249 / 500 Pa', '249 / 500 Pa', '249 / 500 Pa'] },
      ]),
    }),
    variant('Room-Side Replaceable Module (T-Bar)', 'Module à remplacement côté salle (ossature T)', text(
      'Même principe de remplacement côté salle, pour une pose directe dans une ossature T.',
      'The same room-side replacement principle, for direct installation in a T-bar grid.',
    ), {
      image: photo('hepa-box-t-bar', 'Module HEPA pour plafond à ossature T', 'HEPA module for T-bar ceilings'),
      specs: specs(['570×570', '870×570', '1170×570', '1210×600'], [
        row('Hauteur (mm)', 'Height (mm)', '182', '182', '182', '182'),
        { label: H13_H14, values: ['15 / 13', '23 / 21', '32 / 28', '35 / 31'] },
      ]),
    }),
  ],
};

export const BAG_IN_BAG_OUT: ProductDetails = {
  tagline: text(
    'Changez vos filtres HEPA contaminés sans jamais exposer vos opérateurs.',
    'Change contaminated HEPA filters without ever exposing your operators.',
  ),
  overview: [
    text(
      "Le caisson Bag-In / Bag-Out permet de remplacer les préfiltres et filtres HEPA ou ULPA à travers un sac étanche, sans contact entre l'opérateur et le filtre usagé. C'est l'équipement de référence pour les zones en dépression et les laboratoires manipulant des agents biologiques ou des virus.",
      'The Bag-In / Bag-Out housing lets you replace pre-filters and HEPA or ULPA filters through a sealed bag, with no contact between the operator and the used filter. It is the reference equipment for negative-pressure zones and laboratories handling biological agents or viruses.',
    ),
  ],
  images: [
    photo('bibo-1', 'Caisson de filtration Bag-In / Bag-Out', 'Bag-In / Bag-Out filter housing'),
    photo('bibo-2', 'Caisson Bag-In / Bag-Out à plusieurs étages', 'Multi-stage Bag-In / Bag-Out housing'),
  ],
  keyFigures: [
    { value: text('3 360 → 20 160', '3,360 → 20,160'), label: text('Débit (m³/h)', 'Air volume (m³/h)') },
    { value: text('99,99 %', '99.99 %'), label: text('Efficacité HEPA à 0,3 µm', 'HEPA efficiency at 0.3 µm') },
    { value: text('Inox 2,5 mm', '2.5 mm stainless steel'), label: text('Construction', 'Construction') },
    { value: 'UV', label: text('Lampe germicide intégrée', 'Built-in germicidal lamp') },
  ],
  highlights: [
    text('Préfiltre et filtre HEPA/ULPA avec portes de maintenance', 'Pre-filter and HEPA/ULPA filter with maintenance doors'),
    text('Sacs PE aseptiques fournis', 'Aseptic PE bags supplied'),
    text('Brides de raccordement amont et aval', 'Inlet and outlet duct flanges'),
    text('Lampe UV 15 W par étage', '15 W UV lamp per stage'),
  ],
  applications: [
    text('Laboratoires P3 / P4 et zones confinées', 'BSL-3 / BSL-4 labs and containment zones'),
    text('Extraction de zones en dépression', 'Exhaust of negative-pressure areas'),
    text('Production pharmaceutique de principes actifs', 'Pharmaceutical API production'),
  ],
  industries: [
    text('Biosécurité & laboratoires', 'Biosafety & laboratories'),
    text('Pharmaceutique', 'Pharmaceutical'),
    text('Hôpitaux', 'Hospitals'),
    text('Nucléaire', 'Nuclear'),
  ],
  specs: specs(['BI-56', 'BI-83', 'BI-112', 'BI-224', 'BI-336'], [
    row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '1030×700×780', '1030×1010×780', '1030×1315×780', '1030×1315×1600', '1030×1315×2420'),
    row('Débit (m³/h)', 'Air volume (m³/h)', '3360', '4980', '6720', '13440', '20160'),
    row('Lampes UV', 'UV lamps', '15 W ×1', '15 W ×1', '15 W ×1', '15 W ×2', '15 W ×3'),
    row('Sacs PE aseptiques', 'Aseptic PE bags', '×2', '×2', '×2', '×4', '×6'),
    { label: text('Alimentation', 'Power supply'), values: [SINGLE_PHASE, SINGLE_PHASE, SINGLE_PHASE, SINGLE_PHASE, SINGLE_PHASE] },
  ], text('Sept tailles standard (BI-56 à BI-336), configurations sur mesure.', 'Seven standard sizes (BI-56 to BI-336), custom configurations available.')),
};

export const PRESSURE_DAMPERS: ProductDetails = {
  tagline: text(
    'Maintenez une surpression stable et sûre dans vos salles blanches, sans électronique.',
    'Keep a stable, safe positive pressure in your clean rooms, with no electronics.',
  ),
  overview: [
    text(
      "Le clapet de surpression évacue en continu l'excès de pression interne pour maintenir la cascade de pressions entre salles. Son contrepoids réglable fixe le seuil d'ouverture, de 0,2 à 2,5 mmCE.",
      'The pressure relief damper continuously bleeds off excess internal pressure to maintain the pressure cascade between rooms. An adjustable counterweight sets the opening threshold from 0.2 to 2.5 mmAq.',
    ),
  ],
  images: [photo('damper', 'Clapet de surpression', 'Pressure relief damper')],
  keyFigures: [
    { value: text('0,2–2,5 mmCE', '0.2–2.5 mmAq'), label: text('Plage de réglage', 'Adjustment range') },
    { value: '10–15 m³/min', label: text("Débit d'air", 'Air flow') },
    { value: '2', label: text('Tailles', 'Sizes') },
    { value: '0 W', label: text('Consommation', 'Power use') },
  ],
  highlights: [
    text('Contrepoids réglable et verrouillable par vis', 'Adjustable counterweight, locked by screw'),
    text('Corps et grille en acier laminé à froid peint', 'Powder-coated cold-rolled steel body and grille'),
    text('Volet en aluminium', 'Aluminium windshield'),
  ],
  applications: [
    text('Cascades de pression entre salles', 'Pressure cascades between rooms'),
    text('Sas et couloirs propres', 'Airlocks and clean corridors'),
  ],
  industries: INDUSTRIES,
  specs: specs(['D400', 'D600'], [
    row('Dimensions L×H (mm)', 'Dimensions W×H (mm)', '320×390', '590×390'),
    row('Ouverture de réservation (mm)', 'Wall opening (mm)', '290×360', '560×360'),
    row('Plage de réglage (mmCE)', 'Pressure range (mmAq)', '0.2–2.5', '0.2–2.5'),
    row("Débit d'air (m³/min)", 'Air flow (m³/min)', '≈ 10', '≈ 15'),
  ]),
};

export const SHIELD_FFU: ProductDetails = {
  tagline: text(
    'Un écran mobile à flux d’air filtré pour séparer les personnes et limiter la contamination croisée.',
    'A mobile filtered-air screen that separates people and limits cross-contamination.',
  ),
  overview: [
    text(
      "L'écran FFU anti-contamination croisée combine un ventilateur et un filtre à haute efficacité dans un panneau mobile. Utilisé seul ou en ligne, il crée une barrière d'air propre entre postes, guichets ou lits.",
      'The anti-cross-infection shield FFU combines a fan and a high-efficiency filter in a mobile panel. Used alone or in a row, it creates a clean-air barrier between workstations, counters or beds.',
    ),
  ],
  images: [photo('shield-ffu', 'Écran FFU anti-contamination croisée', 'Anti-cross-infection shield FFU')],
  keyFigures: [
    { value: '8–10 m³/min', label: text("Débit d'air", 'Air volume') },
    { value: '50 dB', label: text('Niveau sonore', 'Noise level') },
    { value: '700×200×1500', label: text('Dimensions (mm)', 'Dimensions (mm)') },
    { value: '160–178 W', label: text('Puissance', 'Power') },
  ],
  highlights: [
    text('Panneau mobile, utilisable seul ou en ligne', 'Mobile panel, used alone or in a row'),
    text('Filtration à haute efficacité', 'High-efficiency filtration'),
    text('Fonctionnement silencieux', 'Quiet operation'),
  ],
  applications: [
    text('Guichets et accueils', 'Counters and reception desks'),
    text('Salles de soins et chambres', 'Treatment rooms and wards'),
    text('Bureaux et open spaces', 'Offices and open-plan spaces'),
  ],
  industries: [text('Santé', 'Healthcare'), text('Tertiaire', 'Offices'), text('Éducation', 'Education')],
  specs: specs(['CACiS-10D', 'CACiS-10P'], [
    row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '700×200×1500', '700×200×1500'),
    row("Débit d'air (m³/min)", 'Air volume (m³/min)', '8 / 10', '8 / 10'),
    row('Niveau sonore (dB)', 'Noise level (dB)', '50', '50'),
    row('Puissance (W)', 'Power (W)', '160', '178'),
    { label: text('Alimentation', 'Power supply'), values: [SINGLE_PHASE_220, SINGLE_PHASE_220] },
  ]),
};

