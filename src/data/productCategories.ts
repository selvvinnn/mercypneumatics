export type SchematicKey = 'cylinder' | 'valve' | 'press' | 'pump' | 'panel';

export type ProductCategory = {
  id: string;
  name: string;
  navLabel: string;
  code: string;
  badge: string;
  badgeTone?: 'default' | 'signal';
  description: string;
  image: string | null;
  schematic: SchematicKey | null;
};

/**
 * Product catalogue categories. `image` points at photography imported into
 * `public/assets`; where no suitable photograph exists yet, `image` is null
 * and the blueprint `schematic` artwork is rendered instead.
 */
export const productCategories: ProductCategory[] = [
  {
    id: 'cylinders',
    name: 'Pneumatic Cylinders',
    navLabel: 'Pneumatic Cylinders',
    code: 'CATALOG // 01',
    badge: 'DOUBLE ACTING',
    description:
      'Double-acting tie-rod cylinders, compact short-stroke actuators and guided twin-rod units for linear motion duty.',
    image: '/assets/products/cylinder-iso-15552.jpg',
    schematic: 'cylinder',
  },
  {
    id: 'valves',
    name: 'Pneumatic Valves',
    navLabel: 'Pneumatic Valves',
    code: 'CATALOG // 02',
    badge: 'PILOT READY',
    description:
      'Directional control solenoid valves, pilot-operated units, manual override variants and sub-base manifolds.',
    image: '/assets/gallery/valve-03.jpg',
    schematic: 'valve',
  },
  {
    id: 'presses',
    name: 'Hydro-Pneumatic Presses',
    navLabel: 'Hydro-Pneumatic Presses',
    code: 'CATALOG // 03',
    badge: 'TONNAGE FORCE',
    description:
      'Benchtop and C-frame hydro-pneumatic presses for forming, pressing, clamping and assembly operations.',
    image: '/assets/products/press-c-frame.jpg',
    schematic: 'press',
  },
  {
    id: 'pumps',
    name: 'Hydro-Pneumatic Pumps',
    navLabel: 'Hydro-Pneumatic Pumps',
    code: 'CATALOG // 04',
    badge: 'PRESSURE MULTIPLY',
    description:
      'Air-driven liquid intensification pumps for hydrostatic testing, tensioning and high-pressure fluid injection.',
    image: '/assets/products/hydro-pneumatic-pump.jpg',
    schematic: 'pump',
  },
  {
    id: 'custom',
    name: 'Custom Pneumatic Solutions',
    navLabel: 'Custom Solutions',
    code: 'CATALOG // 05',
    badge: 'MADE TO SPEC',
    badgeTone: 'signal',
    description:
      'Non-standard strokes, special seal materials, custom manifolds, control panels and integrated build-to-print assemblies.',
    image: '/assets/products/oem-control-panel.jpg',
    schematic: 'panel',
  },
];

export const getCategory = (id: string): ProductCategory | undefined =>
  productCategories.find((category) => category.id === id);
