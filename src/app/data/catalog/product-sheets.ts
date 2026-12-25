import { ProductDetails, ProductImage } from '@core/models/catalog.model';
import { same, text } from './catalog.builders';

/**
 * Rich product sheets, kept apart from the domain files so those stay a readable index.
 * Specification values are the manufacturers' published figures; wording is THERANOX's own.
 */

const image = (file: string, width: number, height: number, fr: string, en: string): ProductImage => ({
  src: `assets/products/${file}.webp`,
  width,
  height,
  alt: text(fr, en),
});

export const CLIMATIC_CHAMBER: ProductDetails = {
  tagline: text(
    'Simulez températures extrêmes et humidité avec une précision reproductible, de 64 à 1 000 litres.',
    'Simulate extreme temperature and humidity with repeatable precision, from 64 to 1,000 litres.',
  ),
  overview: [
    text(
      "Nos enceintes climatiques reproduisent en laboratoire les conditions de température et d'humidité que vos produits rencontreront tout au long de leur vie : stockage, transport et utilisation. Chaque essai est programmable, surveillé en continu et parfaitement reproductible.",
      'Our climatic chambers reproduce, in the lab, the temperature and humidity conditions your products will face throughout their life: storage, transport and use. Every test is programmable, continuously monitored and fully repeatable.',
    ),
    text(
      "La régulation PID, la circulation d'air par gaines intégrées et un groupe frigorifique en cascade équipé de compresseurs européens garantissent une excellente homogénéité, même lors des rampes rapides. Une sécurité de surchauffe indépendante protège vos échantillons comme vos opérateurs.",
      'PID control, ducted air circulation and a cascade refrigeration unit built around European compressors deliver excellent uniformity, even during fast ramps. An independent over-temperature limit protects both your samples and your operators.',
    ),
  ],
  images: [
    image('climatic-chamber-1', 1200, 686, 'Enceinte climatique installée dans un laboratoire', 'Climatic chamber installed in a laboratory'),
  ],
  keyFigures: [
    { value: '-70 → +180 °C', label: text('Plage de température', 'Temperature range') },
    { value: '10 → 98 % HR', label: text("Plage d'humidité", 'Humidity range') },
    { value: text('±0,5 °C', '±0.5 °C'), label: text('Homogénéité dès', 'Uniformity from') },
    { value: '64 → 1000 L', label: text('Volumes utiles', 'Test volumes') },
  ],
  highlights: [
    text('Groupe frigorifique en cascade, compresseurs Tecumseh ou Bitzer, fluides écologiques', 'Cascade refrigeration with Tecumseh or Bitzer compressors and eco-friendly refrigerants'),
    text('Régulation PID température + humidité, programmes multi-segments', 'PID temperature and humidity control with multi-segment programs'),
    text("Ventilation à volets réglables pour une homogénéité dans tout l'espace utile", 'Adjustable louvred air supply for uniform conditions across the workspace'),
    text('Cuve intérieure inox facile à nettoyer, carrosserie acier traité', 'Easy-clean stainless steel interior, treated steel housing'),
    text('Alarme de surchauffe indépendante et circuit d’humidification isolé de l’électronique', 'Independent over-temperature alarm; humidifier circuit isolated from the electronics'),
  ],
  applications: [
    text('Essais de fiabilité et de vieillissement accéléré', 'Reliability and accelerated ageing tests'),
    text('Qualification de composants et cartes électroniques', 'Qualification of electronic components and boards'),
    text('Études de stabilité de produits pharmaceutiques', 'Pharmaceutical stability studies'),
    text('Essais normatifs chaleur humide, froid et chaleur sèche', 'Standards-based damp heat, cold and dry heat tests'),
  ],
  industries: [
    text('Aéronautique & défense', 'Aerospace & defence'),
    text('Automobile', 'Automotive'),
    text('Électronique', 'Electronics'),
    text('Pharmaceutique', 'Pharmaceutical'),
  ],
  specs: {
    models: ['TH-064', 'TH-080', 'TH-150', 'TH-225', 'TH-408', 'TH-800', 'TH-1000'],
    rows: [
      { label: text('Volume utile', 'Test volume'), values: ['64 L', '80 L', '150 L', '225 L', '408 L', '800 L', '1000 L'] },
      { label: text('Température', 'Temperature'), values: ['-60 / +150 °C', '-70 / +150 °C', '-70 / +150 °C', '-70 / +150 °C', '-70 / +180 °C', '-70 / +150 °C', '-70 / +150 °C'] },
      { label: text('Humidité', 'Humidity'), values: ['20–95 %', '20–95 %', '20–98 %', '10–98 %', '20–95 %', '10–98 %', '20–98 %'] },
      { label: text('Homogénéité', 'Uniformity'), values: ['±0,5–0,7 °C', '±0,5–0,8 °C', '±0,5–1,0 °C', '±0,5–1,0 °C', '±0,5–1,5 °C', '±1,0–2,0 °C', '±1,0–2,0 °C'] },
      { label: text('Montée en température', 'Heating rate'), values: ['2–3 °C/min', '2–5 °C/min', '2–5 °C/min', '3–5 °C/min', '3–5 °C/min', '3–5 °C/min', '3–5 °C/min'] },
      { label: text('Descente en température', 'Cooling rate'), values: ['1–2 °C/min', '1–2 °C/min', '1–2 °C/min', '1,5–2 °C/min', '1,5–2 °C/min', '2–3 °C/min', '2–3 °C/min'] },
      { label: text('Niveau sonore', 'Noise level'), values: ['50 dB', '50 dB', '55 dB', '55 dB', '60 dB', '60 dB', '60 dB'] },
      { label: text('Poids brut', 'Gross weight'), values: ['225 kg', '280 kg', '350 kg', '425 kg', '485 kg', '650 kg', '770 kg'] },
    ],
    note: text(
      'Versions +200 °C, volumes et alimentations électriques spécifiques disponibles sur demande.',
      '+200 °C versions, custom volumes and power supplies available on request.',
    ),
  },
  options: [
    text('Passages de câbles et hublot éclairé', 'Cable ports and lit viewing window'),
    text('Enregistrement des données et pilotage à distance', 'Data logging and remote control'),
    text('Installation, mise en service et étalonnage sur site', 'On-site installation, commissioning and calibration'),
  ],
};

