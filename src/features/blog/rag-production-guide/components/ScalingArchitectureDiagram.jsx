import { memo } from "react";

/* Chapter 65's required diagram: full scaling architecture — load balancer, stateless API
   replicas, and a sharded/replicated vector store, making explicit that these two layers
   scale by entirely different mechanisms. */
export const ScalingArchitectureDiagram = memo(function ScalingArchitectureDiagram() {
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="Scaling architecture: a load balancer distributes requests across several stateless API replicas, which query a sharded, replicated vector store — the API layer scales by adding replicas, the vector store scales by sharding and adding read replicas.">
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-lg px-4 py-2 mono text-xs" style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.3)", color: "#93c5fd" }}>load balancer</div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg px-3 py-2 mono text-[11px] text-center" style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.3)", color: "#c4b5fd" }}>API replica {i}</div>
          ))}
        </div>
        <div className="mono text-[11px] text-slate-500">↓ stateless, scales horizontally by adding replicas</div>
        <div className="grid grid-cols-3 gap-2 w-full">
          {["shard 1", "shard 2", "shard 3"].map((s) => (
            <div key={s} className="rounded-lg px-3 py-2 text-center" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}>
              <div className="mono text-[11px] text-emerald-300">{s}</div>
              <div className="mono text-[10px] text-slate-500 mt-0.5">+ read replicas</div>
            </div>
          ))}
        </div>
        <div className="mono text-[11px] text-slate-500">↑ stateful, scales by sharding + replication, not just adding nodes</div>
      </div>
    </div>
  );
});
