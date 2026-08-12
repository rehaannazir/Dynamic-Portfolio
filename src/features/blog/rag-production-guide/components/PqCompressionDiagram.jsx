import { memo } from "react";

/* Chapter 24's required diagram + animation: a full-precision vector splitting into subspaces,
   each subspace quantized to a short codebook index — the vector visibly "compressing". */
export const PqCompressionDiagram = memo(function PqCompressionDiagram() {
  const segments = 6;
  return (
    <div className="glass rounded-2xl p-6 my-8 not-prose" role="img"
      aria-label="A 768-dimensional vector splits into 6 subspaces, each replaced by a short codebook index — compressing from thousands of bytes down to a handful of bytes per vector.">
      <div className="mono text-[11px] text-slate-400 mb-2">full-precision vector — 768 floats, 3072 bytes</div>
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="h-6 flex-1 rounded-sm" style={{ background: "rgba(59,130,246,0.35)", opacity: 0, animation: `slideIn 0.3s ease ${i * 0.02}s forwards` }} />
        ))}
      </div>
      <div className="flex justify-center my-2" aria-hidden="true">
        <svg width="16" height="24" viewBox="0 0 16 24"><line x1="8" y1="0" x2="8" y2="16" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="3 3" style={{ animation: "vdash 0.9s linear infinite" }} /><path d="M2,12 L8,20 L14,12" fill="none" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="mono text-[11px] text-slate-400 mb-2">split into {segments} subspaces, each quantized to one codebook index</div>
      <div className="flex gap-2">
        {Array.from({ length: segments }).map((_, i) => (
          <div key={i} className="flex-1 rounded-lg px-2 py-2 text-center" style={{ background: "rgba(139,92,246,0.14)", border: "1px solid rgba(139,92,246,0.35)", opacity: 0, animation: `slideIn 0.4s ease ${0.6 + i * 0.08}s forwards` }}>
            <div className="mono text-xs text-violet-300">#{[42, 7, 199, 15, 88, 3][i]}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-center text-slate-400 mono mt-4">Compressed vector — {segments} bytes. Roughly a 500x reduction, at the cost of some reconstruction error.</p>
    </div>
  );
});
