import { LocalizedText } from '@core/models/i18n.model';
import { ProductDetails, ProductImage, SpecRow } from '@core/models/catalog.model';
import { text } from '../catalog.builders';

/**
 * Radiation-shielding equipment (lead-lined furniture, containers, doors and screens).
 * No supplier datasheet yet: lead thicknesses and dimensions are sized per project,
 * so the sheets describe construction and options rather than fixed figures.
 */

const photo = (file: string, width: number, height: number, fr: string, en: string): ProductImage => ({
  src: `assets/products/nuclear/${file}.webp`,
  width,
  height,
  alt: text(fr, en),
});

const spec = (fr: string, en: string, value: LocalizedText): SpecRow => ({ label: text(fr, en), values: [value] });

const PER_STUDY = text('Selon votre étude de poste', 'Sized to your shielding study');
const LEAD = text('Plomb', 'Lead');

const INDUSTRIES = [
  text('Médecine nucléaire', 'Nuclear medicine'),
  text('Radiopharmacie', 'Radiopharmacy'),
  text('Centres de recherche', 'Research centres'),
  text('Industrie nucléaire', 'Nuclear industry'),
];

export const L_BLOCK: ProductDetails = {
  tagline: text(
    "Un poste de manipulation blindé pour préparer les sources radioactives à l'abri.",
    'A shielded workstation for handling radioactive sources safely.',
  ),
  overview: [
    text(
      "Le L-Block est un écran de protection en forme de L posé sur une base mobile. Sa paroi frontale doublée de plomb protège le buste de l'opérateur, tandis que le hublot en verre au plomb incliné laisse une vue directe sur la zone de travail.",
      "The L-Block is an L-shaped protective shield on a mobile base. Its lead-lined front wall protects the operator's torso, while the angled lead-glass window gives a direct view of the work area.",
    ),
    text(
      "Il est utilisé pour la préparation, le fractionnement et le contrôle des radionucléides en médecine nucléaire, en radiopharmacie et en laboratoire de recherche.",
      'It is used to prepare, dispense and check radionuclides in nuclear medicine, radiopharmacy and research laboratories.',
    ),
  ],
  images: [photo('l-block', 444, 437, 'Écran de protection L-Block sur roulettes avec hublot plombé', 'Mobile L-Block shield with lead-glass window')],
  keyFigures: [
    { value: LEAD, label: text('Blindage intégré', 'Built-in shielding') },
    { value: text('Verre au plomb', 'Lead glass'), label: text('Hublot de visée', 'Viewing window') },
    { value: text('Inox', 'Stainless'), label: text('Finition décontaminable', 'Easy-to-clean finish') },
    { value: text('Mobile', 'Mobile'), label: text('Base sur roulettes', 'Base on castors') },
  ],
  highlights: [
    text('Paroi frontale doublée de plomb et hublot en verre au plomb', 'Lead-lined front wall and lead-glass window'),
    text("Découpes ergonomiques pour les bras de l'opérateur", "Ergonomic cut-outs for the operator's arms"),
    text('Habillage inox facile à décontaminer', 'Stainless-steel cladding, easy to decontaminate'),
    text('Base mobile sur roulettes à frein', 'Mobile base on braked castors'),
  ],
  applications: [
    text('Préparation et fractionnement de doses', 'Dose preparation and dispensing'),
    text('Marquage et contrôle qualité des radiopharmaceutiques', 'Radiopharmaceutical labelling and quality control'),
    text('Manipulation de sources en laboratoire', 'Source handling in the laboratory'),
  ],
  industries: INDUSTRIES,
  specs: {
    models: [],
    rows: [
      spec('Épaisseur de plomb', 'Lead thickness', PER_STUDY),
      spec('Hublot', 'Viewing window', text('Verre au plomb, incliné', 'Lead glass, angled')),
      spec('Habillage', 'Cladding', text('Acier inoxydable', 'Stainless steel')),
      spec('Base', 'Base', text('Châssis mobile sur roulettes à frein', 'Mobile frame on braked castors')),
    ],
  },
  options: [
    text('Écrans latéraux complémentaires', 'Additional side shields'),
    text('Plan de travail blindé', 'Shielded work surface'),
    text("Choix de l'énergie d'isotope (99mTc, 18F, 131I…)", 'Designed for your isotopes (99mTc, 18F, 131I…)'),
  ],
};

