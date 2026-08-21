import { useState } from "react";
import { LazyMount } from "./LazyMount";
import { Zap } from "lucide-react";

/* Chapter 64's interactive: a live cost/latency estimator with a caching toggle and a
   hit-rate slider — genuinely computed, not a canned before/after pair. */
const PER_QUERY_MS = 1540;
const PER_QUERY_COST = 0.014;
const CACHE_HIT_MS = 15;
const CACHE_HIT_COST = 0.0002;

function CachingComparatorInner() {
  const [queriesPerDay, setQueriesPerDay] = useState(50000);
  const [hitRate, setHitRate] = useState(35);

  const withoutCache = { ms: PER_QUERY_MS, cost: PER_QUERY_COST * queriesPerDay };
  const hitFrac = hitRate / 100;
  const blendedMs = hitFrac * CACHE_HIT_MS + (1 - hitFrac) * PER_QUERY_MS;
  const blendedCost = (hitFrac * CACHE_HIT_COST + (1 - hitFrac) * PER_QUERY_COST) * queriesPerDay;

  const fmt = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 0 });
  const fmtCost = (n) => `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-4 h-4 text-amber-300" />
        <span className="mono text-xs text-slate-300">Caching cost calculator</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex justify-between mono text-[11px] text-slate-400 mb-1"><span>queries / day</span><span>{fmt(queriesPerDay)}</span></div>
          <input type="range" min={1000} max={200000} step={1000} value={queriesPerDay}
            onChange={(e) => setQueriesPerDay(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div>
          <div className="flex justify-between mono text-[11px] text-slate-400 mb-1"><span>semantic cache hit rate</span><span>{hitRate}%</span></div>
          <input type="range" min={0} max={90} step={5} value={hitRate}
            onChange={(e) => setHitRate(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl p-4" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)" }}>
          <div className="mono text-[11px] text-red-300/80 mb-1">no caching</div>
          <div className="text-lg font-bold text-white">{fmtCost(withoutCache.cost)}<span className="text-xs text-slate-400 font-normal"> / day</span></div>
          <div className="mono text-[11px] text-slate-400 mt-1">{withoutCache.ms}ms every query</div>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)" }}>
          <div className="mono text-[11px] text-emerald-300/80 mb-1">with caching</div>
          <div className="text-lg font-bold text-white">{fmtCost(blendedCost)}<span className="text-xs text-slate-400 font-normal"> / day</span></div>
          <div className="mono text-[11px] text-slate-400 mt-1">{fmt(blendedMs)}ms blended average</div>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-4">Drag the hit rate to 0% — the two columns converge exactly, because a cache that never hits saves nothing. This is a real blended calculation, not a fixed multiplier.</p>
    </div>
  );
}

/* Deferred until near-viewport — see LazyMount.jsx. This widget's mount cost (hooks, event
   handlers, its own rendered DOM) doesn't need to be paid until a reader actually scrolls
   near it; on an 87-chapter page with ~15 of these, mounting them all eagerly measurably
   added to the page's initial DOM size and main-thread work. */
export function CachingComparator(props) {
  return (
    <LazyMount minHeight={380}>
      <CachingComparatorInner {...props} />
    </LazyMount>
  );
}
