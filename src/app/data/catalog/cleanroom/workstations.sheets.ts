import { ProductDetails } from '@core/models/catalog.model';
import { text } from '../catalog.builders';
import { HEPA_9999, HEPA_H14, SINGLE_PHASE, STEEL_BODY, photo, row, specs, variant } from './cleanroom.builders';

/** Clean workstations and enclosures: laminar hoods, biosafety cabinets, isolators and storage. */

const INDUSTRIES = [
  text('Laboratoires & recherche', 'Laboratories & research'),
  text('Électronique & semi-conducteurs', 'Electronics & semiconductors'),
  text('Pharmaceutique & biotechnologies', 'Pharmaceuticals & biotechnology'),
  text('Agroalimentaire', 'Food processing'),
];

const BENCH_SIZES = [text('3 pieds', '3 ft'), text('4 pieds', '4 ft'), text('5 pieds', '5 ft'), text('6 pieds', '6 ft')];

export const CLEAN_BENCHES: ProductDetails = {
  tagline: text(
    'Un plan de travail ISO 5 sous flux laminaire HEPA, fixe ou portable.',
    'An ISO 5 work surface under HEPA laminar flow, fixed or portable.',
  ),
  overview: [
    text(
      "La hotte à flux laminaire souffle un air filtré HEPA, unidirectionnel, sur la surface de travail : les particules sont chassées hors de la zone et vos échantillons restent protégés. Le flux peut être vertical (descendant depuis le filtre placé au-dessus) ou horizontal (du fond vers l'opérateur).",
      'A laminar flow hood blows unidirectional HEPA-filtered air over the work surface, sweeping particles out of the area to protect your samples. Airflow can be vertical (down from a top-mounted filter) or horizontal (from the back towards the operator).',
    ),
    text(
      'La gamme Plus pour usage continu dispose de cinq vitesses, d’un affichage numérique de la pression différentielle et d’alarmes ; la version portable CBP-54 crée un poste ISO 5 partout où vous en avez besoin.',
      'The Plus range for continuous use offers five speeds, a digital differential-pressure display and alarms; the portable CBP-54 creates an ISO 5 workstation wherever you need one.',
    ),
  ],
  images: [
    photo('clean-bench', 'Hotte à flux laminaire Plus', 'Clean Bench Plus laminar flow hood'),
    photo('clean-bench-portable', 'Hotte à flux laminaire portable CBP-54i', 'CBP-54i portable laminar flow hood'),
  ],
  keyFigures: [
    { value: 'ISO 5', label: text('Classe de propreté', 'Cleanliness class') },
    { value: text('0,5 m/s', '0.5 m/s'), label: text("Vitesse d'air", 'Air velocity') },
    { value: '3 → 6 ft', label: text('Largeurs de plan', 'Work-surface widths') },
    { value: '16 kg', label: text('Version portable', 'Portable version') },
  ],
  highlights: [
    text('Flux vertical ou horizontal', 'Vertical or horizontal airflow'),
    text('Cinq vitesses et affichage de la pression différentielle', 'Five speeds and differential-pressure display'),
    text('Plan de travail inox SUS 304, éclairage intégré', 'SUS 304 stainless worktop, built-in lighting'),
    text('Alarme de défaut et indicateur de remplacement du filtre', 'Fault alarm and filter-replacement indicator'),
  ],
  applications: [
    text('Préparation d’échantillons et culture', 'Sample preparation and culture'),
    text('Assemblage électronique et optique', 'Electronics and optics assembly'),
    text('Contrôle qualité en salle blanche', 'Clean-room quality control'),
  ],
  industries: INDUSTRIES,
  options: [text('Barre ionisante antistatique', 'Anti-static ionising bar')],
  variants: [
    variant('Vertical Laminar Flow Clean Bench (Plus)', 'Hotte à flux laminaire vertical (Plus)', text(
      "L'air descend du filtre HEPA placé au-dessus du plan : la configuration la plus polyvalente.",
      'Air flows down from the HEPA filter above the worktop: the most versatile configuration.',
    ), {
      image: photo('clean-bench', 'Hotte à flux laminaire vertical', 'Vertical laminar flow clean bench'),
      specs: specs(BENCH_SIZES, [
        row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', '940×917×2000', '1240×917×2000', '1540×917×2000', '1840×917×2000'),
        row('Volume utile L×P×H (mm)', 'Work area W×D×H (mm)', '900×720×600', '1200×720×600', '1500×720×600', '1800×720×600'),
        row('Puissance (kW)', 'Power (kW)', '0.3', '0.3', '0.5', '0.5'),
      ], text('Filtre HEPA 99,99 % à 0,3 µm · vitesse 0,5 m/s · ventilateur DC.', 'HEPA filter 99.99 % at 0.3 µm · velocity 0.5 m/s · DC blower.')),
    }),
    variant('Horizontal Laminar Flow Clean Bench (Plus)', 'Hotte à flux laminaire horizontal (Plus)', text(
      "L'air part du fond de la hotte vers l'opérateur : idéal pour les pièces hautes et l'assemblage.",
      'Air flows from the back of the hood towards the operator: ideal for tall parts and assembly work.',
    ), {
      image: photo('clean-bench', 'Hotte à flux laminaire horizontal', 'Horizontal laminar flow clean bench'),
      specs: specs(BENCH_SIZES, [
        row('Dimensions extérieures L×P×H (mm)', 'External dimensions W×D×H (mm)', '940×917×2000', '1240×917×2000', '1540×917×2000', '1840×917×2000'),
        row('Volume utile L×P×H (mm)', 'Work area W×D×H (mm)', '900×600×600', '1200×600×600', '1500×600×600', '1800×600×600'),
        row('Puissance (kW)', 'Power (kW)', '0.3', '0.3', '0.45', '0.45'),
      ]),
    }),
    variant('Portable Laminar Flow Hood', 'Hotte à flux laminaire portable', text(
      'Hotte horizontale légère à FFU intégré, qui se transporte et se monte en quelques minutes.',
      'Lightweight horizontal hood with a built-in FFU that travels and sets up in minutes.',
    ), {
      image: photo('clean-bench-portable', 'Hotte à flux laminaire portable', 'Portable laminar flow hood'),
      specs: specs(['CBP-54i', 'CBP-54'], [
        row('Dimensions L×P×H (mm)', 'Dimensions W×D×H (mm)', '550×240×450', '550×200×450'),
        { label: text('Filtre', 'Filter'), values: [HEPA_H14, HEPA_H14] },
        row("Vitesse d'air (m/s)", 'Air velocity (m/s)', '0.38–0.5', '0.38–0.5'),
        row('Puissance (W)', 'Power (W)', '30–45', '35–60'),
        row('Poids (kg)', 'Weight (kg)', '16', '13'),
      ]),
    }),
  ],
};