export const THERMAL_STREAM: ProductDetails = {
  tagline: text(
    "Un flux d'air thermorégulé directement sur votre composant : cyclage chaud/froid rapide, sans enceinte.",
    'Temperature-controlled air straight onto your device: fast hot/cold cycling, no chamber required.',
  ),
  overview: [
    text(
      "Le conditionneur de température de type Thermal Stream souffle un jet d'air chaud ou froid, précisément régulé, directement sur le composant testé (IC, module optique, carte). Il s'intègre à votre banc de test, votre station sous pointes ou votre testeur automatique sans déplacer le dispositif.",
      'The Thermal Stream temperature conditioner blows a precisely regulated jet of hot or cold air straight onto the device under test (IC, optical module, board). It integrates with your test bench, probe station or ATE without moving the device.',
    ),
    text(
      'Idéal pour la caractérisation en température, le cyclage thermique et le tri de composants, il remplace avantageusement une enceinte pour les essais localisés, avec des transitions bien plus rapides et une consommation réduite.',
      'Ideal for temperature characterisation, thermal cycling and device screening, it is a strong alternative to a chamber for localised tests, with much faster transitions and lower running costs.',
    ),
  ],
  images: [
    image('thermal-stream-1', 1200, 900, 'Conditionneurs de température Thermal Stream', 'Thermal Stream temperature conditioners'),
    image('thermal-stream-2', 1200, 900, 'Gamme de systèmes de forçage thermique', 'Range of temperature forcing systems'),
  ],
  keyFigures: [
    { value: '< 3 min', label: text('-40 °C → ambiante', '-40 °C → ambient') },
    { value: text('±2,0 °C', '±2.0 °C'), label: text('Homogénéité autour de la consigne', 'Uniformity around setpoint') },
    { value: '0', label: text('Enceinte nécessaire', 'Chamber required') },
    { value: 'ATS-535 · ATS-710', label: text('Modèles', 'Models') },
  ],
  highlights: [
    text('Jet d’air dirigé : seul le composant est mis en température', 'Directed air jet: only the device is brought to temperature'),
    text('Bras articulé et tête de soufflage compatibles bancs, sockets et stations sous pointes', 'Articulated arm and nozzle head compatible with benches, sockets and probe stations'),
    text('Écran tactile, programmes de cyclage et pilotage à distance', 'Touch screen, cycling programs and remote control'),
    text('Air sec pour éviter givre et condensation à froid', 'Dry air to prevent frost and condensation when cold'),
    text('Alternative économique aux systèmes importés équivalents', 'Cost-effective alternative to equivalent imported systems'),
  ],
  applications: [
    text('Caractérisation en température de circuits intégrés', 'Temperature characterisation of integrated circuits'),
    text('Cyclage thermique de cartes et soudures (PCB)', 'Thermal cycling of boards and solder joints (PCB)'),
    text('Test de modules et composants optiques / fibre', 'Testing of optical and fibre-optic modules'),
    text('Tri et qualification de composants en production', 'Device screening and qualification in production'),
  ],
  industries: [
    text('Semi-conducteurs', 'Semiconductors'),
    text('Télécoms optiques', 'Optical telecom'),
    text('Électronique automobile', 'Automotive electronics'),
    text('Laboratoires de fiabilité', 'Reliability labs'),
  ],
  specs: {
    models: [],
    rows: [
      { label: text('Ambiante → +125 °C', 'Ambient → +125 °C'), values: ['< 10 min'] },
      { label: text('+125 °C → ambiante', '+125 °C → ambient'), values: ['< 10 min'] },
      { label: text('Ambiante → -40 °C', 'Ambient → -40 °C'), values: ['< 11 min'] },
      { label: text('-40 °C → ambiante', '-40 °C → ambient'), values: ['< 3 min'] },
      { label: text('Homogénéité', 'Uniformity'), values: [text('±2,0 °C autour de la consigne', '±2.0 °C around setpoint')] },
    ],
    note: text(
      'Temps de transition mesurés en configuration de référence ; ils dépendent de la masse thermique du dispositif testé.',
      'Transition times measured in a reference configuration; they depend on the thermal mass of the device under test.',
    ),
  },
  options: [
    text('Têtes et capots adaptés à vos sockets', 'Nozzles and caps matched to your sockets'),
    text('Thermocouple de régulation sur le composant', 'Device-mounted control thermocouple'),
    text('Interface GPIB / Ethernet pour testeurs automatiques', 'GPIB / Ethernet interface for automatic testers'),
  ],
};

