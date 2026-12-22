"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./page.module.css";

type DemoPromptBoxProps = {
  prompt: string;
  studioHref: string;
  viewLabel: string;
  copyLabel: string;
  copiedLabel: string;
  tryLabel: string;
};

export function DemoPromptBox({
  prompt,
  studioHref,
  viewLabel,
  copyLabel,
  copiedLabel,
  tryLabel
}: DemoPromptBoxProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <details className={styles.demoPrompt}>
      <summary>
        <span>{viewLabel}</span>
        <span aria-hidden="true" className={styles.demoPromptToggle}>
          +
        </span>
      </summary>
      <div className={styles.demoPromptBody}>
        <p className={styles.demoPromptText}>{prompt}</p>
        <div className={styles.demoPromptActions}>
          <button type="button" onClick={handleCopy} className={styles.demoCopyBtn}>
            {copied ? copiedLabel : copyLabel}
          </button>
          <Link href={studioHref} className={styles.demoTryLink}>
            {tryLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </details>
  );
}
