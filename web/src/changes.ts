// Asks the worker where a capture changed from the one before it, once per pair of images.

import { useEffect, useState } from "react";
import type { Changes } from "./changes.worker.ts";

export type { Box, Changes } from "./changes.worker.ts";

const worker = new Worker(new URL("./changes.worker.ts", import.meta.url), { type: "module" });
const asked = new Map<string, Promise<Changes | undefined>>();
const waiting = new Map<number, (changes?: Changes) => void>();
worker.onmessage = ({ data }: MessageEvent<{ id: number; changes?: Changes }>) => {
  waiting.get(data.id)?.(data.changes);
  waiting.delete(data.id);
};

function between(before: string, after: string) {
  const key = `${before}\n${after}`;
  if (!asked.has(key)) asked.set(key, new Promise(resolve => {
    const id = asked.size;
    waiting.set(id, resolve);
    // The worker resolves addresses against its own script, not the page.
    worker.postMessage({ id, before: new URL(before, location.href).href, after: new URL(after, location.href).href });
  }));
  return asked.get(key)!;
}

/** Where `after` changed from `before`; undefined while it is worked out, or with nothing to compare. */
export function useChanges(before?: string, after?: string) {
  const [changes, setChanges] = useState<Changes>();
  useEffect(() => {
    setChanges(undefined);
    if (!before || !after) return;
    let live = true;
    between(before, after).then(found => { if (live) setChanges(found); });
    return () => { live = false; };
  }, [before, after]);
  return changes;
}