export const UV_TEST_CHAMBER: ProductDetails = {
  tagline: text(
    "Des années d'exposition extérieure en quelques semaines : UV, condensation et pulvérisation d'eau.",
    'Years of outdoor exposure in a few weeks: UV light, condensation and water spray.',
  ),
  overview: [
    text(
      "L'enceinte de vieillissement UV reproduit les effets destructeurs du soleil, de la rosée et de la pluie grâce à des lampes fluorescentes UV et à des cycles de condensation. Les UV ne représentent qu'environ 5 % de la lumière solaire mais causent l'essentiel de la dégradation des polymères : les cibler permet des résultats rapides et pertinents.",
      'The UV ageing chamber reproduces the damaging effects of sunlight, dew and rain using fluorescent UV lamps and condensation cycles. UV is only about 5% of sunlight yet causes most polymer degradation, so targeting it delivers fast, meaningful results.',
    ),
    text(
      "Lampes UVA-340 pour la meilleure corrélation avec la lumière naturelle, ou UVB-313 pour des essais encore plus accélérés. Carrosserie entièrement inox, porte-échantillons pour environ 40 éprouvettes et export des données par USB.",
      'UVA-340 lamps for the closest match to natural sunlight, or UVB-313 for even faster testing. All-stainless housing, racks for about 40 specimens and USB data export.',
    ),
  ],
  images: [
    image('uv-chamber-1', 1200, 900, 'Enceinte de vieillissement UV en inox', 'Stainless steel UV ageing chamber'),
    image('uv-chamber-2', 1200, 900, 'Enceinte UV dans l’atelier', 'UV chamber on the shop floor'),
    image('uv-chamber-3', 1200, 900, 'Porte-échantillons intérieurs ouverts', 'Open internal sample racks'),
  ],
  keyFigures: [
    { value: '290–400 nm', label: text('Longueur d’onde UV', 'UV wavelength') },
    { value: '≈ 40', label: text('Éprouvettes 150 × 75 mm', 'Specimens 150 × 75 mm') },
    { value: '≥ 95 % HR', label: text('Phase de condensation', 'Condensation phase') },
    { value: '0–999 h', label: text('Durée d’essai programmable', 'Programmable test time') },
  ],
  highlights: [
    text('Cycles alternés lumière UV / condensation / pulvérisation', 'Alternating UV light, condensation and spray cycles'),
    text('Lampes UVA-340, UVB-313 ou UVA-351 selon votre norme', 'UVA-340, UVB-313 or UVA-351 lamps to suit your standard'),
    text('Régulation de la température panneau noir 40–65 °C', 'Black panel temperature control, 40–65 °C'),
    text('Alimentation en eau automatique et humidificateur inox', 'Automatic water supply and stainless steel humidifier'),
    text('Protections fuite, court-circuit, surchauffe et manque d’eau', 'Protection against leakage, short circuit, over-temperature and low water'),
  ],
  applications: [
    text('Tenue à la lumière des peintures, vernis et revêtements', 'Light fastness of paints, varnishes and coatings'),
    text('Vieillissement des plastiques, caoutchoucs et composites', 'Ageing of plastics, rubbers and composites'),
    text('Décoloration et résistance des textiles et cuirs', 'Colour fading and strength of textiles and leather'),
    text('Validation de pièces extérieures (automobile, bâtiment)', 'Validation of outdoor parts (automotive, construction)'),
  ],
  industries: [
    text('Peintures & revêtements', 'Paints & coatings'),
    text('Plasturgie', 'Plastics'),
    text('Textile', 'Textiles'),
    text('Automobile', 'Automotive'),
  ],
  specs: {
    models: ['WE-UV600-C', 'WE-UV800-C'],
    rows: [
      { label: text('Dimensions (P × L × H)', 'Dimensions (D × W × H)'), values: ['500 × 1300 × 1450 mm', '700 × 1300 × 1650 mm'] },
      { label: text('Température', 'Temperature'), values: [text('Ambiante +10 → 70 °C', 'Ambient +10 → 70 °C'), text('Ambiante +10 → 70 °C', 'Ambient +10 → 70 °C')] },
      { label: text('Humidité', 'Humidity'), values: ['≥ 95 % HR', '≥ 95 % HR'] },
      { label: text('Homogénéité / fluctuation', 'Uniformity / fluctuation'), values: ['±1 °C / ±0,5 °C', '±1 °C / ±0,5 °C'] },
      { label: text('Longueur d’onde', 'Wavelength'), values: ['290–400 nm (UV-A)', '290–400 nm (UV-A)'] },
      { label: text('Puissance par lampe', 'Lamp power'), values: ['40 W', '40 W'] },
      { label: text('Distance lampe / échantillon', 'Lamp-to-sample distance'), values: ['50 mm', '50 mm'] },
      { label: text('Température panneau noir', 'Black panel temperature'), values: ['40–65 °C', '40–65 °C'] },
      { label: text('Régulation', 'Controller'), values: [text('Écran tactile Delta', 'Delta touch screen'), same('Mitsubishi PLC')] },
    ],
    note: text(
      'Alimentation monophasée 230 V ou triphasée 380 V, 50 Hz. Version UVC 254 nm disponible pour les essais de stérilisation.',
      'Single-phase 230 V or three-phase 380 V, 50 Hz. A UVC 254 nm version is available for sterilisation testing.',
    ),
  },
  options: [
    text('Fonction pulvérisation d’eau', 'Water spray function'),
    text('Mesure et régulation de l’éclairement (W/m²)', 'Irradiance measurement and control (W/m²)'),
    text('Configuration sur mesure selon votre protocole', 'Custom build to your test protocol'),
  ],
};

