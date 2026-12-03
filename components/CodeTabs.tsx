"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const labels = { curl: "curl", node: "Node.js", python: "Python" } as const;
type Lang = keyof typeof labels;

/** Code sample with a language switcher and copy button. */
export default function CodeTabs({
  samples,
  label,
}: {
  samples: Partial<Record<Lang, string>>;
  label: string;
}) {
  const langs = (Object.keys(labels) as Lang[]).filter((l) => samples[l]);
  const [lang, setLang] = useState<Lang>(langs[0]);
  const [copied, setCopied] = useState(false);
  const code = samples[lang] ?? "";

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable: ignore */
    }
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl bg-ink text-paper">
      <div className="flex items-center justify-between gap-2 border-b border-paper/10 px-2">
        <div role="tablist" aria-label={`${label} language`} className="flex">
          {langs.map((l) => (
            <button
              key={l}
              role="tab"
              type="button"
              aria-selected={lang === l}
              onClick={() => setLang(l)}
              className={`min-h-11 px-3 text-sm transition-colors ${
                lang === l ? "text-brand-bright" : "text-paper/60 hover:text-paper"
              }`}
            >
              {labels[l]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-1.5 px-3 text-sm text-paper/60 transition-colors hover:text-paper"
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