export const BIOSAFETY_CABINETS: ProductDetails = {
  tagline: text(
    "Protégez l'opérateur, l'échantillon et l'environnement, de la classe I à la classe II B2.",
    'Protect the operator, the sample and the environment, from Class I to Class II B2.',
  ),
  overview: [
    text(
      "Le poste de sécurité microbiologique (PSM) isole l'opérateur des substances dangereuses grâce à une entrée d'air frontale et à une extraction filtrée HEPA. Le choix de la classe dépend des agents manipulés et de la part d'air recyclé ou rejeté.",
      'A biosafety cabinet (BSC) isolates the operator from hazardous substances with a frontal inflow and HEPA-filtered exhaust. The right class depends on the agents handled and on how much air is recirculated or exhausted.',
    ),
  ],
  images: [photo('bsc', 'Poste de sécurité microbiologique', 'Biosafety cabinet')],
  keyFigures: [
    { value: 'I · II A1 · A2 · B1 · B2', label: text('Classes disponibles', 'Available classes') },
    { value: text('0,38–0,5 m/s', '0.38–0.5 m/s'), label: text("Vitesse d'entrée d'air", 'Inflow velocity') },
    { value: 'HEPA', label: text('Filtration soufflage et extraction', 'Supply and exhaust filtration') },
    { value: '0 → 100 %', label: text('Air rejeté selon classe', 'Air exhausted by class') },
  ],
  highlights: [
    text('Protection de l’opérateur, du produit et de l’environnement (classe II)', 'Operator, product and environment protection (Class II)'),
    text('Raccordement par hotte ou gaine rigide selon la classe', 'Canopy or hard-duct exhaust depending on class'),
    text('Accompagnement au choix de la classe selon vos agents', 'Help choosing the class for your agents'),
  ],
  applications: [
    text('Microbiologie et culture cellulaire', 'Microbiology and cell culture'),
    text('Manipulation de produits chimiques et radionucléides', 'Handling chemicals and radionuclides'),
    text('Laboratoires hospitaliers et de recherche', 'Hospital and research laboratories'),
  ],
  industries: [
    text('Laboratoires médicaux', 'Medical laboratories'),
    text('Pharmaceutique', 'Pharmaceutical'),
    text('Recherche biomédicale', 'Biomedical research'),
  ],
  specs: specs([text('Classe I', 'Class I'), text('Classe II A1', 'Class II A1'), text('Classe II A2', 'Class II A2'), text('Classe II B1', 'Class II B1'), text('Classe II B2', 'Class II B2')], [
    row("Vitesse d'entrée d'air (m/s)", 'Inflow velocity (m/s)', '0.38', '0.38', '0.5', '0.5', '0.5'),
    row('Air recyclé (%)', 'Air recirculated (%)', '0', '70', '70', '30', '0'),
    row('Air rejeté (%)', 'Air exhausted (%)', '100', '30', '30', '70', '100'),
    row('Extraction', 'Exhaust',
      text('Gaine rigide', 'Hard duct'),
      text('Hotte ou gaine', 'Canopy or duct'),
      text('Hotte ou gaine', 'Canopy or duct'),
      text('Gaine rigide', 'Hard duct'),
      text('Gaine rigide', 'Hard duct')),
  ]),
};

