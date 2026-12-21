import { Domain } from '@core/models/catalog.model';
import { product, text } from '../catalog.builders';
import {
  L_BLOCK,
  MOBILE_SHIELDS,
  SHIELDED_SAFETY_STORAGE,
  SHIELDED_WASTE_CONTAINERS,
  SHIELDING_DOORS,
} from './shielding.sheets';

const NUCLEAR = {
  handling: text('Manipulation', 'Handling'),
  storage: text('Stockage & déchets', 'Storage & Waste'),
  protection: text('Radioprotection', 'Radiation Protection'),
};

export const NUCLEAR_DOMAINS: readonly Domain[] = [
  {
    slug: 'nuclear-shielding',
    divisionId: 'nuclear',
    code: 'NU-01',
    icon: 'shield',
    name: text('Équipements nucléaires & blindage', 'Nuclear Equipment & Shielding'),
    headline: 'Nuclear Equipment & Radiation Shielding',
    summary: text(
      'Postes blindés, stockage, déchets, portes et écrans de radioprotection.',
      'Shielded workstations, storage, waste, doors and radiation screens.',
    ),
    description: text(
      'Équipements blindés au plomb pour manipuler, stocker et éliminer les sources radioactives et protéger le personnel : en médecine nucléaire, en radiopharmacie, en laboratoire de recherche et dans l’industrie nucléaire.',
      'Lead-shielded equipment to handle, store and dispose of radioactive sources and to protect staff — in nuclear medicine, radiopharmacy, research laboratories and the nuclear industry.',
    ),
    applications: [
      text('Préparation et manipulation des radionucléides', 'Radionuclide preparation and handling'),
      text('Stockage et transport des sources', 'Source storage and transport'),
      text('Gestion des déchets radioactifs', 'Radioactive waste management'),
      text('Radioprotection des salles et du personnel', 'Radiation protection of rooms and staff'),
    ],
    products: [
      product('L-Block Shielded Workstation', 'Écran de protection L-Block', NUCLEAR.handling, L_BLOCK),
      product('Shielded Safety Storage', 'Conteneurs de stockage blindés', NUCLEAR.storage, SHIELDED_SAFETY_STORAGE),
      product('Shielded Waste Containers', 'Poubelles blindées', NUCLEAR.storage, SHIELDED_WASTE_CONTAINERS),
      product('Radiation Shielding Doors', 'Portes de radioprotection', NUCLEAR.protection, SHIELDING_DOORS),
      product('Mobile Radiation Shields', 'Écrans mobiles de radioprotection', NUCLEAR.protection, MOBILE_SHIELDS),
    ],
  },
];
