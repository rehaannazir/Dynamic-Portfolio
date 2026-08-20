import { memo } from "react";

/* Chapter 67's required diagram: the two tenant-isolation architectures side by side —
   shared index with metadata filtering vs fully separate per-tenant indexes. */
export const TenantIsolationDiagram = memo(function TenantIsolationDiagram() {
  return (
    <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
      aria-label="Two tenant isolation architectures: a shared index where every query is filtered by tenant id, versus fully separate indexes per tenant with no shared storage at all.">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl p-4" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.25)" }}>
          <div className="mono text-xs font-semibold text-blue-300 mb-2">Shared index + filter</div>
          <div className="rounded-lg px-3 py-2 mono text-[11px] text-center mb-2" style={{ background: "rgba(59,130,246,0.14)" }}>one index, all tenants</div>
          <p className="text-[11px] text-slate-400">Every query pre-filters by tenant_id. Cheaper to operate; a filtering bug leaks across tenants.</p>
        </div>
        <div className="rounded-xl p-4" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}>
          <div className="mono text-xs font-semibold text-violet-300 mb-2">Per-tenant index</div>
          <div className="flex gap-1 mb-2">
            {[1, 2, 3].map((i) => <div key={i} className="flex-1 rounded-lg px-2 py-2 mono text-[10px] text-center" style={{ background: "rgba(139,92,246,0.14)" }}>tenant {i}</div>)}
          </div>
          <p className="text-[11px] text-slate-400">No shared storage — isolation by construction. More operational overhead per tenant.</p>
        </div>
      </div>
    </div>
  );
});
