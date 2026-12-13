import type { SchematicKey } from '../data/productCategories';

type Props = {
  kind: SchematicKey;
  className?: string;
};

const stroke = { stroke: '#1D4ED8', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'square' as const };
const faint = { stroke: '#94A3B8', strokeWidth: 1, fill: 'none', strokeLinecap: 'square' as const };

/**
 * Blueprint style technical drawings used where product photography is not
 * available yet. Line art only — deliberately not a product photograph.
 */
export default function SchematicArt({ kind, className = '' }: Props) {
  return (
    <div className={`flex h-full w-full items-center justify-center blueprint-grid-panel ${className}`}>
      <svg viewBox="0 0 200 140" className="h-[85%] w-[85%]" role="img" aria-label={`${kind} technical schematic`}>
        {kind === 'cylinder' && <Cylinder />}
        {kind === 'valve' && <Valve />}
        {kind === 'press' && <Press />}
        {kind === 'pump' && <Pump />}
        {kind === 'panel' && <Panel />}
      </svg>
    </div>
  );
}

function Cylinder() {
  return (
    <g>
      <rect x="30" y="50" width="90" height="40" {...stroke} />
      <rect x="24" y="44" width="12" height="52" {...stroke} />
      <rect x="114" y="44" width="14" height="52" {...stroke} />
      <line x1="128" y1="70" x2="176" y2="70" {...stroke} />
      <line x1="176" y1="62" x2="176" y2="78" {...stroke} />
      <line x1="60" y1="50" x2="60" y2="90" {...stroke} />
      <circle cx="75" cy="70" r="7" {...faint} />
      <line x1="30" y1="36" x2="120" y2="36" {...faint} />
      <line x1="30" y1="32" x2="30" y2="40" {...faint} />
      <line x1="120" y1="32" x2="120" y2="40" {...faint} />
      <text x="66" y="28" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
        STROKE
      </text>
      <circle cx="34" cy="70" r="3" {...faint} />
      <circle cx="118" cy="70" r="3" {...faint} />
    </g>
  );
}

function Valve() {
  return (
    <g>
      <rect x="52" y="56" width="96" height="44" {...stroke} />
      <rect x="52" y="36" width="28" height="20" {...stroke} />
      <rect x="120" y="36" width="28" height="20" {...stroke} />
      <line x1="66" y1="56" x2="66" y2="46" {...faint} />
      <line x1="134" y1="56" x2="134" y2="46" {...faint} />
      <line x1="70" y1="100" x2="70" y2="116" {...stroke} />
      <line x1="100" y1="100" x2="100" y2="116" {...stroke} />
      <line x1="130" y1="100" x2="130" y2="116" {...stroke} />
      <path d="M70 78 L88 78 L88 66" {...faint} />
      <path d="M112 66 L112 78 L130 78" {...faint} />
      <path d="M84 88 L96 68" {...stroke} />
      <path d="M104 68 L116 88" {...stroke} />
      <text x="56" y="130" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
        5/2 DIRECTIONAL CONTROL
      </text>
    </g>
  );
}

function Press() {
  return (
    <g>
      <path d="M54 24 H150 V116 H54" {...stroke} />
      <path d="M66 36 H138 V104 H66" {...faint} />
      <rect x="84" y="36" width="34" height="26" {...stroke} />
      <line x1="101" y1="62" x2="101" y2="84" {...stroke} />
      <rect x="90" y="84" width="22" height="8" {...stroke} />
      <rect x="78" y="96" width="46" height="8" {...stroke} />
      <rect x="34" y="96" width="20" height="20" {...stroke} />
      <text x="34" y="134" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
        C-FRAME · APPROACH + POWER STROKE
      </text>
    </g>
  );
}

function Pump() {
  return (
    <g>
      <rect x="40" y="46" width="74" height="48" {...stroke} />
      <line x1="77" y1="46" x2="77" y2="94" {...faint} />
      <rect x="114" y="58" width="46" height="24" {...stroke} />
      <line x1="40" y1="70" x2="20" y2="70" {...stroke} />
      <path d="M28 64 L20 70 L28 76" {...stroke} />
      <line x1="160" y1="70" x2="180" y2="70" {...stroke} />
      <path d="M172 64 L180 70 L172 76" {...stroke} />
      <circle cx="58" cy="34" r="9" {...stroke} />
      <line x1="58" y1="46" x2="58" y2="43" {...faint} />
      <text x="40" y="126" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
        AIR DRIVE · LIQUID INTENSIFIER
      </text>
    </g>
  );
}

function Panel() {
  return (
    <g>
      <rect x="40" y="26" width="120" height="88" {...stroke} />
      <line x1="40" y1="44" x2="160" y2="44" {...faint} />
      <rect x="52" y="56" width="44" height="20" {...faint} />
      <rect x="104" y="56" width="44" height="20" {...faint} />
      <rect x="52" y="84" width="96" height="18" {...faint} />
      <circle cx="50" cy="35" r="3" fill="#E53935" />
      <text x="60" y="38" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
        CONTROL PANEL
      </text>
    </g>
  );
}
