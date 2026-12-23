// SPDX-License-Identifier: Apache-2.0
// Portions Copyright (c) 2022 Dr. Ing. h.c. F. Porsche AG
// Copyright (c) 2026 THOX.ai LLC
// Modified by THOX, 2026-12-23. Porsche Design System v4.12.0,
// packages/components/src/{components/tabs-bar/tabs-bar-utils,utils/a11y/a11y}.ts
// Changes: DOM-free indices, explicit direction, Home/End and ordered unique
// ID references. No runtime dependency on Porsche components or design assets.

/** Derive focus only. Navigation must never authorize an action. */
export function nextTab(key: string, index: number, count: number, rtl = false): number | undefined {
  if (!Number.isSafeInteger(count) || count < 1 ||
      !Number.isSafeInteger(index) || index < 0 || index >= count) return undefined;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  if (key !== "ArrowLeft" && key !== "ArrowRight") return undefined;
  const forward = (key === "ArrowRight") !== rtl;
  if (forward) return index === count - 1 ? 0 : index + 1;
  return index === 0 ? count - 1 : index - 1;
}

/** Supply the hint and only the status/error actually rendered in this state. */
export function describedBy(...ids: (string | false | null | undefined)[]): string | undefined {
  const refs = new Set<string>();
  for (const id of ids) {
    if (!id) continue;
    for (const item of id.split(/[\t\n\f\r ]+/)) if (item) refs.add(item);
  }
  return [...refs].join(" ") || undefined;
}