export const SHIELDED_SAFETY_STORAGE: ProductDetails = {
  tagline: text(
    'Stocker et transporter les sources radioactives dans un conteneur blindé.',
    'Store and carry radioactive sources in a shielded container.',
  ),
  overview: [
    text(
      "Ce conteneur cylindrique blindé accueille flacons, seringues et sources scellées pendant leur stockage ou leur transport dans l'établissement. Le couvercle ajusté et la poignée intégrée permettent une manipulation sûre, sans exposition directe.",
      'This shielded cylindrical container holds vials, syringes and sealed sources during storage or transport inside the facility. The close-fitting lid and built-in handle allow safe handling without direct exposure.',
    ),
  ],
  images: [
    photo('shielded-safety-storage', 405, 564, 'Conteneur de stockage blindé cylindrique avec poignée', 'Cylindrical shielded storage container with handle'),
  ],
  keyFigures: [
    { value: LEAD, label: text('Corps blindé', 'Shielded body') },
    { value: text('Couvercle', 'Lid'), label: text('Fermeture ajustée', 'Close-fitting closure') },
    { value: text('Poignée', 'Handle'), label: text('Transport en sécurité', 'Safe carrying') },
    { value: text('Sur mesure', 'Custom'), label: text('Diamètre et hauteur', 'Diameter and height') },
  ],
  highlights: [
    text('Corps et couvercle blindés', 'Shielded body and lid'),
    text('Poignée de transport intégrée', 'Built-in carrying handle'),
    text('Cavité dimensionnée selon vos flacons et seringues', 'Cavity sized to your vials and syringes'),
  ],
  applications: [
    text('Stockage de sources et de radiopharmaceutiques', 'Storage of sources and radiopharmaceuticals'),
    text('Transport interne entre laboratoire et salle d’examen', 'Internal transport between laboratory and examination room'),
    text('Mise en décroissance de petits volumes', 'Decay storage of small volumes'),
  ],
  industries: INDUSTRIES,
  specs: {
    models: [],
    rows: [
      spec('Blindage', 'Shielding', PER_STUDY),
      spec('Cavité intérieure', 'Inner cavity', text('Selon flacons / seringues', 'To fit vials / syringes')),
      spec('Finition', 'Finish', text('Métal décontaminable', 'Easy-to-clean metal finish')),
    ],
  },
};

export const SHIELDED_WASTE_CONTAINERS: ProductDetails = {
  tagline: text(
    'Collecter les déchets radioactifs et les laisser décroître en toute sécurité.',
    'Collect radioactive waste and let it decay safely.',
  ),
  overview: [
    text(
      "La poubelle blindée est une armoire doublée de plomb munie d'une ouverture de dépôt sur le dessus. Les déchets contaminés (seringues, compresses, flacons) y sont collectés dans des bacs coulissants, puis conservés le temps de leur décroissance radioactive avant élimination.",
      'The shielded waste container is a lead-lined cabinet with a disposal opening on top. Contaminated waste (syringes, swabs, vials) is collected in sliding trays, then kept while its radioactivity decays before disposal.',
    ),
  ],
  images: [
    photo('shielded-waste-container', 403, 315, 'Poubelle blindée ouverte avec bacs coulissants', 'Open shielded waste container with sliding trays'),
  ],
  keyFigures: [
    { value: LEAD, label: text('Parois blindées', 'Shielded walls') },
    { value: text('Bacs', 'Trays'), label: text('Tiroirs coulissants', 'Sliding drawers') },
    { value: text('Dépôt', 'Drop-in'), label: text('Ouverture sur le dessus', 'Top opening') },
    { value: text('2 portes', '2 doors'), label: text('Accès frontal', 'Front access') },
  ],
  highlights: [
    text('Armoire doublée de plomb à deux portes', 'Lead-lined two-door cabinet'),
    text('Ouverture de dépôt sur le plateau', 'Drop-in opening in the top'),
    text('Bacs coulissants pour vider et trier facilement', 'Sliding trays for easy emptying and sorting'),
  ],
  applications: [
    text('Collecte des déchets de médecine nucléaire', 'Nuclear medicine waste collection'),
    text('Stockage en décroissance avant élimination', 'Decay storage before disposal'),
    text('Laboratoires manipulant des sources non scellées', 'Laboratories handling unsealed sources'),
  ],
  industries: INDUSTRIES,
  specs: {
    models: [],
    rows: [
      spec('Blindage', 'Shielding', PER_STUDY),
      spec('Rangement', 'Storage', text('Bacs coulissants', 'Sliding trays')),
      spec('Dépôt', 'Disposal', text('Ouverture sur le plateau supérieur', 'Opening in the top surface')),
    ],
  },
};

