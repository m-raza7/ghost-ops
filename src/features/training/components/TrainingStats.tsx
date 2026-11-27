const stats = [
  { label: "Tactics", value: 85, x: 150, y: 25 },
  { label: "Shooting", value: 78, x: 230, y: 75 },
  { label: "Survival", value: 72, x: 230, y: 170 },
  { label: "Tech", value: 68, x: 150, y: 215 },
  { label: "Physical", value: 80, x: 70, y: 170 },
  { label: "Strategy", value: 88, x: 70, y: 75 },
];

export function TrainingStats() {
  const points = stats
    .map((item) => {
      const angle = (Math.PI / 3) * stats.indexOf(item) - Math.PI / 2;
      const radius = item.value * 0.75;
      return `${150 + Math.cos(angle) * radius},${120 + Math.sin(angle) * radius}`;
    })
    .join(" ");

  return (
    <section className="rounded-xl border border-emerald-400/30 bg-[#071316]/95 p-3">
      <h2 className="mb-2 font-['Rajdhani'] text-base font-bold tracking-wider text-white">
        <span className="mr-2 text-emerald-400">◈</span> TRAINING STATS
      </h2>

      <svg viewBox="0 0 300 240" className="mx-auto w-full max-w-[340px]">
        {[35, 60, 85].map((radius) => (
          <polygon
            key={radius}
            points={Array.from({ length: 6 }, (_, i) => {
              const angle = (Math.PI / 3) * i - Math.PI / 2;
              return `${150 + Math.cos(angle) * radius},${120 + Math.sin(angle) * radius}`;
            }).join(" ")}
            fill="none"
            stroke="#10b981"
            strokeOpacity=".35"
          />
        ))}

        {stats.map((item, i) => {
          const angle = (Math.PI / 3) * i - Math.PI / 2;
          return (
            <line
              key={item.label}
              x1="150"
              y1="120"
              x2={150 + Math.cos(angle) * 90}
              y2={120 + Math.sin(angle) * 90}
              stroke="#10b981"
              strokeOpacity=".35"
            />
          );
        })}

        <polygon
          points={points}
          fill="#10b981"
          fillOpacity=".2"
          stroke="#10b981"
          strokeWidth="2"
        />

        {stats.map((item, i) => {
          const angle = (Math.PI / 3) * i - Math.PI / 2;
          const x = 150 + Math.cos(angle) * 105;
          const y = 120 + Math.sin(angle) * 105;
          return (
            <g key={item.label}>
              <circle
                cx={150 + Math.cos(angle) * item.value * 0.75}
                cy={120 + Math.sin(angle) * item.value * 0.75}
                r="3"
                fill="#34d399"
              />
              <text
                x={x}
                y={y - 4}
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="10"
              >
                {item.label}
              </text>
              <text
                x={x}
                y={y + 9}
                textAnchor="middle"
                fill="#34d399"
                fontSize="10"
                fontWeight="bold"
              >
                {item.value}%
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}