export const GLOVE_BOXES: ProductDetails = {
  tagline: text(
    'Une enceinte totalement isolée, en surpression ou en dépression, pour les manipulations les plus sensibles.',
    'A fully isolated enclosure, under positive or negative pressure, for the most sensitive handling.',
  ),
  overview: [
    text(
      "L'isolateur à gants offre un volume de travail entièrement clos : le produit est protégé de l'environnement (surpression, ISO 5) ou l'opérateur est protégé du produit (dépression). Son taux de fuite inférieur à 0,5 %/h le rend compatible avec les exigences OEB 5.",
      'The glove box isolator provides a fully enclosed work volume: the product is protected from the environment (positive pressure, ISO 5) or the operator is protected from the product (negative pressure). Its leak rate below 0.5 %/h meets OEB 5 requirements.',
    ),
  ],
  images: [photo('glove-box', 'Isolateur à gants', 'Isolation glove box')],
  keyFigures: [
    { value: 'OEB 5', label: text('Confinement', 'Containment') },
    { value: text('< 0,5 %/h', '< 0.5 %/h'), label: text('Taux de fuite', 'Leak rate') },
    { value: 'ISO 5', label: text('Classe en surpression (grade A)', 'Class under positive pressure (grade A)') },
    { value: '2 → 4', label: text('Ports de gants', 'Glove ports') },
  ],
  highlights: [
    text('Inox SUS 304 ou SUS 316', 'SUS 304 or SUS 316 stainless steel'),
    text('Version surpression ou dépression', 'Positive or negative pressure version'),
    text('Sas de transfert 400 × 400 × 400 mm en option', 'Optional 400 × 400 × 400 mm transfer chamber'),
    text('Filtre HEPA H14 99,995 % à 0,3 µm', 'HEPA H14 filter 99.995 % at 0.3 µm'),
  ],
  applications: [
    text('Manipulation de composés très actifs (HPAPI)', 'Handling highly potent compounds (HPAPI)'),
    text('Préparations stériles', 'Sterile preparations'),
    text('Procédés sous atmosphère contrôlée', 'Processes under controlled atmosphere'),
  ],
  industries: [text('Pharmaceutique', 'Pharmaceutical'), text('Biotechnologies', 'Biotechnology'), text('Recherche', 'Research')],
  options: [
    text('Prise étanche et port déchets', 'Waterproof socket and waste port'),
    text('Décontamination automatique au H₂O₂', 'Automatic H₂O₂ decontamination'),
    text('Nettoyage en place (CIP)', 'Clean-in-place (CIP)'),
    text('Gants néoprène monobloc 6" à 12"', 'One-piece neoprene gloves, 6" to 12"'),
  ],
  specs: specs(['IGL/IGN-2', 'IGL/IGN-3', 'IGL/IGN-4'], [
    row('Volume de travail L×P×H (mm)', 'Working chamber W×D×H (mm)', '1200×745×850', '1500×745×850', '1800×745×850'),
    row('Ports de gants (8")', 'Glove ports (8")', '2', '3', '4'),
    row('Éclairement', 'Illuminance', '> 500 lux', '> 500 lux', '> 500 lux'),
    row('Niveau sonore', 'Noise level', '< 65 dBA', '< 65 dBA', '< 65 dBA'),
  ], text('IGL : surpression · IGN : dépression. Air comprimé > 5 bar fourni par le client.', 'IGL: positive pressure · IGN: negative pressure. Compressed air > 5 bar supplied by the client.')),
};

