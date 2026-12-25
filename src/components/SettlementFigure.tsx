import Icon from "./Icon";

const WIDTH = 1000;
const HEIGHT = 200;
const LINES = 14;

/**
 * One leg of the trade, drawn like banknote guilloche: a bundle of fine lines
 * that starts and ends in a single point. `phase` sets which side it crosses from.
 */
function leg(phase: number) {
  return Array.from({ length: LINES }, (_, k) => {
    const points: string[] = [];
    for (let x = 0; x <= WIDTH; x += 5) {
      const t = x / WIDTH;
      const taper = Math.sin(Math.PI * t) ** 0.6;
      const path = 48 * Math.sin(4 * Math.PI * t + phase);
      const weave = 36 * Math.sin(6 * Math.PI * t + (k / LINES) * 2 * Math.PI);
      points.push(`${x} ${(HEIGHT / 2 + taper * (path + weave)).toFixed(1)}`);
    }
    return `M${points.join("L")}`;
  });
}

const legs = [
  {
    color: "#7fd6ae",
    paths: leg(0),
    name: "Payment",
    detail: "Payment versus payment between the two networks",
  },
  {
    color: "#e3b26b",
    paths: leg(Math.PI),
    name: "Title to the goods",
    detail: "Electronic bill of lading, with the change of title recorded by GSBN",
  },
];

const ends = [
  { place: "Brazil", network: "Drex network", operator: "Banco Central do Brasil" },
  { place: "Hong Kong", network: "Ensemble network", operator: "Hong Kong Monetary Authority" },
];

export default function SettlementFigure() {
  return (
    <figure className="overflow-hidden rounded-2xl bg-[#0b2a20] text-[#eaf5ef]">
      <div className="flex justify-between gap-6 px-6 pt-6 sm:px-10 sm:pt-10">
        {ends.map(({ place, network, operator }, i) => (
          <div key={place} className={i ? "text-right" : ""}>
            <div className="text-xl font-medium leading-7 sm:text-2xl sm:leading-8">{place}</div>
            <div className="mt-1 text-sm leading-5">{network}</div>
            <div className="text-sm leading-5 text-[#a9c4b7]">{operator}</div>
          </div>
        ))}
      </div>

      <div className="px-6 py-4 sm:px-10">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          className="block h-40 w-full sm:h-60"
          role="img"
          aria-label="Two strands, the payment and the title to the goods, cross between Brazil and Hong Kong and settle at the same two points"
        >
          {legs.map(({ color, paths, name }) => (
            <g key={name} fill="none" stroke={color} strokeWidth="0.9" strokeOpacity="0.8">
              {paths.map((d) => (
                <path key={d} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          ))}
        </svg>
      </div>

      <dl className="grid gap-4 px-6 pb-6 sm:grid-cols-2 sm:gap-10 sm:px-10 sm:pb-8">
        {legs.map(({ color, name, detail }) => (
          <div key={name} className="border-t pt-3" style={{ borderColor: color }}>
            <dt className="text-sm font-medium leading-5">{name}</dt>
            <dd className="text-sm leading-5 text-[#a9c4b7]">{detail}</dd>
          </div>
        ))}
      </dl>

      <figcaption className="flex flex-col gap-4 bg-[#082219] px-6 py-6 text-sm leading-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="max-w-[64ch] text-[#c5d9cf]">
          The first cross-border, cross-chain trade experiment between the two authorities. Led by Banco Inter and
          connected by Chainlink as a simulated trade in phase 2 of the DREX pilot, October 2025.
        </p>
        <a
          href="https://blog.inter.co/banco-inter-chainlink-first-cross-border-cross-chain-trade-experiment-between-bcb-and-hkma"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 font-medium underline-offset-4 hover:underline focus-visible:outline-[#7fd6ae]"
        >
          Read how it worked
          <Icon name="arrow-up-right" />
        </a>
      </figcaption>
    </figure>
  );
}
