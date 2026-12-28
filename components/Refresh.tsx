"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Checks again every 5 seconds, for up to 2 minutes, while a payment is being confirmed. */
export default function Refresh() {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => router.refresh(), 5000);
    const stop = setTimeout(() => clearInterval(timer), 120_000);
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [router]);
  return null;
}
