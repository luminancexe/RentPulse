"use client";

import type { ReactNode } from "react";

/**
 * Next.js App Router template wrapper that remounts cleanly on every route
 * navigation so CSS route-entry transitions run smoothly without leaving a
 * persistent transform containing-block around sticky headers or fixed drawers.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="rp-page-enter">{children}</div>;
}
