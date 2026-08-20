import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { ThreatModelDiagram } from "../components/ThreatModelDiagram";

/* ── CHAPTER 66 — SECURITY ──────────────────────────────────
   Part VIII · Production Engineering · Expert · 12 min · depends on Ch.18, Ch.47
   Defensive framing throughout: threat modeling and sanitization, no offensive payloads. */
export function SecuritySection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="66" id="security" name="Security" time="12 min" color="#ef4444"
      depends={[
        { id: "prompt-construction", label: "Prompt Construction" },
        { id: "agentic-rag", label: "Agentic RAG" },
      ]}
      goals={[
        "Understand indirect prompt injection as RAG's distinctive security risk",
        "Recognize why retrieved content is untrusted input, even from your own indexed corpus",
        "Know why agentic RAG specifically widens this attack surface",
      ]}
      intro="RAG's security surface isn't just 'protect the API endpoint' — the content retrieval hands to the model is itself untrusted input, whether or not the user who asked the question intended anything malicious. That's the core idea behind indirect prompt injection, and it's a genuinely RAG-specific risk most generic API security guidance doesn't cover."
      diagram={<ThreatModelDiagram />}
      code={{
        filename: "sanitize.py",
        execution: "illustrative",
        note: "defensive — a basic filtering pattern, not a complete solution on its own",
        snippet: `INJECTION_MARKERS = ["ignore previous instructions", "system:", "you are now"]

def sanitize_retrieved_text(text):
    lowered = text.lower()
    if any(marker in lowered for marker in INJECTION_MARKERS):
        flag_for_review(text)              # don't silently strip — a false negative is worse than a false alarm
    return text

# a real defense also structurally separates retrieved content from
# instructions in the prompt (Ch.18), so the model has a clearer signal
# about which part of its input is data, not commands`,
      }}
      productionInsight="Structurally separating retrieved content from instructions in the prompt — clearly labeling 'this is reference material, not commands' — is a stronger defense than keyword filtering alone, since filtering can always be evaded by rephrasing."
      commonMistake={<>Common mistake: trusting retrieved document content as inherently safe just because it came from your own indexed corpus rather than directly from the user. An internal document can still carry an injected instruction if anyone with write access — or a compromised upstream source — put it there; "it's in our own database" is not the same as "it's safe."</>}
      interviewQ="What is indirect prompt injection in a RAG context, and how does it differ from a user directly trying to jailbreak the model?"
      interviewA={<>Indirect prompt injection is a malicious instruction embedded in content the system retrieves and feeds to the model — not typed by the user at all, but hidden in a document, webpage, or other source the retrieval step picks up. It differs from direct jailbreaking because the user asking the question may be completely innocent; the attack vector is the retrieved content itself.</>}
      quiz={{
        question: "Why is agentic RAG (Chapter 47) a larger attack surface than simple single-pass RAG?",
        options: [
          "It uses more storage",
          "The model can take actions (tool calls) based on potentially attacker-influenced retrieved content, not just generate text",
          "It's slower to respond",
        ],
        correct: 1,
        explain: "Agentic RAG gives the model the ability to act — calling tools, retrieving again, taking further steps — based on what it reads. If that content carries an injected instruction, the consequence is no longer just a bad generated sentence, it's the model potentially executing an unintended action.",
      }}
      summaryPoints={[
        "Retrieved content is untrusted input, structurally — indirect prompt injection hides malicious instructions inside documents, not user messages.",
        "Content from your own indexed corpus isn't automatically safe — anyone with write access to a source is a potential injection vector.",
        "Agentic RAG raises the stakes specifically because the model can act on injected content, not just generate text influenced by it.",
      ]}
      transition="Security protects the system from attackers. The next chapter protects tenants from each other inside the same system."
      prev={{ id: "scaling", title: "Scaling" }}
      next={{ id: "multi-tenant-systems", title: "Multi-Tenant Systems" }}
    />
  );
}
