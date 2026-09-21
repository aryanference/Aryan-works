"use client";

import { DialRoot } from "dialkit";
import "dialkit/styles.css";

/**
 * DialKit live-tuning panel. One root mounts every registered panel.
 * Auto-hidden in production builds (per DialKit docs), so the deployed
 * portfolio stays clean — tuning happens on "npm run dev".
 */
export default function DialKitRoot() {
  return <DialRoot position="bottom-right" theme="dark" />;
}