export const CLEAN_STOCKERS: ProductDetails = {
  tagline: text(
    'Des tenues de salle blanche qui restent propres entre deux utilisations.',
    'Clean-room garments that stay clean between uses.',
  ),
  overview: [
    text(
      "L'armoire de stockage propre balaie en permanence les vêtements et chaussures de salle blanche avec un flux laminaire filtré HEPA, éliminant fibres et poussières déposées sur les tissus.",
      'The clean stocker continuously sweeps clean-room garments and shoes with HEPA-filtered laminar flow, removing lint and dust from the fabric.',
    ),
  ],
  images: [photo('clean-stocker', 'Armoire de stockage propre', 'Clean stocker')],
  keyFigures: [
    { value: 'HEPA', label: text('Flux laminaire filtré', 'Filtered laminar flow') },
    { value: '3', label: text('Versions', 'Versions') },
    { value: text('Sur mesure', 'Custom'), label: text('Dimensions', 'Dimensions') },
    { value: text('Silencieux', 'Quiet'), label: text('Ventilateur à vitesse variable', 'Variable-speed blower') },
  ],
  highlights: [
    text('Ventilateur à entraînement direct, vitesse variable', 'Direct-drive, variable-speed blower'),
    text('Filtre HEPA 99,99 % à 0,3 µm', 'HEPA filter 99.99 % at 0.3 µm'),
    text('Façade à lanières PVC antistatiques, acrylique ou verre', 'Anti-static PVC strip curtain, acrylic or glass front'),
  ],
  applications: [
    text('Vestiaires de salles blanches', 'Clean-room gowning rooms'),
    text('Stockage des chaussures et sur-chaussures', 'Storage of shoes and overshoes'),
  ],
  industries: INDUSTRIES,
  specs: specs([], [
    row('Versions', 'Versions', text('Tenues et chaussures · tenues · chaussures', 'Garments & shoes · garments · shoes')),
    { label: text('Construction', 'Construction'), values: [STEEL_BODY] },
    { label: text('Filtre', 'Filter'), values: [HEPA_9999] },
    { label: text('Alimentation', 'Power supply'), values: [SINGLE_PHASE] },
  ]),
};

export const TESTING_BOOTHS: ProductDetails = {
  tagline: text(
    'Une cabine de prélèvement en surpression qui protège le soignant à chaque test.',
    'A positive-pressure sampling booth that protects staff at every test.',
  ),
  overview: [
    text(
      "La cabine de prélèvement à pression positive ne laisse sortir l'air que de l'intérieur vers l'extérieur : l'air contaminé ne peut pas y pénétrer. Le soignant prélève à travers des gants intégrés, en toute sécurité, depuis un espace climatisé.",
      'The positive-pressure sampling booth only lets air flow from inside to outside, so contaminated air cannot get in. Staff take samples safely through built-in gloves, from an air-conditioned space.',
    ),
    text(
      'Avec deux postes de prélèvement, une cabine traite au moins 12 personnes par heure, et jusqu’à 240 par jour en situation d’urgence.',
      'With two sampling positions, one booth handles at least 12 people per hour, and up to 240 a day in emergencies.',
    ),
  ],
  images: [photo('testing-booth', 'Cabine de prélèvement à pression positive', 'Positive pressure testing booth')],
  keyFigures: [
    { value: '2', label: text('Postes de prélèvement', 'Sampling positions') },
    { value: '≥ 12/h', label: text('Prélèvements par heure', 'Samples per hour') },
    { value: '240', label: text('Prélèvements par jour (urgence)', 'Samples per day (emergency)') },
    { value: text('Climatisée', 'Air-conditioned'), label: text('Confort du soignant', 'Staff comfort') },
  ],
  highlights: [
    text('Technologie de surpression brevetée', 'Patented positive-pressure technology'),
    text('Climatisation intégrée', 'Built-in air conditioning'),
    text('Prélèvement à travers des gants intégrés', 'Sampling through built-in gloves'),
  ],
  applications: [
    text('Centres de dépistage', 'Testing centres'),
    text('Hôpitaux et cliniques', 'Hospitals and clinics'),
  ],
  industries: [text('Santé', 'Healthcare'), text('Laboratoires médicaux', 'Medical laboratories')],
};

