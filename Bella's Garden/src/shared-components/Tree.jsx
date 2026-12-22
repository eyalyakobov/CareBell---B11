import { treeTypes, getGrowthStage } from '../data/treeTypes.js';

const spots = [
  [70, 60], [120, 45], [160, 70], [55, 100], [100, 95],
  [145, 105], [80, 130], [125, 135], [170, 125], [100, 60],
];

// SVG tree in five stages: sprout -> seedling -> tree -> blossom -> fruit
function Tree({ type = 'apple', growth = 0, size = 220 }) {
  const colors = treeTypes[type];
  const { stage } = getGrowthStage(growth);
  const [dark, mid, light] = colors.leaves;

  return (
    // key={stage} restarts the grow animation every time the stage changes
    <svg key={stage} className="grow-in" width={size} height={size} viewBox="0 0 220 220">
      {stage === 1 && (
        <g>
          <rect x="108" y="175" width="4" height="35" fill="#5b8a3c" />
          <ellipse cx="98" cy="178" rx="12" ry="6" fill={mid} transform="rotate(-25 98 178)" />
          <ellipse cx="122" cy="172" rx="12" ry="6" fill={light} transform="rotate(25 122 172)" />
        </g>
      )}

      {stage === 2 && (
        <g>
          <rect x="106" y="140" width="8" height="70" fill="#7a5233" />
          <circle cx="110" cy="130" r="28" fill={mid} />
          <circle cx="100" cy="122" r="16" fill={light} />
        </g>
      )}

      {stage === 3 && (
        <g>
          <rect x="101" y="130" width="18" height="80" fill="#7a5233" />
          <circle cx="110" cy="100" r="50" fill={dark} />
          <circle cx="85" cy="108" r="32" fill={mid} />
          <circle cx="135" cy="108" r="32" fill={mid} />
          <circle cx="110" cy="80" r="32" fill={light} />
        </g>
      )}

      {stage >= 4 && (
        <g>
          <rect x="98" y="130" width="24" height="80" fill="#7a5233" />
          <circle cx="110" cy="85" r="70" fill={dark} />
          <circle cx="75" cy="95" r="45" fill={mid} />
          <circle cx="145" cy="95" r="45" fill={mid} />
          <circle cx="110" cy="60" r="45" fill={light} />
          {spots.map(([x, y], i) =>
            stage === 4 ? (
              <g key={i}>
                <circle cx={x} cy={y} r="6" fill={colors.blossom} stroke="#e8a6b8" strokeWidth="1" />
                <circle cx={x} cy={y} r="2" fill="#f2c94c" />
              </g>
            ) : (
              <circle key={i} cx={x} cy={y} r="7" fill={colors.fruit} />
            )
          )}
        </g>
      )}
    </svg>
  );
}
export default Tree;
