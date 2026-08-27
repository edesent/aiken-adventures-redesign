"use client";

import { useEffect } from "react";

/**
 * Fills in the addresses that maskEmails() stripped out of the HTML. Runs once
 * per article; harvesters that only read the served markup find nothing.
 */
export function EmailReveal() {
  useEffect(() => {
    for (const node of document.querySelectorAll<HTMLElement>("span.eml:empty")) {
      const { u, d } = node.dataset;

      if (!u || !d) {
        continue;
      }

      const address = `${u}@${d}`;
      const link = document.createElement("a");

      link.href = `mailto:${address}`;
      link.textContent = address;
      node.replaceWith(link);
    }
  }, []);

  return null;
}