export const CLEAN_BOOTH: ProductDetails = {
  tagline: text(
    "Une zone propre là où vous en avez besoin, sans construire de salle blanche : modulaire, rapide à installer, sur mesure.",
    'A clean zone exactly where you need it, without building a clean room: modular, quick to install, made to measure.',
  ),
  overview: [
    text(
      'La cabine à environnement contrôlé (clean booth) crée une zone propre sous flux laminaire filtré, délimitée par des rideaux souples en vinyle antistatique. C’est la solution la plus économique pour protéger un poste, une machine ou une étape de procédé sensible à la contamination particulaire.',
      'The clean booth creates a clean zone under filtered laminar flow, enclosed by soft anti-static vinyl strip curtains. It is the most cost-effective way to protect a workstation, machine or process step that is sensitive to particle contamination.',
    ),
    text(
      "Sa structure modulaire se monte en un temps record, limite l'arrêt de production et peut évoluer avec vos besoins. Tailles, classe de propreté et équipements sont configurés selon votre cahier des charges.",
      'Its modular frame installs in record time, keeps downtime to a minimum and can grow with your needs. Size, cleanliness class and equipment are configured to your specification.',
    ),
  ],
  images: [
    image('clean-booth-1', 800, 800, 'Cabine propre à rideaux souples', 'Soft wall clean booth'),
    image('clean-booth-2', 670, 380, 'Versions suspendue et sur pieds', 'Suspended and leg-mounted versions'),
    image('clean-booth-3', 670, 276, 'Test d’intégrité des filtres par PAO', 'PAO filter integrity testing'),
  ],
  keyFigures: [
    { value: text('Sur mesure', 'Made to measure'), label: text('Dimensions et classe ISO', 'Size and ISO class') },
    { value: '2', label: text('Versions : suspendue ou sur pieds', 'Versions: suspended or on legs') },
    { value: 'PAO', label: text('Intégrité des filtres testée', 'Filter integrity tested') },
    { value: text('Modulaire', 'Modular'), label: text('Installation rapide', 'Fast installation') },
  ],
  highlights: [
    text('Flux laminaire filtré par unités de filtration haute efficacité', 'Laminar flow filtered by high-efficiency filter units'),
    text('Rideaux à lanières en vinyle antistatique, accès facile au poste', 'Anti-static vinyl strip curtains for easy access to the workspace'),
    text('Structure modulaire : montage rapide, extension ou déplacement possibles', 'Modular frame: fast assembly, easy to extend or relocate'),
    text('Version suspendue au plafond ou autoportante sur pieds', 'Ceiling-suspended or free-standing leg-mounted version'),
    text('Manomètres de contrôle et éclairage intégrés', 'Built-in pressure gauges and lighting'),
  ],
  applications: [
    text('Pesée, dosage et échantillonnage pharmaceutique', 'Pharmaceutical weighing, dispensing and sampling'),
    text('Postes d’assemblage microélectronique et optique', 'Microelectronics and optics assembly stations'),
    text('Protection locale de machines en zone non classée', 'Local protection of machines in unclassified areas'),
    text('Déchargement et conditionnement en zone propre', 'Off-loading and packaging in a clean zone'),
  ],
  industries: [
    text('Pharmaceutique', 'Pharmaceutical'),
    text('Chimie & biochimie', 'Chemistry & biochemistry'),
    text('Microélectronique', 'Microelectronics'),
    text('Optique & photonique', 'Optics & photonics'),
  ],
  specs: {
    models: [],
    rows: [
      { label: text('Type', 'Type'), values: [text('Cabine à parois souples (soft wall)', 'Soft wall clean booth')] },
      { label: text('Parois', 'Walls'), values: [text('Lanières vinyle antistatique amovibles', 'Removable anti-static vinyl strips')] },
      { label: text('Montage', 'Mounting'), values: [text('Suspendu ou sur pieds', 'Suspended or on legs')] },
      { label: text('Dimensions', 'Dimensions'), values: [text('Standard ou sur mesure', 'Standard or made to measure')] },
      { label: text('Classe de propreté', 'Cleanliness class'), values: [text('Selon cahier des charges', 'To specification')] },
      { label: text('Contrôle qualité', 'Quality control'), values: [text('Test PAO d’intégrité des filtres', 'PAO filter integrity test')] },
    ],
    note: text(
      'Chaque cabine est dimensionnée sur mesure : envoyez-nous votre surface, votre classe cible et votre activité.',
      'Every booth is sized to order: send us your footprint, target class and activity.',
    ),
  },
  options: [
    text('Parois rigides ou semi-rigides', 'Rigid or semi-rigid walls'),
    text('Pré-filtres et compteurs de particules', 'Pre-filters and particle counters'),
    text('Qualification et validation sur site', 'On-site qualification and validation'),
  ],
};
