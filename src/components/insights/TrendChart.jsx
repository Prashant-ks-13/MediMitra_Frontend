import { useState } from "react";
import { formatDay } from "../../lib/formatDate.js";

const WIDTH = 480;
const HEIGHT = 180;
const PAD = { top: 16, right: 16, bottom: 24, left: 16 };

function buildScales(observations) {
  const values = observations.map((o) => o.value);
  const refLow = observations[0].refLow;
  const refHigh = observations[0].refHigh;
  const min = Math.min(...values, refLow) - 2;
  const max = Math.max(...values, refHigh) + 2;

  const innerWidth = WIDTH - PAD.left - PAD.right;
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;

  const x = (index) =>
    PAD.left + (observations.length === 1 ? innerWidth / 2 : (index / (observations.length - 1)) * innerWidth);
  const y = (value) => PAD.top + innerHeight - ((value - min) / (max - min)) * innerHeight;

  return { x, y, refLow, refHigh };
}

function TrendChart({ observations }) {
  const [hoverIndex, setHoverIndex] = useState(null);

  if (observations.length === 0) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">No readings yet for this test.</p>;
  }

  const { x, y, refLow, refHigh } = buildScales(observations);
  const linePath = observations.map((o, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(o.value)}`).join(" ");
  const latest = observations[observations.length - 1];

  return (
    <div className="flex flex-col gap-3">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label="Trend over time">
        <rect
          x={PAD.left}
          y={y(refHigh)}
          width={WIDTH - PAD.left - PAD.right}
          height={Math.max(y(refLow) - y(refHigh), 1)}
          className="fill-slate-100 dark:fill-slate-700/50"
        />
        <line
          x1={PAD.left}
          y1={HEIGHT - PAD.bottom}
          x2={WIDTH - PAD.right}
          y2={HEIGHT - PAD.bottom}
          className="stroke-slate-200 dark:stroke-slate-600"
          strokeWidth={1}
        />
        <path d={linePath} fill="none" className="stroke-brand-600 dark:stroke-brand-400" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        {observations.map((observation, index) => (
          <g key={observation.observedAt}>
            <circle cx={x(index)} cy={y(observation.value)} r={6} className="fill-white dark:fill-slate-800" />
            <circle cx={x(index)} cy={y(observation.value)} r={4} className="fill-brand-600 dark:fill-brand-400" />
            <circle
              cx={x(index)}
              cy={y(observation.value)}
              r={12}
              className="cursor-pointer fill-transparent"
              onPointerEnter={() => setHoverIndex(index)}
              onPointerLeave={() => setHoverIndex((prev) => (prev === index ? null : prev))}
              tabIndex={0}
              onFocus={() => setHoverIndex(index)}
              onBlur={() => setHoverIndex((prev) => (prev === index ? null : prev))}
            />
          </g>
        ))}
        <text
          x={x(observations.length - 1)}
          y={y(latest.value) - 12}
          textAnchor="end"
          className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
        >
          {latest.value} {latest.unit}
        </text>
      </svg>

      {hoverIndex !== null ? (
        <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {observations[hoverIndex].value} {observations[hoverIndex].unit}
          </p>
          <p className="text-slate-500 dark:text-slate-400">{formatDay(observations[hoverIndex].observedAt)}</p>
        </div>
      ) : null}

      <table className="w-full text-xs text-slate-600 dark:text-slate-300">
        <thead>
          <tr className="text-left text-slate-400 dark:text-slate-500">
            <th className="pb-1 pr-4">Date</th>
            <th className="pb-1 pr-4">Value</th>
            <th className="pb-1">Flag</th>
          </tr>
        </thead>
        <tbody>
          {observations.map((observation) => (
            <tr key={observation.observedAt}>
              <td className="pr-4">{formatDay(observation.observedAt)}</td>
              <td className="pr-4">
                {observation.value} {observation.unit}
              </td>
              <td>{observation.flag}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TrendChart;
