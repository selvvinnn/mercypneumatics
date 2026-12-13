import type { SchematicKey } from './productCategories';

export type SpecRow = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  categoryId: string;
  image: string | null;
  /** Additional product photographs shown in the quick view. */
  gallery?: string[];
  video?: string;
  videoPoster?: string;
  schematic: SchematicKey | null;
  shortDescription: string;
  description: string;
  highlights: SpecRow[];
  specs: SpecRow[];
  features: string[];
  applications: string[];
  badge?: string;
  badgeTone?: 'blue' | 'signal';
};

const ON_REQUEST = 'Specification available on enquiry';

/**
 * Product catalogue data.
 *
 * Only structural / definitional attributes are recorded here. Numeric
 * engineering data (bore, stroke, pressure, flow, force, materials) is never
 * guessed â€” it is returned as "Specification available on enquiry" until a
 * verified datasheet is supplied. Add products by appending to this array.
 *
 * SKU codes are placeholder catalogue identifiers, not issued part numbers.
 */
export const products: Product[] = [
  {
    id: 'cylinder-tie-rod',
    sku: 'AP-CYL-1001',
    name: 'Double-Acting Tie-Rod Cylinder',
    categoryId: 'cylinders',
    image: '/assets/products/cylinder-iso-15552.jpg',
    schematic: 'cylinder',
    shortDescription:
      'Standard profile-tube cylinder with adjustable pneumatic cushioning and magnetic piston option.',
    description:
      'A general-purpose double-acting tie-rod cylinder for linear actuation on machinery and automation lines. Configurations, mounting styles and seal materials are selected to suit the application duty cycle.',
    highlights: [
      { label: 'Actuation', value: 'Double acting' },
      { label: 'Cushioning', value: 'Adjustable, both ends' },
      { label: 'Sensor option', value: 'Magnetic piston' },
    ],
    specs: [
      { label: 'Product type', value: 'Tie-rod profile cylinder' },
      { label: 'Bore range', value: ON_REQUEST },
      { label: 'Stroke range', value: ON_REQUEST },
      { label: 'Operating pressure', value: ON_REQUEST },
      { label: 'Port size', value: ON_REQUEST },
      { label: 'Mounting style', value: 'Flange, foot, clevis, trunnion options' },
    ],
    features: [
      'Adjustable pneumatic end cushioning at both ends',
      'Magnetic piston option for position sensing',
      'Wide choice of mounting accessories',
      'Repair and seal-kit support for installed units',
    ],
    applications: ['Assembly and clamping', 'Material handling', 'Packaging machinery', 'General machine building'],
    badge: 'POPULAR',
    badgeTone: 'blue',
  },
  {
    id: 'cylinder-compact',
    sku: 'AP-CYL-1002',
    name: 'Pneumatic Cylinder',
    categoryId: 'cylinders',
    image: '/assets/products/cylinder-compact.jpg',
    schematic: 'cylinder',
    shortDescription:
      'Space-saving short-stroke cylinder body for tight installations, jigs, stops and end-effectors.',
    description:
      'A compact-profile cylinder designed where installation length is limited. Suitable for clamping, indexing, conveyor stops and robotic end-effector duties.',
    highlights: [
      { label: 'Actuation', value: 'Double acting' },
      { label: 'Profile', value: 'Short stroke, space saving' },
      { label: 'Sensor option', value: 'Slot for proximity sensor' },
    ],
    specs: [
      { label: 'Product type', value: 'Compact profile cylinder' },
      { label: 'Bore range', value: ON_REQUEST },
      { label: 'Stroke range', value: ON_REQUEST },
      { label: 'Operating pressure', value: ON_REQUEST },
      { label: 'Port size', value: ON_REQUEST },
      { label: 'Body material', value: 'Anodised aluminium body options' },
    ],
    features: [
      'Reduced overall length for confined installations',
      'Sensor mounting slots for position feedback',
      'Double-acting operation with cushioning options',
      'Built to order stroke lengths',
    ],
    applications: ['Conveyor stops', 'Clamping jigs', 'Robotic end-effectors', 'Indexing units'],
  },
  {
    id: 'cylinder-guided',
    sku: 'AP-CYL-1003',
    name: 'Guided Twin-Rod Cylinder',
    categoryId: 'cylinders',
    image: '/assets/products/cylinder-guided.jpg',
    schematic: 'cylinder',
    shortDescription:
      'Guided linear actuator with anti-rotation guidance for lifting, pushing and transfer tasks.',
    description:
      'A guided linear unit combining actuation and guidance in one body, resisting torque and side load during transfer, lifting and press-fit operations.',
    highlights: [
      { label: 'Guidance', value: 'Twin-rod anti-rotation' },
      { label: 'Actuation', value: 'Double acting' },
      { label: 'Duty', value: 'Transfer and positioning' },
    ],
    specs: [
      { label: 'Product type', value: 'Guided rod cylinder / slide unit' },
      { label: 'Bore range', value: ON_REQUEST },
      { label: 'Maximum stroke', value: ON_REQUEST },
      { label: 'Load guidance', value: ON_REQUEST },
      { label: 'Mounting style', value: ON_REQUEST },
    ],
    features: [
      'Integrated guidance removes the need for external tooling guides',
      'Suitable for side-load and torque demanding tasks',
      'Cushioned end-of-stroke travel',
      'Custom stroke and mounting available on request',
    ],
    applications: ['Pick and place', 'Lifting units', 'Press-fit assembly', 'Transfer stations'],
  },
  {
    id: 'cylinder-pet-blow',
    sku: 'AP-CYL-1004',
    name: 'PET Blowing Machine Cylinder',
    categoryId: 'cylinders',
    image: '/assets/gallery/misc-02.jpg',
    gallery: ['/assets/gallery/misc-04.jpg'],
    schematic: 'cylinder',
    shortDescription:
      'Heavy-duty double-acting cylinder built for the clamp and stretch stages of PET blow-moulding machines.',
    description:
      'A double-acting pneumatic cylinder configured for PET bottle blowing machines, where clamp and stretch movements repeat continuously at high cycle rates. Bore, stroke, cushioning and seal options are selected to suit the machine builder’s clamp and stretch mechanism.',
    highlights: [
      { label: 'Actuation', value: 'Double acting' },
      { label: 'Duty', value: 'High-cycle blow-moulding' },
      { label: 'Function', value: 'Clamp and stretch' },
    ],
    specs: [
      { label: 'Product type', value: 'Double-acting cylinder for PET blow-moulding' },
      { label: 'Bore range', value: ON_REQUEST },
      { label: 'Stroke range', value: ON_REQUEST },
      { label: 'Operating pressure', value: ON_REQUEST },
      { label: 'Cushioning', value: ON_REQUEST },
      { label: 'Seal material', value: ON_REQUEST },
      { label: 'Mounting style', value: 'Flange, foot, clevis, trunnion options' },
    ],
    features: [
      'Designed for continuous high-cycle clamp and stretch motion',
      'Adjustable end cushioning to reduce impact at stroke ends',
      'Wear-resistant seals for sustained production duty',
      'Mounting and rod-end options to suit existing machine frames',
    ],
    applications: ['PET bottle blow-moulding', 'Clamp units', 'Stretch rod actuation', 'Beverage packaging lines'],
    badge: 'BUILD TO ORDER',
    badgeTone: 'signal',
  },
  {
    id: 'cylinder-sealing',
    sku: 'AP-CYL-1005',
    name: 'Sealing Cylinder',
    categoryId: 'cylinders',
    image: '/assets/gallery/misc-03.jpg',
    schematic: 'cylinder',
    shortDescription:
      'Compact double-acting cylinder for sealing, crimping and clamping jaws on packaging machinery.',
    description:
      'A double-acting pneumatic cylinder used to close sealing, crimping and clamping jaws on packaging and processing lines. Its short, repeatable stroke and controllable jaw pressure suit heat-sealing, bag-sealing and container-closing stations that run continuously. Bore, stroke, mounting and seal options are selected to match the sealing mechanism and product format.',
    highlights: [
      { label: 'Actuation', value: 'Double acting' },
      { label: 'Function', value: 'Sealing jaw clamp' },
      { label: 'Duty', value: 'High-cycle packaging' },
    ],
    specs: [
      { label: 'Product type', value: 'Double-acting sealing cylinder' },
      { label: 'Bore range', value: ON_REQUEST },
      { label: 'Stroke range', value: ON_REQUEST },
      { label: 'Operating pressure', value: ON_REQUEST },
      { label: 'Cushioning', value: ON_REQUEST },
      { label: 'Seal material', value: ON_REQUEST },
      { label: 'Mounting style', value: ON_REQUEST },
    ],
    features: [
      'Short, repeatable stroke for consistent jaw closure',
      'Controllable clamping force with a pressure regulator',
      'Wear-resistant seals for continuous sealing cycles',
      'Mounting and rod-end options to suit existing sealing heads',
    ],
    applications: [
      'Bag and pouch sealing',
      'Form-fill-seal machines',
      'Container closing',
      'Crimping and clamping stations',
    ],
  },
  {
    id: 'valve-solenoid-52',
    sku: 'AP-VLV-2001',
    name: 'Half inch VRA',
    categoryId: 'valves',
    image: '/assets/gallery/valve-03.jpg',
    schematic: 'valve',
    shortDescription:
      'Pilot-operated directional control valve with manual override and LED status indication.',
    description:
      'A directional control valve for switching double-acting actuators. Available in single or double solenoid versions with manual override for commissioning.',
    highlights: [
      { label: 'Function', value: '5/2 directional control' },
      { label: 'Actuation', value: 'Solenoid, pilot operated' },
      { label: 'Override', value: 'Manual, tool operated' },
    ],
    specs: [
      { label: 'Valve function', value: '5/2 way' },
      { label: 'Coil voltage', value: ON_REQUEST },
      { label: 'Flow capacity', value: ON_REQUEST },
      { label: 'Operating pressure', value: ON_REQUEST },
      { label: 'Port size', value: ON_REQUEST },
      { label: 'Connector', value: 'DIN connector with LED option' },
    ],
    features: [
      'Manual override for setup without electrical supply',
      'LED status indication on coil',
      'Single or double solenoid versions',
      'Sub-base and manifold mounting options',
    ],
    applications: ['Cylinder direction control', 'Machine tool auxiliaries', 'Packaging lines', 'Process automation'],
    badge: 'POPULAR',
    badgeTone: 'blue',
  },
  {
    id: 'press-c-frame',
    sku: 'AP-PRS-5001',
    name: 'Hydro-Pneumatic C-Frame Press',
    categoryId: 'presses',
    image: '/assets/products/press-c-frame.jpg',
    schematic: 'press',
    shortDescription:
      'C-frame hydro-pneumatic press combining fast air approach with a high-force power stroke.',
    description:
      'A floor-standing or benchtop C-frame press that uses shop compressed air to generate forming and assembly force, with a fast approach stroke and a controlled power stroke.',
    highlights: [
      { label: 'Frame', value: 'Rigid C-frame' },
      { label: 'Stroke', value: 'Approach + power stroke' },
      { label: 'Supply', value: 'Shop compressed air' },
    ],
    specs: [
      { label: 'Product type', value: 'Hydro-pneumatic press' },
      { label: 'Force rating', value: ON_REQUEST },
      { label: 'Total stroke', value: ON_REQUEST },
      { label: 'Power stroke', value: ON_REQUEST },
      { label: 'Air supply', value: ON_REQUEST },
      { label: 'Controls', value: 'Two-hand or pedal options' },
    ],
    features: [
      'Fast air approach with automatic changeover to power stroke',
      'C-frame layout keeps the work area accessible',
      'Force control without a hydraulic power pack',
      'Custom tooling and fixtures can be integrated',
    ],
    applications: ['Pressing and forming', 'Riveting', 'Bushings and bearings', 'Assembly clamping'],
    badge: 'BUILD TO ORDER',
    badgeTone: 'signal',
  },
  {
    id: 'press-compact-c-frame',
    sku: 'AP-PRS-5002',
    name: 'Compact C-Frame Press',
    categoryId: 'presses',
    image: '/assets/products/press-compact-c-frame.jpg',
    schematic: 'press',
    shortDescription:
      'Benchtop C-frame hydro-pneumatic press for light to medium pressing work in production cells.',
    description:
      'A compact C-frame machine for bench assembly, testing and light forming work where floor space and compressed air are the only site requirements.',
    highlights: [
      { label: 'Format', value: 'Benchtop' },
      { label: 'Frame', value: 'Compact C-frame' },
      { label: 'Supply', value: 'Compressed air only' },
    ],
    specs: [
      { label: 'Product type', value: 'Benchtop hydro-pneumatic press' },
      { label: 'Force rating', value: ON_REQUEST },
      { label: 'Stroke', value: ON_REQUEST },
      { label: 'Air supply', value: ON_REQUEST },
      { label: 'Guarding', value: 'Light curtain / guard options' },
    ],
    features: [
      'Small footprint for production cells and repair shops',
      'No hydraulic power pack or oil handling',
      'Adjustable stroke and dwell settings',
      'Fixture plate ready for custom tooling',
    ],
    applications: ['Bench assembly', 'Insertion work', 'Testing rigs', 'Maintenance shops'],
  },
  {
    id: 'pump-hydro-pneumatic',
    sku: 'AP-PMP-6001',
    name: 'Hydro-Pneumatic Press',
    categoryId: 'pumps',
    image: '/assets/products/hydro-pneumatic-pump.jpg',
    schematic: 'pump',
    shortDescription:
      'Air-driven liquid pump for high-pressure test, tensioning and injection duties.',
    description:
      'An air-driven intensifier that converts low-pressure compressed air into high-pressure liquid output, with no electrical drive required.',
    highlights: [
      { label: 'Drive', value: 'Compressed air' },
      { label: 'Duty', value: 'High-pressure liquid output' },
      { label: 'Electrical', value: 'Not required' },
    ],
    specs: [
      { label: 'Product type', value: 'Air-driven liquid intensifier' },
      { label: 'Pressure ratio', value: ON_REQUEST },
      { label: 'Outlet pressure', value: ON_REQUEST },
      { label: 'Flow capacity', value: ON_REQUEST },
      { label: 'Wetted materials', value: ON_REQUEST },
    ],
    features: [
      'Stall-and-hold behaviour at target pressure',
      'No electrical supply required at the pump',
      'Suitable for intermittent or continuous duty',
      'Custom manifolding and instrumentation available',
    ],
    applications: ['Hydrostatic testing', 'Bolt tensioning', 'Chemical injection', 'Pressure proofing'],
    badge: 'BUILD TO ORDER',
    badgeTone: 'signal',
  },
  {
    id: 'oem-control-panel',
    sku: 'AP-OEM-8001',
    name: 'PLC Control Panel Digital',
    categoryId: 'custom',
    image: '/assets/products/oem-control-panel.jpg',
    schematic: 'panel',
    shortDescription:
      'Built-to-order pneumatic and electro-pneumatic control panels for machine builders.',
    description:
      'A panel assembled to the customer schematic: valve islands, instrumentation, wiring and labelling integrated onto a single prepared board or enclosure.',
    highlights: [
      { label: 'Build', value: 'To customer schematic' },
      { label: 'Contents', value: 'Valves, wiring, instrumentation' },
      { label: 'Identification', value: 'Tagged and documented' },
    ],
    specs: [
      { label: 'Product type', value: 'Custom control panel assembly' },
      { label: 'Enclosure', value: ON_REQUEST },
      { label: 'Valve configuration', value: ON_REQUEST },
      { label: 'Electrical interface', value: ON_REQUEST },
      { label: 'Documentation', value: 'As-built circuit record' },
    ],
    features: [
      'Wired and piped to your machine schematic',
      'Reduces on-site assembly and debugging time',
      'As-built documentation supplied with the build',
      'Revision control for repeat machine builds',
    ],
    applications: ['OEM machine builds', 'Line retrofits', 'Plant skids', 'Test equipment'],
  },
  {
    id: 'drive-integration',
    sku: 'AP-OEM-8002',
    name: 'Sarika PLC Set',
    categoryId: 'custom',
    image: '/assets/products/drive-panel.jpg',
    schematic: 'panel',
    shortDescription:
      'Integration of pneumatic actuation with drives, sensors and machine control logic.',
    description:
      'Engineering support for combining pneumatic hardware with electrical drives, sensors and controllers so the complete axis behaves as one system.',
    highlights: [
      { label: 'Scope', value: 'Mechanical + electrical' },
      { label: 'Interface', value: 'Sensor and drive signals' },
      { label: 'Delivery', value: 'Documented assembly' },
    ],
    specs: [
      { label: 'Product type', value: 'Integration build / engineering service' },
      { label: 'Components', value: ON_REQUEST },
      { label: 'Control interface', value: ON_REQUEST },
      { label: 'Testing', value: 'Functional check before dispatch' },
    ],
    features: [
      'Single point of responsibility for the actuated axis',
      'Sensor, solenoid and drive signals coordinated',
      'Support during commissioning',
      'Spares list provided for installed equipment',
    ],
    applications: ['Retrofit projects', 'Special purpose machines', 'Assembly lines', 'Test rigs'],
  },
  {
    id: 'hp-regulator-rh4',
    sku: 'AP-VLV-2003',
    name: 'HP Regulator RH4',
    categoryId: 'valves',
    image: '/assets/products/hp_Regulator_Rh4.jpeg',
    schematic: 'valve',
    shortDescription:
      'High-pressure regulator for reducing a high inlet supply to a stable, adjustable downstream pressure.',
    description:
      'The RH4 is a high-pressure regulator intended to reduce and stabilise downstream pressure from a high-pressure compressed-air or compatible gas supply. The set pressure is adjustable at the regulator, making it suitable for test benches, pneumatic equipment and process lines that require a controlled working pressure. Media compatibility, inlet pressure and outlet range must be confirmed with our engineering team before selection.',
    highlights: [
      { label: 'Function', value: 'High-pressure regulation' },
      { label: 'Adjustment', value: 'Adjustable set pressure' },
      { label: 'Installation', value: 'Inline / panel options' },
    ],
    specs: [
      { label: 'Product type', value: 'High-pressure pressure regulator' },
      { label: 'Media', value: ON_REQUEST },
      { label: 'Inlet pressure', value: ON_REQUEST },
      { label: 'Outlet pressure range', value: ON_REQUEST },
      { label: 'Port size', value: ON_REQUEST },
      { label: 'Body material', value: ON_REQUEST },
      { label: 'Gauge port', value: 'Available on request' },
    ],
    features: [
      'Reduces a high inlet supply to a controlled working pressure',
      'Adjustable set point with stable downstream regulation',
      'Suited to test benches and pneumatic equipment',
      'Gauge and mounting options configured to the application',
    ],
    applications: ['High-pressure air systems', 'Test benches', 'Pneumatic equipment', 'Compatible gas lines'],
    badge: 'HIGH PRESSURE',
    badgeTone: 'signal',
  },
  {
    id: 'pet-blowing-machine-3-cavity',
    sku: 'AP-OEM-8003',
    name: '3 Cavity Automatic PET Blowing Machine',
    categoryId: 'custom',
    image: null,
    video: '/assets/video/3%20cavity%20automatic%20pet%20blowing%20maching.mp4',
    schematic: 'panel',
    shortDescription:
      'Automatic three-cavity PET blow moulding machine for bottle production from PET preforms.',
    description:
      'A three-cavity automatic PET blowing machine that forms bottles from heated PET preforms. The machine combines preform heating, mould closing, high-pressure blowing and part ejection in an automatic production cycle. Three-cavity tooling allows multiple bottles to be blown per cycle, making the machine suited to packaged water, beverage, edible-oil and household-product bottle production. Moulds, bottle volume and output are configured to the container specification.',
    highlights: [
      { label: 'Cavities', value: '3 cavity' },
      { label: 'Operation', value: 'Automatic cycle' },
      { label: 'Material', value: 'PET preforms' },
    ],
    specs: [
      { label: 'Product type', value: 'Automatic PET blow moulding machine' },
      { label: 'Cavities', value: '3' },
      { label: 'Suitable material', value: 'PET' },
      { label: 'Bottle volume range', value: ON_REQUEST },
      { label: 'Output capacity', value: ON_REQUEST },
      { label: 'Blowing pressure', value: ON_REQUEST },
      { label: 'Heating method', value: 'Infrared preform heating' },
      { label: 'Control', value: 'Automatic cycle control' },
    ],
    features: [
      'Three-cavity mould station for multi-bottle production per cycle',
      'Automatic preform heating, transfer and blowing sequence',
      'Adjustable heating zones for the preform temperature profile',
      'Interchangeable moulds for different bottle designs',
      'Integrated safety guarding and machine controls',
    ],
    applications: [
      'Packaged drinking water bottles',
      'Beverage bottles',
      'Edible-oil bottles',
      'Household product containers',
    ],
    badge: '3 CAVITY',
    badgeTone: 'blue',
  },
  {
    id: 'pet-blow-seal-kit',
    sku: 'AP-OEM-8004',
    name: 'PET Blowing Sealkit',
    categoryId: 'custom',
    image: '/assets/general/seal-kit-components.jpg',
    schematic: 'cylinder',
    shortDescription:
      'Replacement seal kit for PET blow-moulding machine cylinders, valves and clamp units.',
    description:
      'A replacement seal kit for PET bottle blowing machines, supplied for servicing the cylinders, clamp units and directional valves that carry the machine’s repeated clamping and blowing cycles. The kit is assembled from matched seals, O-rings and wear components so that a station can be restored to reliable operation during planned maintenance or a breakdown. Contents and seal materials are confirmed against the machine model and component list at enquiry.',
    highlights: [
      { label: 'Type', value: 'Replacement seal kit' },
      { label: 'Use', value: 'PET blow-moulding machines' },
      { label: 'Service', value: 'Maintenance and breakdown' },
    ],
    specs: [
      { label: 'Product type', value: 'Seal kit for PET blow-moulding equipment' },
      { label: 'Kit contents', value: ON_REQUEST },
      { label: 'Compatible equipment', value: 'Cylinders, clamp units and valves' },
      { label: 'Seal material', value: ON_REQUEST },
      { label: 'Operating temperature', value: ON_REQUEST },
      { label: 'Operating pressure', value: ON_REQUEST },
    ],
    features: [
      'Matched seals and O-rings for a complete station reseal',
      'Wear-resistant compounds for high-cycle production duty',
      'Contents confirmed against the machine model and part list',
      'Supports planned maintenance and breakdown recovery',
    ],
    applications: [
      'PET blowing machine servicing',
      'Cylinder resealing',
      'Clamp unit maintenance',
      'Preventive maintenance spares',
    ],
    badge: 'SPARES',
    badgeTone: 'blue',
  },
];

export const getProduct = (id: string): Product | undefined => products.find((product) => product.id === id);
