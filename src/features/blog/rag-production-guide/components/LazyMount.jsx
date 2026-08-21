import { useEffect, useRef, useState } from "react";

/* Ported from the Python-automation article's LazyMount (same pattern, same rationale):
   defers mounting an expensive child until it's actually near the viewport. On an 87-chapter
   page this is the difference between one synchronous render committing ~25,000 DOM nodes
   (measured) and each chapter's expensive parts mounting progressively as the reader scrolls.
   `minHeight` reserves layout space so nothing jumps when the real content mounts in. */
export function LazyMount({ children, rootMargin = "600px 0px", minHeight }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [show, rootMargin]);
  return <div ref={ref} style={minHeight && !show ? { minHeight } : undefined}>{show ? children : null}</div>;
}
