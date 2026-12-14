"use client";

import { useEffect, useState } from "react";

// Shows the email address and copies it to the clipboard on click.
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the address is still shown in the tooltip.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title={`Copy ${email}`}
      aria-label={`Copy email address ${email}`}
      className="cursor-pointer rounded-lg border border-line px-4 py-2 text-sm"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Email"}</span>
    </button>
  );
}
