/* Generated preview artwork for projects without screenshots.
   If a project has `image`, a lazy-loaded <img> is used instead. */

function Frame({ children, a, b }) {
  return (
    <div className="absolute inset-[7%] overflow-hidden rounded-xl border border-white/10 bg-[#0b0b10]/90 shadow-2xl backdrop-blur">
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-3 h-3 w-1/3 rounded-full bg-white/[0.06]" />
      </div>
      <div className="relative h-[calc(100%-1.75rem)] p-[5%]" style={{ "--a": a, "--b": b }}>
        {children}
      </div>
    </div>
  );
}

const bar = (w, o = 0.12) => (
  <span className="block h-2 rounded-full bg-white" style={{ width: w, opacity: o }} />
);

function Hotel({ a, b }) {
  return (
    <Frame a={a} b={b}>
      <div className="flex h-full gap-[4%]">
        <div className="flex w-[64%] flex-col gap-[5%]">
          <div className="flex items-center justify-between">
            {bar("40%", 0.5)}
            <span className="h-5 w-16 rounded-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-[5%]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
                <div
                  className="flex-1"
                  style={{ background: `linear-gradient(${135 + i * 30}deg, ${a}55, ${b}22)` }}
                />
                <div className="space-y-1.5 p-2">
                  {bar("70%", 0.35)}
                  {bar("40%", 0.15)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
          {bar("60%", 0.4)}
          <div className="mt-1 grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className="aspect-square rounded-[3px]"
                style={{ background: i > 9 && i < 15 ? a : "rgba(255,255,255,0.06)", opacity: i > 9 && i < 15 ? 0.85 : 1 }}
              />
            ))}
          </div>
          <div className="mt-auto h-6 rounded-md" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
        </div>
      </div>
    </Frame>
  );
}

function Pipeline({ a, b }) {
  const nodes = [
    { x: 6, y: 18 }, { x: 6, y: 62 }, { x: 40, y: 38 }, { x: 72, y: 14 }, { x: 72, y: 62 },
  ];
  return (
    <Frame a={a} b={b}>
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {[[0, 2], [1, 2], [2, 3], [2, 4]].map(([f, t], i) => (
          <path
            key={i}
            d={`M ${nodes[f].x + 22} ${nodes[f].y + 9} C ${nodes[f].x + 32} ${nodes[f].y + 9}, ${nodes[t].x - 10} ${nodes[t].y + 9}, ${nodes[t].x} ${nodes[t].y + 9}`}
            stroke={i % 2 ? b : a}
            strokeWidth="0.6"
            fill="none"
            strokeDasharray="2 1.5"
            vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 1.5 }}
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div
          key={i}
          className="absolute flex h-[18%] w-[22%] flex-col justify-center gap-1.5 rounded-lg border bg-[#11111a] px-2"
          style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: i === 2 ? a : "rgba(255,255,255,0.12)", boxShadow: i === 2 ? `0 0 24px ${a}55` : "none" }}
        >
          {bar("70%", 0.5)}
          {bar("45%", 0.18)}
        </div>
      ))}
    </Frame>
  );
}

function Tasks({ a, b }) {
  const rows = [
    { p: a, w: "62%", done: false },
    { p: a, w: "48%", done: false },
    { p: b, w: "70%", done: false },
    { p: "#8be9c1", w: "40%", done: true },
    { p: "#8be9c1", w: "55%", done: true },
  ];
  return (
    <Frame a={a} b={b}>
      <div className="flex h-full flex-col gap-[4%]">
        <div className="flex items-center justify-between">
          {bar("35%", 0.55)}
          <div className="flex gap-1.5">
            <span className="h-5 w-9 rounded-full border border-white/15" />
            <span className="h-5 w-5 rounded-full" style={{ background: b }} />
          </div>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="flex flex-1 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3">
            <span
              className="grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border border-white/25"
              style={r.done ? { background: "#8be9c1", borderColor: "#8be9c1" } : {}}
            />
            <span className="block h-2 rounded-full bg-white" style={{ width: r.w, opacity: r.done ? 0.15 : 0.4 }} />
            <span className="ml-auto h-4 w-12 rounded-full" style={{ background: `${r.p}33`, border: `1px solid ${r.p}88` }} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Portfolio({ a, b }) {
  return (
    <Frame a={a} b={b}>
      <div className="relative h-full">
        <div
          className="absolute right-[6%] top-1/2 aspect-square w-[42%] -translate-y-1/2 rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 30%, #ffffff, ${b} 30%, #1a1a24 65%)`,
            boxShadow: `0 0 80px ${b}66`,
          }}
        />
        <div
          className="absolute right-[1%] top-1/2 aspect-square w-[52%] -translate-y-1/2 rounded-full border border-dashed"
          style={{ borderColor: `${a}66` }}
        />
        <div className="absolute left-0 top-[18%] w-[55%] space-y-2">
          <span className="block font-serif text-[clamp(10px,1.6vw,16px)] italic text-white/60">Divyansh Gupta</span>
          <span className="block font-display text-[clamp(14px,3vw,30px)] font-bold leading-[0.95] tracking-tight text-white">
            BUILDING DIGITAL EXPERIENCES
          </span>
          <div className="flex gap-2 pt-2">
            <span className="h-5 w-16 rounded-full bg-white" />
            <span className="h-5 w-16 rounded-full border border-white/25" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

const ART = { hotel: Hotel, pipeline: Pipeline, tasks: Tasks, portfolio: Portfolio };

export default function ProjectArt({ project, className = "" }) {
  const [a, b] = project.accent;
  const Art = ART[project.art] ?? Portfolio;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 85% 0%, ${a}55, transparent 55%), radial-gradient(90% 80% at 0% 100%, ${b}44, transparent 60%), #0a0a0f` }}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0" role="img" aria-label={`${project.title} — illustrated preview`}>
          <Art a={a} b={b} />
        </div>
      )}
    </div>
  );
}