export const PARTITION_PANELS: ProductDetails = {
  tagline: text(
    'Des cloisons modulaires pour créer ou réorganiser vos zones propres rapidement.',
    'Modular partitions to create or reorganise clean areas quickly.',
  ),
  overview: [
    text(
      'Nos systèmes de cloisons modulaires délimitent laboratoires, salles blanches, zones de procédés et postes de travail. Ils s’assemblent rapidement, se déplacent facilement et offrent des surfaces lisses faciles à nettoyer.',
      'Our modular partition systems enclose laboratories, clean rooms, process areas and workstations. They assemble quickly, move easily and provide smooth, easy-to-clean surfaces.',
    ),
  ],
  images: [photo('partition', 'Cloisons modulaires', 'Modular partition panels')],
  keyFigures: [
    { value: text('Modulaire', 'Modular'), label: text('Système', 'System') },
    { value: text('Sur mesure', 'Custom'), label: text('Implantation', 'Layout') },
    { value: '3', label: text('Secteurs principaux', 'Main sectors') },
    { value: text('Lisse', 'Smooth'), label: text('Surfaces faciles à nettoyer', 'Easy-to-clean surfaces') },
  ],
  highlights: [
    text('Montage rapide et reconfigurable', 'Quick, reconfigurable assembly'),
    text('Adapté aux salles blanches et laboratoires', 'Suited to clean rooms and laboratories'),
  ],
  applications: [
    text('Création de salles blanches', 'Clean-room construction'),
    text('Cloisonnement de zones de procédés', 'Enclosing process areas'),
  ],
  industries: [
    text('Électronique', 'Electronics'),
    text('Médical', 'Medical'),
    text('Biotechnologies', 'Biotechnology'),
  ],
};

export const SMOKE_GENERATORS: ProductDetails = {
  tagline: text(
    'Visualisez vos flux d’air pour qualifier hottes, FFU et salles blanches.',
    'See your airflow to qualify hoods, FFUs and clean rooms.',
  ),
  overview: [
    text(
      "Le générateur de fumée produit une vapeur d'eau visible qui rend les flux d'air observables : idéal pour vérifier le caractère laminaire d'une hotte, repérer les turbulences et filmer les tests de visualisation exigés lors des qualifications.",
      'The smoke generator produces visible water vapour that makes airflow observable: ideal for checking that a hood is laminar, spotting turbulence and recording the airflow visualisation tests required during qualification.',
    ),
  ],
  images: [photo('smoke-generator', 'Générateur de fumée pour visualisation des flux', 'Smoke generator for airflow visualization')],
  keyFigures: [
    { value: text('Réglable', 'Adjustable'), label: text('Débit de vapeur', 'Vapour output') },
    { value: text('Eau', 'Water'), label: text('Sans résidu chimique', 'No chemical residue') },
    { value: text('Alarme', 'Alarm'), label: text('Surchauffe', 'Overheating') },
    { value: text('Jauge', 'Gauge'), label: text("Niveau d'eau", 'Water level') },
  ],
  highlights: [
    text('Débit de vapeur réglable', 'Adjustable vapour volume'),
    text("Alarme de surchauffe de l'eau", 'Water overheating alarm'),
    text("Indicateur de niveau d'eau", 'Water level gauge'),
  ],
  applications: [
    text('Qualification de salles blanches (ISO 14644-3)', 'Clean-room qualification (ISO 14644-3)'),
    text('Contrôle des hottes et PSM', 'Hood and BSC checks'),
  ],
  industries: INDUSTRIES,
};