export const SHIELDING_DOORS: ProductDetails = {
  tagline: text(
    'Des portes qui ferment la salle aux rayonnements, pas aux équipes.',
    'Doors that close the room to radiation, not to your teams.',
  ),
  overview: [
    text(
      "Les portes de radioprotection assurent la continuité du blindage des salles de radiologie, de scanner, de médecine nucléaire ou de radiothérapie. Elles sont doublées de plomb et peuvent recevoir un hublot en verre au plomb pour surveiller la salle.",
      'Radiation-shielding doors keep the shielding of X-ray, CT, nuclear medicine and radiotherapy rooms continuous. They are lead-lined and can include a lead-glass window to keep the room in view.',
    ),
  ],
  images: [
    photo('radiation-shielding-doors', 215, 224, 'Portes de radioprotection battantes avec hublot plombé', 'Hinged radiation-shielding doors with lead-glass window'),
  ],
  keyFigures: [
    { value: LEAD, label: text('Âme blindée', 'Shielded core') },
    { value: text('Battante', 'Hinged'), label: text('Ou coulissante', 'Or sliding') },
    { value: text('Hublot', 'Window'), label: text('Verre au plomb', 'Lead glass') },
    { value: text('Sur mesure', 'Custom'), label: text('Dimensions', 'Dimensions') },
  ],
  highlights: [
    text('Âme en plomb dimensionnée selon la salle', 'Lead core sized to the room'),
    text('Versions battantes ou coulissantes, simples ou doubles', 'Hinged or sliding, single or double leaf'),
    text('Hublot en verre au plomb et signalétique de radioprotection', 'Lead-glass window and radiation warning signage'),
  ],
  applications: [
    text('Salles de radiologie et de scanner', 'X-ray and CT rooms'),
    text('Médecine nucléaire et radiothérapie', 'Nuclear medicine and radiotherapy'),
    text('Laboratoires et bunkers industriels', 'Laboratories and industrial bunkers'),
  ],
  industries: INDUSTRIES,
  specs: {
    models: [],
    rows: [
      spec('Équivalent plomb', 'Lead equivalent', PER_STUDY),
      spec('Ouverture', 'Opening', text('Battante ou coulissante, simple ou double', 'Hinged or sliding, single or double')),
      spec('Hublot', 'Window', text('Verre au plomb, en option', 'Lead glass, optional')),
      spec('Finition', 'Finish', text('Inox ou peinture, coloris au choix', 'Stainless steel or painted, colour of your choice')),
    ],
  },
  options: [
    text('Motorisation des portes coulissantes', 'Motorised sliding doors'),
    text('Voyant « rayonnement en cours » et verrouillage', '“Beam on” warning light and interlock'),
  ],
};

export const MOBILE_SHIELDS: ProductDetails = {
  tagline: text(
    'Un écran de protection que l’on déplace là où se trouve la source.',
    'A protective screen you move to where the source is.',
  ),
  overview: [
    text(
      "L'écran mobile de radioprotection se place entre la source et le personnel, au lit du patient, en salle d'examen ou au laboratoire. Ses panneaux articulés doublés de plomb s'ouvrent pour couvrir une large zone, et le hublot en verre au plomb garde la source en vue.",
      'The mobile radiation shield is placed between the source and staff, at the bedside, in the examination room or in the laboratory. Its hinged lead-lined panels open out to cover a wide area, and the lead-glass window keeps the source in view.',
    ),
  ],
  images: [
    photo('mobile-radiation-shield', 222, 224, 'Écran mobile de radioprotection à panneaux articulés', 'Mobile radiation shield with hinged panels'),
  ],
  keyFigures: [
    { value: LEAD, label: text('Panneaux blindés', 'Shielded panels') },
    { value: text('3 pans', '3 panels'), label: text('Articulés', 'Hinged') },
    { value: text('Hublot', 'Window'), label: text('Verre au plomb', 'Lead glass') },
    { value: text('Mobile', 'Mobile'), label: text('Roulettes à frein', 'Braked castors') },
  ],
  highlights: [
    text('Panneaux articulés doublés de plomb', 'Hinged lead-lined panels'),
    text('Hublot en verre au plomb', 'Lead-glass viewing window'),
    text('Déplacement facile sur roulettes à frein', 'Moves easily on braked castors'),
  ],
  applications: [
    text('Protection du personnel au lit du patient', 'Staff protection at the bedside'),
    text("Salles d'examen et blocs opératoires", 'Examination rooms and operating theatres'),
    text('Zones de manipulation temporaires', 'Temporary handling areas'),
  ],
  industries: INDUSTRIES,
  specs: {
    models: [],
    rows: [
      spec('Équivalent plomb', 'Lead equivalent', PER_STUDY),
      spec('Configuration', 'Configuration', text('Panneau central et deux pans articulés', 'Centre panel with two hinged wings')),
      spec('Hublot', 'Window', text('Verre au plomb', 'Lead glass')),
      spec('Mobilité', 'Mobility', text('Roulettes à frein', 'Braked castors')),
    ],
  },
};
