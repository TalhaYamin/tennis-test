"use client";

import { useEffect, useState } from "react";
import type { LiveScore } from "@/types/live-score";

export function useLiveScore() {
  const [data, setData] = useState<LiveScore | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/live-score");
        if (!res.ok) throw new Error("fail");
        const json = (await res.json()) as LiveScore;
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) setError("Unable to load live score.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, error, loading };
}
